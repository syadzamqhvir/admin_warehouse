"use client";

import { useEffect, useState } from "react";
import { 
  Package, 
  AlertTriangle, 
  CheckCircle, 
  AlertCircle,
  TrendingUp,
  Search,
  Filter,
  Download,
  RefreshCw,
  ChevronRight,
  Building,
  BarChart3
} from "lucide-react";

interface SubProduk {
  id: string;
  nama: string;
  stok: number;
  minimumStok: number;
  produk: {
    nama: string;
  };
  cabang: {
    nama: string;
  };
}

export default function StokPage() {
  const [items, setItems] = useState<SubProduk[]>([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState("");
  const [branchFilter, setBranchFilter] = useState("all");
  const [statusFilter, setStatusFilter] = useState("all");

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL!;

 async function fetchData() {
  try {
    const res = await fetch(`${BASE_URL}/api/produk/sub-produk/all`);
    
    console.log("Response status:", res.status);
    console.log("Response headers:", Object.fromEntries(res.headers.entries()));
    
    const text = await res.text();
    console.log("Raw response first 500 chars:", text.substring(0, 500));
    
    // Coba parse JSON
    try {
      const json = JSON.parse(text);
      console.log("Parsed JSON:", json);
      setItems(json.data || json);
    } catch (parseError) {
      console.error("Failed to parse JSON. Response is HTML:", parseError);
      // Tampilkan error ke user
      alert("API mengembalikan halaman HTML. Cek endpoint atau authentication.");
    }
    
  } catch (err) {
    console.error("Network error:", err);
  } finally {
    setLoading(false);
  }
}

  useEffect(() => {
    fetchData();
  }, []);

  function getStatus(stok: number, min: number) {
    if (stok < min) return { label: "CRITICAL", color: "red", bgColor: "bg-red-50", textColor: "text-red-700", icon: AlertCircle };
    if (stok === min) return { label: "WARNING", color: "orange", bgColor: "bg-orange-50", textColor: "text-orange-700", icon: AlertTriangle };
    return { label: "OK", color: "green", bgColor: "bg-green-50", textColor: "text-green-700", icon: CheckCircle };
  }

  // Get unique branches
  const branches = [...new Set(items.map(item => item.cabang.nama))];
  
  // Calculate statistics
  const stats = {
    totalItems: items.length,
    critical: items.filter(item => item.stok < item.minimumStok).length,
    warning: items.filter(item => item.stok === item.minimumStok).length,
    ok: items.filter(item => item.stok > item.minimumStok).length,
  };

  // Filter items
  const filteredItems = items.filter(item => {
    const matchesSearch = 
      item.produk.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.nama.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.cabang.nama.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesBranch = branchFilter === "all" || item.cabang.nama === branchFilter;
    
    const status = getStatus(item.stok, item.minimumStok);
    const matchesStatus = statusFilter === "all" || status.label === statusFilter.toUpperCase();
    
    return matchesSearch && matchesBranch && matchesStatus;
  });

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-8 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Loading stock data...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Package className="w-8 h-8 text-green-600" />
                Monitoring Stok Cabang
              </h1>
              <p className="text-gray-600 mt-2">Pantau dan kelola stok barang di semua cabang</p>
            </div>
            <div className="flex gap-3">
              <button 
                onClick={fetchData}
                className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2"
              >
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Statistics Cards */}
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Items</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalItems}</p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <Package className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Stok Cukup</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.ok}</p>
                <p className="text-sm text-green-600 mt-2 flex items-center gap-1">
                  <CheckCircle className="w-4 h-4" />
                  Aman
                </p>
              </div>
              <div className="p-3 bg-green-50 rounded-lg">
                <CheckCircle className="w-8 h-8 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Stok Minimum</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.warning}</p>
                <p className="text-sm text-orange-600 mt-2 flex items-center gap-1">
                  <AlertTriangle className="w-4 h-4" />
                  Warning
                </p>
              </div>
              <div className="p-3 bg-orange-50 rounded-lg">
                <AlertTriangle className="w-8 h-8 text-orange-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-200">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Stok Kritis</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.critical}</p>
                <p className="text-sm text-red-600 mt-2 flex items-center gap-1">
                  <AlertCircle className="w-4 h-4" />
                  Perlu Restock
                </p>
              </div>
              <div className="p-3 bg-red-50 rounded-lg">
                <AlertCircle className="w-8 h-8 text-red-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4 justify-between">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari produk, sub produk, atau cabang..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <select
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
                value={branchFilter}
                onChange={(e) => setBranchFilter(e.target.value)}
              >
                <option value="all">Semua Cabang</option>
                {branches.map(branch => (
                  <option key={branch} value={branch}>{branch}</option>
                ))}
              </select>
              
              <select
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white"
                value={statusFilter}
                onChange={(e) => setStatusFilter(e.target.value)}
              >
                <option value="all">Semua Status</option>
                <option value="ok">Stok Cukup</option>
                <option value="warning">Stok Minimum</option>
                <option value="critical">Stok Kritis</option>
              </select>
              
              <button className="px-4 py-3 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter Lainnya
              </button>
            </div>
          </div>
        </div>

        {/* Stock Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Produk</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Sub Produk</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">
                    <div className="flex items-center gap-2">
                      <Building className="w-4 h-4" />
                      Cabang
                    </div>
                  </th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Stok</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Minimum</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {filteredItems.map((item) => {
                  const status = getStatus(item.stok, item.minimumStok);
                  const StatusIcon = status.icon;
                  
                  return (
                    <tr key={item.id} className="hover:bg-gray-50 transition-colors">
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-800">{item.produk.nama}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="font-medium text-gray-800">{item.nama}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex items-center gap-2">
                          <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                          <span className="text-gray-700">{item.cabang.nama}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className={`text-lg font-bold ${item.stok < item.minimumStok ? 'text-red-600' : item.stok === item.minimumStok ? 'text-orange-600' : 'text-green-600'}`}>
                          {item.stok}
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="text-gray-700">{item.minimumStok}</div>
                      </td>
                      <td className="py-4 px-6">
                        <div className={`px-4 py-2 rounded-full flex items-center gap-2 ${status.bgColor} ${status.textColor}`}>
                          <StatusIcon className="w-4 h-4" />
                          <span className="font-medium text-sm">{status.label}</span>
                        </div>
                      </td>
                      <td className="py-4 px-6">
                        <div className="flex gap-2">
                          {item.stok < item.minimumStok && (
                            <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm rounded-lg hover:from-green-600 hover:to-emerald-700">
                              Request Stock
                            </button>
                          )}
                          <button className="px-3 py-2 bg-gray-100 text-gray-700 text-sm rounded-lg hover:bg-gray-200">
                            Detail
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>

          {/* Empty State */}
          {filteredItems.length === 0 && (
            <div className="text-center py-12">
              <Package className="w-16 h-16 text-gray-300 mx-auto mb-4" />
              <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada data ditemukan</h3>
              <p className="text-gray-500">Coba ubah filter pencarian Anda</p>
            </div>
          )}

          {/* Footer */}
          <div className="px-6 py-4 bg-gray-50 border-t border-gray-200 flex justify-between items-center">
            <div className="text-sm text-gray-500">
              Menampilkan <span className="font-semibold">{filteredItems.length}</span> dari <span className="font-semibold">{items.length}</span> items
            </div>
            <div className="flex items-center gap-4">
              <button className="text-sm text-gray-600 hover:text-gray-800">
                Previous
              </button>
              <div className="flex gap-1">
                <button className="w-8 h-8 bg-green-600 text-white rounded-lg">1</button>
                <button className="w-8 h-8 text-gray-600 hover:bg-gray-100 rounded-lg">2</button>
                <button className="w-8 h-8 text-gray-600 hover:bg-gray-100 rounded-lg">3</button>
              </div>
              <button className="text-sm text-gray-600 hover:text-gray-800">
                Next
              </button>
            </div>
          </div>
        </div>

        {/* Critical Items Alert */}
        {stats.critical > 0 && (
          <div className="mt-6 bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-xl p-6">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <AlertCircle className="w-8 h-8 text-red-600" />
                <div>
                  <h3 className="font-semibold text-gray-800">Stok Kritis Terdeteksi!</h3>
                  <p className="text-gray-600">
                    Ada {stats.critical} barang dengan stok di bawah minimum. Segera lakukan restock.
                  </p>
                </div>
              </div>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2">
                <Package className="w-4 h-4" />
                Request ke Super Admin
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}