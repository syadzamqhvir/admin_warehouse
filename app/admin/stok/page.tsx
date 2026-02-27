"use client";

import { useEffect, useState, useMemo, useCallback } from "react";
import { 
  Package, 
  CheckCircle, 
  AlertCircle,
  Search,
  Filter,
  Download,
  RefreshCw,
  Building,
  Calendar,
  Store,
  Layers,
  X
} from "lucide-react";
import { useRouter } from "next/navigation";

interface Item {
  id: number;
  restockId: number;
  subProdukId: string;
  jumlah: number;
  subProduk: {
    id: string;
    nama: string;
    stok: number;
    minimumStok: number;
    satuan: string;
    hargaDasar: string;
    cabangId: string;
  };
}

interface Restock {
  id: number;
  status: string;
  adminId: string;
  cabangAdminId: string;
  superAdminId: string | null;
  catatan: string;
  dibuatPada: string;
  dikirimPada: string | null;
  diterimaPada: string | null;
  kadaluarsaPada: string;
  permintaanId: string | null;
  items: Item[];
  admin: {
    id: string;
    nama: string;
    email: string;
  };
  superAdmin: {
    id: string;
    nama: string;
    email: string;
  } | null;
  cabangAdmin: {
    id: string;
    nama: string;
    jenis: string;
    alamat: string;
    penanggungJawab: string;
    telepon: string;
    aktif: boolean;
  };
  permintaan: any | null;
}

// Interface untuk data per cabang
interface BranchInventory {
  branchId: string;
  branchName: string;
  branchLocation: string;
  items: {
    productId: string;
    productName: string;
    stock: number;
    unit: string;
    minStock: number;
    lastRestock: string;
    totalReceived: number;
  }[];
  totalItems: number;
  lastRestockDate: string;
}

export default function StokPage() {
  const [restocks, setRestocks] = useState<Restock[]>([]);
  const [branchInventory, setBranchInventory] = useState<BranchInventory[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [error, setError] = useState<string | null>(null);
  const router = useRouter();

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;
  
  const getToken = () => {
    if (typeof window === "undefined") return null;
    return localStorage.getItem("token");
  };

  async function fetchData() {
    try {
      setLoading(true);
      setError(null);
      
      const token = getToken();
      
      if (!token) {
        setError("Token tidak ditemukan. Silakan login kembali.");
        router.push("/login");
        return;
      }

      console.log("Fetching from:", `${BASE_URL}/requests/restock`);
      
      const res = await fetch(`${BASE_URL}/requests/restock`, {
        headers: {
          Authorization: `Bearer ${token}`,
          Accept: "application/json",
          "ngrok-skip-browser-warning": "true",
        },
      });

      // Cek content type
      const contentType = res.headers.get('content-type');
      if (!contentType || !contentType.includes('application/json')) {
        const text = await res.text();
        console.error("Response bukan JSON:", text.substring(0, 500));
        
        if (text.includes('<!DOCTYPE html>') || text.includes('<html')) {
          setError("Server mengembalikan halaman HTML. Kemungkinan endpoint salah atau authentication gagal.");
        } else {
          setError(`Response bukan JSON: ${contentType}`);
        }
        
        if (res.status === 401 || res.status === 403) {
          router.push("/login");
        }
        return;
      }
      
      if (!res.ok) {
        const errorText = await res.text();
        console.error("HTTP error response:", errorText);
        throw new Error(`HTTP error! status: ${res.status}`);
      }

      const json = await res.json();
      console.log("API Response JSON:", json);
      
      if (json.success) {
        const allRestocks = json.data || [];
        setRestocks(allRestocks);
        
        // Filter hanya yang status "diterima"
        const acceptedRestocks = allRestocks.filter((r: Restock) => 
          r.status.toLowerCase() === 'diterima'
        );
        
        // Proses data untuk grouping per cabang
        processBranchInventory(acceptedRestocks);
      } else {
        setError(json.message || "Gagal mengambil data restock");
      }
      
    } catch (err: any) {
      console.error("Network error:", err);
      setError(err.message || "Terjadi kesalahan saat mengambil data");
      
      if (err.message.includes('401') || err.message.includes('Unauthorized')) {
        router.push("/login");
      }
    } finally {
      setLoading(false);
    }
  }

  // Proses data restock yang diterima menjadi inventory per cabang
  const processBranchInventory = (acceptedRestocks: Restock[]) => {
    const branchMap = new Map<string, BranchInventory>();
    
    acceptedRestocks.forEach(restock => {
      const branchId = restock.cabangAdmin.id;
      const branchName = restock.cabangAdmin.nama;
      const branchLocation = restock.cabangAdmin.alamat;
      const diterimaPada = restock.diterimaPada || restock.dibuatPada;
      
      if (!branchMap.has(branchId)) {
        branchMap.set(branchId, {
          branchId,
          branchName,
          branchLocation,
          items: [],
          totalItems: 0,
          lastRestockDate: diterimaPada
        });
      }
      
      const branch = branchMap.get(branchId)!;
      
      // Update last restock date jika lebih baru
      if (new Date(diterimaPada) > new Date(branch.lastRestockDate)) {
        branch.lastRestockDate = diterimaPada;
      }
      
      // Proses items
      restock.items.forEach(item => {
        const existingItem = branch.items.find(i => i.productId === item.subProduk.id);
        
        if (existingItem) {
          // Update stock dan total received
          existingItem.stock += item.jumlah;
          existingItem.totalReceived += item.jumlah;
          if (new Date(diterimaPada) > new Date(existingItem.lastRestock)) {
            existingItem.lastRestock = formatDate(diterimaPada);
          }
        } else {
          // Item baru
          branch.items.push({
            productId: item.subProduk.id,
            productName: item.subProduk.nama,
            stock: item.jumlah,
            unit: item.subProduk.satuan,
            minStock: item.subProduk.minimumStok,
            lastRestock: formatDate(diterimaPada),
            totalReceived: item.jumlah
          });
        }
      });
      
      // Update total items count
      branch.totalItems = branch.items.length;
    });
    
    // Convert map to array
    const inventory = Array.from(branchMap.values());
    setBranchInventory(inventory);
    console.log("Processed branch inventory:", inventory);
  };

  useEffect(() => {
    fetchData();
  }, []);

  // ==================== FUNGSI PENCARIAN YANG DITINGKATKAN ====================
  
  /**
   * Fungsi untuk memeriksa apakah sebuah string mengandung search term
   * Handle null/undefined values dengan aman
   */
  const containsSearchTerm = (value: string | null | undefined, searchLower: string): boolean => {
    if (!value) return false;
    return value.toLowerCase().includes(searchLower);
  };

  /**
   * Fungsi filtering yang ditingkatkan - mencari di semua field
   */
  const filterInventory = useCallback((inventory: BranchInventory[], search: string, branch: string) => {
    // Jika search kosong dan branch all, return semua inventory
    if (!search.trim() && branch === 'all') {
      return inventory;
    }

    const searchLower = search.toLowerCase().trim();

    return inventory.filter(branchData => {
      // Filter berdasarkan cabang terlebih dahulu
      if (branch !== 'all' && branchData.branchName !== branch) {
        return false;
      }

      // Jika search kosong, return true (karena cabang sudah sesuai)
      if (!searchLower) {
        return true;
      }

      // ===== PENCARIAN DI SEMUA FIELD =====
      
      // 1. Nama Cabang
      if (containsSearchTerm(branchData.branchName, searchLower)) {
        return true;
      }

      // 2. Lokasi Cabang
      if (containsSearchTerm(branchData.branchLocation, searchLower)) {
        return true;
      }

      // 3. Pencarian di items/produk
      const hasMatchingItem = branchData.items.some(item => {
        return containsSearchTerm(item.productName, searchLower) ||
               containsSearchTerm(item.productId, searchLower) ||
               containsSearchTerm(item.unit, searchLower) ||
               item.stock.toString().includes(searchLower) ||
               item.minStock.toString().includes(searchLower) ||
               item.totalReceived.toString().includes(searchLower) ||
               containsSearchTerm(item.lastRestock, searchLower);
      });

      if (hasMatchingItem) {
        return true;
      }

      // 4. Pencarian di tanggal last restock (format: "DD/MM/YYYY")
      try {
        if (containsSearchTerm(branchData.lastRestockDate, searchLower)) {
          return true;
        }
      } catch (e) {
        // Abaikan error
      }

      return false;
    });
  }, []);

  // Gunakan useMemo untuk mengoptimalkan filtering
  const filteredInventory = useMemo(() => {
    return filterInventory(branchInventory, searchTerm, branchFilter);
  }, [branchInventory, searchTerm, branchFilter, filterInventory]);

  // Handler untuk membersihkan pencarian
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  // Handler untuk reset semua filter
  const handleResetFilters = () => {
    setSearchTerm('');
    setBranchFilter('all');
  };

  // ==================== AKHIR FUNGSI PENCARIAN ====================

  // Get unique branches for filter
  const branches = branchInventory.map(b => b.branchName);
  
  // Calculate statistics berdasarkan data yang sudah difilter (untuk ditampilkan di stats)
  const stats = useMemo(() => {
    // Jika ada filter, hitung berdasarkan data yang difilter, jika tidak berdasarkan semua data
    const dataToUse = (searchTerm || branchFilter !== 'all') ? filteredInventory : branchInventory;
    
    return {
      totalBranches: dataToUse.length,
      totalItems: dataToUse.reduce((sum, b) => sum + b.totalItems, 0),
      totalStock: dataToUse.reduce((sum, b) => 
        sum + b.items.reduce((itemSum, item) => itemSum + item.stock, 0), 0
      ),
      lowStockItems: dataToUse.reduce((sum, b) => 
        sum + b.items.filter(item => item.stock < item.minStock).length, 0
      ),
    };
  }, [branchInventory, filteredInventory, searchTerm, branchFilter]);

  // Format date
  const formatDate = (dateString: string) => {
    try {
      const date = new Date(dateString);
      return date.toLocaleDateString('id-ID', {
        day: '2-digit',
        month: '2-digit',
        year: 'numeric'
      });
    } catch {
      return dateString || '-';
    }
  };

  // Get stock status
  const getStockStatus = (stock: number, minStock: number) => {
    if (stock === 0) {
      return { label: 'Habis', color: 'text-red-600 bg-red-50', icon: AlertCircle };
    }
    if (stock < minStock * 0.5) {
      return { label: 'Kritis', color: 'text-orange-600 bg-orange-50', icon: AlertCircle };
    }
    if (stock < minStock) {
      return { label: 'Menipis', color: 'text-yellow-600 bg-yellow-50', icon: AlertCircle };
    }
    return { label: 'Normal', color: 'text-green-600 bg-green-50', icon: CheckCircle };
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading inventory data...</p>
        </div>
      </div>
    );
  }

  if (error) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-8 flex items-center justify-center">
        <div className="bg-white rounded-xl shadow-lg p-8 max-w-md text-center">
          <AlertCircle className="w-16 h-16 text-red-500 mx-auto mb-4" />
          <h2 className="text-xl font-bold text-gray-800 mb-2">Error</h2>
          <p className="text-gray-600 mb-6">{error}</p>
          <div className="space-y-3">
            <button 
              onClick={fetchData}
              className="w-full px-4 py-3 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800"
            >
              Coba Lagi
            </button>
            <button 
              onClick={() => router.push("/login")}
              className="w-full px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200"
            >
              Login Ulang
            </button>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Package className="w-8 h-8 text-blue-600" />
                Stok per Cabang
              </h1>
              <p className="text-gray-600 mt-2">Data stok barang yang sudah diterima di setiap cabang</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={fetchData}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-lg hover:from-blue-700 hover:to-blue-800 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Cards - Sekarang berdasarkan hasil filter */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Cabang</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalBranches}</p>
                {branchInventory.length !== stats.totalBranches && (
                  <p className="text-xs text-blue-600 mt-1">dari {branchInventory.length} cabang</p>
                )}
              </div>
              <div className="p-3 bg-blue-50 rounded-lg">
                <Store className="w-8 h-8 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Jenis Barang</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalItems}</p>
              </div>
              <div className="p-3 bg-purple-50 rounded-lg">
                <Layers className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Unit</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalStock}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Package className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Stok Menipis</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.lowStockItems}</p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <AlertCircle className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters - DITINGKATKAN */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
              <input
                type="text"
                placeholder="Cari nama cabang, lokasi, nama barang, SKU, atau status stok..."
                className="w-full pl-10 pr-10 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="w-5 h-5" />
                </button>
              )}
            </div>
            
            <div className="flex gap-3">
              <select
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 bg-white min-w-[180px]"
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
              >
                <option value="all">Semua Cabang</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
              
              {(searchTerm || branchFilter !== "all") && (
                <button
                  onClick={handleResetFilters}
                  className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-2"
                >
                  <Filter className="w-4 h-4" />
                  Reset Filter
                </button>
              )}
            </div>
          </div>

          {/* Info hasil pencarian */}
          {searchTerm && (
            <div className="mt-3 text-sm text-gray-600 flex items-center gap-2">
              <span>
                Ditemukan <span className="font-semibold text-blue-600">{filteredInventory.length}</span> cabang 
                dari total <span className="font-semibold">{branchInventory.length}</span> cabang
              </span>
              {filteredInventory.length === 0 && (
                <button
                  onClick={handleClearSearch}
                  className="text-blue-600 hover:text-blue-800 font-medium text-xs"
                >
                  Hapus pencarian
                </button>
              )}
            </div>
          )}
        </div>

        {/* Inventory by Branch */}
        <div className="space-y-6">
          {filteredInventory.map((branch) => (
            <div key={branch.branchId} className="bg-white rounded-xl shadow-sm overflow-hidden border border-gray-200">
              {/* Branch Header */}
              <div className="bg-gradient-to-r from-blue-50 to-indigo-50 px-6 py-4 border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <div className="w-10 h-10 bg-blue-100 rounded-lg flex items-center justify-center">
                      <Building className="w-5 h-5 text-blue-600" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-800 text-lg">
                        {branch.branchName}
                        {searchTerm && branch.branchName.toLowerCase().includes(searchTerm.toLowerCase()) && (
                          <span className="ml-2 text-xs bg-yellow-200 text-yellow-800 px-2 py-0.5 rounded-full">
                            Match
                          </span>
                        )}
                      </h3>
                      <p className="text-sm text-gray-500 flex items-center gap-1 mt-0.5">
                        {branch.branchLocation}
                      </p>
                    </div>
                  </div>
                  <div className="flex items-center gap-4">
                    <div className="text-right">
                      <p className="text-xs text-gray-500">Last Restock</p>
                      <p className="text-sm font-medium text-gray-700 flex items-center gap-1">
                        <Calendar className="w-4 h-4 text-blue-500" />
                        {formatDate(branch.lastRestockDate)}
                      </p>
                    </div>
                    <div className="px-3 py-1 bg-blue-100 text-blue-700 rounded-full text-sm">
                      {branch.items.length} items
                    </div>
                  </div>
                </div>
              </div>

              {/* Items Table */}
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50">
                    <tr>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Nama Barang</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Stok Saat Ini</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Min. Stok</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Satuan</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Status</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Terakhir Diterima</th>
                      <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">Total Diterima</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {branch.items
                      .filter(item => {
                        // Filter item berdasarkan search term jika ada
                        if (!searchTerm) return true;
                        const searchLower = searchTerm.toLowerCase();
                        return item.productName.toLowerCase().includes(searchLower) ||
                               item.productId.toLowerCase().includes(searchLower) ||
                               item.unit.toLowerCase().includes(searchLower) ||
                               item.stock.toString().includes(searchLower) ||
                               item.minStock.toString().includes(searchLower) ||
                               item.totalReceived.toString().includes(searchLower) ||
                               item.lastRestock.includes(searchLower);
                      })
                      .map((item, idx) => {
                        const status = getStockStatus(item.stock, item.minStock);
                        const StatusIcon = status.icon;
                        
                        return (
                          <tr key={idx} className="hover:bg-gray-50">
                            <td className="px-6 py-4">
                              <div className="font-medium text-gray-800">{item.productName}</div>
                              <div className="text-xs text-gray-500">SKU: {item.productId}</div>
                            </td>
                            <td className="px-6 py-4">
                              <span className={`font-semibold ${
                                item.stock < item.minStock ? 'text-orange-600' : 'text-gray-800'
                              }`}>
                                {item.stock}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-gray-600">{item.minStock}</td>
                            <td className="px-6 py-4 text-gray-600">{item.unit}</td>
                            <td className="px-6 py-4">
                              <span className={`inline-flex items-center gap-1 px-3 py-1 rounded-full text-xs font-medium ${status.color}`}>
                                <StatusIcon className="w-3 h-3" />
                                {status.label}
                              </span>
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-600">{item.lastRestock}</td>
                            <td className="px-6 py-4 text-sm text-gray-600">{item.totalReceived} {item.unit}</td>
                          </tr>
                        );
                      })}
                  </tbody>
                </table>
              </div>
            </div>
          ))}
        </div>

        {/* Empty State */}
        {filteredInventory.length === 0 && !error && (
          <div className="bg-white rounded-xl shadow-sm p-12 text-center">
            <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada data stok</h3>
            <p className="text-gray-500 mb-4">
              {searchTerm || branchFilter !== "all" 
                ? "Tidak ada hasil yang cocok dengan filter Anda" 
                : "Belum ada barang yang diterima di cabang"}
            </p>
            {(searchTerm || branchFilter !== "all") && (
              <button
                onClick={handleResetFilters}
                className="px-6 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
              >
                Reset Semua Filter
              </button>
            )}
          </div>
        )}
      </div>
    </div>
  );
}