"use client";

import { useState, useEffect } from "react";
import { Plus, Trash2, Send, ChevronDown, Package } from "lucide-react";
import { useRouter } from "next/navigation";

interface SubProduk {
  id: string;
  produkId: string;
  cabangId: string;
  nama: string;
  deskripsi: string | null;
  satuan: string;
  trackingMode: string;
  stok: number;
  minimumStok: number;
  dibuatPada: string;
  diperbaruiPada: string;
  produk: {
    id: string;
    kategoriId: string;
    nama: string;
    deskripsi: string;
    dibuatPada: string;
    diperbaruiPada: string;
    kategori: {
      id: string;
      nama: string;
      deskripsi: string | null;
      dibuatPada: string;
      diperbaruiPada: string;
    };
  };
  cabang: {
    id: string;
    nama: string;
    jenis: string;
    alamat: string;
    penanggungJawab: string;
    telepon: string;
    aktif: boolean;
    dibuatPada: string;
    diperbaruiPada: string;
  };
  kode: string;
}

interface ItemForm {
  subProdukId: string;
  jumlah: number;
  catatan: string;
}

export default function CreateRestockPage() {
  const router = useRouter();
  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000";

  const [catatan, setCatatan] = useState("");
  const [items, setItems] = useState<ItemForm[]>([
    { subProdukId: "", jumlah: 1, catatan: "" },
  ]);
  const [loading, setLoading] = useState(false);
  const [submitting, setSubmitting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [subProdukList, setSubProdukList] = useState<SubProduk[]>([]);
  const [loadingSubProduk, setLoadingSubProduk] = useState(false);
  const [dropdownOpen, setDropdownOpen] = useState<number | null>(null);

  // Helper function to get auth token
  const getAuthToken = () => {
    if (typeof window !== 'undefined') {
      return localStorage.getItem('token');
    }
    return null;
  };

  // Fetch sub produk data
  useEffect(() => {
    fetchSubProduk();
  }, []);

  const fetchSubProduk = async () => {
    try {
      setLoadingSubProduk(true);
      setError(null);
      
      const token = getAuthToken();
      
      if (!token) {
        throw new Error("Token tidak ditemukan. Silakan login kembali.");
      }

      const res = await fetch(`${API_BASE_URL}/products/sub-produk/all`, {
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'ngrok-skip-browser-warning': 'true',
          'Authorization': `Bearer ${token}`
        }
      });
      
      if (res.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        router.push('/login');
        throw new Error("Sesi anda telah berakhir. Silakan login kembali.");
      }
      
      if (!res.ok) {
        throw new Error(`HTTP ${res.status}: Gagal mengambil data sub produk`);
      }
      
      const json = await res.json();
      
      if (json.success && json.data) {
        // Filter hanya sub produk dengan cabang "Pusat" (jenis: "pusat")
        // Atau tampilkan semua sesuai kebutuhan
        setSubProdukList(json.data);
      } else {
        throw new Error(json.message || "Gagal memuat data sub produk");
      }
    } catch (err) {
      console.error("Error fetching sub produk:", err);
      setError(err instanceof Error ? err.message : "Gagal memuat data produk");
    } finally {
      setLoadingSubProduk(false);
    }
  };

  const addItem = () => {
    if (items.length < 10) {
      setItems((prev) => [
        ...prev,
        { subProdukId: "", jumlah: 1, catatan: "" },
      ]);
    } else {
      setError("Maksimal 10 item per permintaan");
    }
  };

  const removeItem = (index: number) => {
    if (items.length > 1) {
      setItems((prev) => prev.filter((_, i) => i !== index));
    }
  };

  const updateItem = <K extends keyof ItemForm>(
    index: number,
    field: K,
    value: ItemForm[K]
  ) => {
    setItems((prev) => {
      const updated = [...prev];
      updated[index] = {
        ...updated[index],
        [field]: value,
      };
      return updated;
    });
  };

  // Get selected sub produk details
  const getSelectedSubProduk = (subProdukId: string) => {
    return subProdukList.find(item => item.id === subProdukId);
  };

  // Handle dropdown selection
  const handleSelectSubProduk = (index: number, subProdukId: string) => {
    updateItem(index, "subProdukId", subProdukId);
    setDropdownOpen(null);
  };

  const handleSubmit = async () => {
    setError(null);

    // Validasi
    if (items.length === 0) {
      setError("Minimal 1 item harus diisi");
      return;
    }

    for (const item of items) {
      if (!item.subProdukId) {
        setError("Sub produk wajib dipilih untuk semua item");
        return;
      }
      if (item.jumlah <= 0) {
        setError("Jumlah harus lebih dari 0");
        return;
      }
    }

    setSubmitting(true);

    try {
      const token = getAuthToken();
      
      if (!token) {
        throw new Error("Token tidak ditemukan. Silakan login kembali.");
      }

      // Prepare payload sesuai dengan format yang diterima API
      const payload = {
        items: items.map((item) => ({
          subProdukId: item.subProdukId,
          jumlah: item.jumlah,
          catatan: item.catatan || null,
        })),
        catatan: catatan || null,
      };

      console.log("Sending payload:", JSON.stringify(payload, null, 2));

      const res = await fetch(`${API_BASE_URL}/requests/restock`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "Accept": "application/json",
          "ngrok-skip-browser-warning": "true",
          "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(payload),
      });

      if (res.status === 401) {
        localStorage.removeItem('token');
        router.push('/login');
        throw new Error("Sesi anda telah berakhir. Silakan login kembali.");
      }

      const json = await res.json();

      if (!res.ok || !json.success) {
        throw new Error(json.message || "Gagal membuat permintaan restock");
      }

      console.log("Response from API:", json);
      
      alert(`Permintaan restock #${json.data.id} berhasil dibuat ✅`);
      
      router.push("/admin/incoming");
      router.refresh();
    } catch (err: unknown) {
      console.error("Error submitting restock:", err);
      if (err instanceof Error) {
        setError(err.message);
      } else {
        setError("Terjadi kesalahan saat mengirim permintaan");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-8">
      <div className="max-w-4xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-2xl md:text-3xl font-bold text-gray-900">
            Buat Permintaan Restock Baru
          </h1>
          <p className="text-gray-600 mt-2">
            Isi formulir di bawah ini untuk membuat permintaan restock barang
          </p>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-5">
            <div className="flex items-center">
              <div className="flex-1">
                <h3 className="text-lg font-medium text-red-800">Terjadi Kesalahan</h3>
                <p className="text-red-700 mt-1">{error}</p>
              </div>
            </div>
          </div>
        )}

        {/* Loading State for Sub Produk */}
        {loadingSubProduk && (
          <div className="mb-6 bg-blue-50 border border-blue-200 rounded-xl p-5">
            <div className="flex items-center">
              <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-blue-600 mr-3"></div>
              <p className="text-blue-700">Memuat data produk...</p>
            </div>
          </div>
        )}

       
        
        {/* Items Section */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6 mb-6">
          <div className="flex items-center justify-between mb-6">
            <h2 className="text-lg font-semibold text-gray-900">Daftar Barang</h2>
            <div className="text-sm text-gray-600">
              {items.length} dari 10 item
            </div>
          </div>

          <div className="space-y-6">
            {items.map((item, index) => {
              const selectedSubProduk = getSelectedSubProduk(item.subProdukId);
              
              return (
                <div
                  key={index}
                  className="border border-gray-200 rounded-xl p-5 bg-gray-50/50 hover:bg-gray-50 transition-all duration-200"
                >
                  <div className="flex items-center justify-between mb-4">
                    <h3 className="font-medium text-gray-900">Item #{index + 1}</h3>
                    {items.length > 1 && (
                      <button
                        onClick={() => removeItem(index)}
                        className="text-red-600 hover:text-red-800 flex items-center gap-1.5 text-sm px-3 py-1.5 hover:bg-red-50 rounded-lg transition-colors duration-200"
                      >
                        <Trash2 size={14} />
                        Hapus
                      </button>
                    )}
                  </div>

                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-5">
                    {/* Sub Produk Dropdown */}
                    <div className="relative">
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Pilih Produk <span className="text-red-500">*</span>
                      </label>
                      <button
                        type="button"
                        onClick={() => setDropdownOpen(dropdownOpen === index ? null : index)}
                        className={`w-full flex items-center justify-between border ${
                          selectedSubProduk ? "border-blue-300" : "border-gray-300"
                        } rounded-lg p-3 bg-white hover:border-blue-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-200`}
                      >
                        <div className="flex items-center gap-3 truncate">
                          <Package className={`h-5 w-5 flex-shrink-0 ${selectedSubProduk ? "text-blue-600" : "text-gray-400"}`} />
                          <div className="text-left truncate">
                            {selectedSubProduk ? (
                              <div>
                                <div className="font-medium text-gray-900 truncate">
                                  {selectedSubProduk.nama}
                                </div>
                                <div className="text-xs text-gray-500">
                                  Stok: {selectedSubProduk.stok} {selectedSubProduk.satuan} | 
                                  Cabang: {selectedSubProduk.cabang.nama} | 
                                  Kategori: {selectedSubProduk.produk.kategori.nama}
                                </div>
                              </div>
                            ) : (
                              <span className="text-gray-500">Pilih produk...</span>
                            )}
                          </div>
                        </div>
                        <ChevronDown className="h-5 w-5 text-gray-400 flex-shrink-0" />
                      </button>

                      {/* Dropdown Menu */}
                      {dropdownOpen === index && (
                        <div className="absolute z-10 mt-1 w-full bg-white border border-gray-300 rounded-lg shadow-lg max-h-64 overflow-y-auto">
                          <div className="p-2">
                            {subProdukList.length === 0 ? (
                              <div className="p-3 text-center text-gray-500">
                                {loadingSubProduk ? "Memuat..." : "Tidak ada produk tersedia"}
                              </div>
                            ) : (
                              subProdukList.map((subProduk) => (
                                <button
                                  key={subProduk.id}
                                  type="button"
                                  onClick={() => handleSelectSubProduk(index, subProduk.id)}
                                  className={`w-full text-left p-3 rounded-lg hover:bg-blue-50 hover:text-blue-700 transition-colors duration-150 ${
                                    item.subProdukId === subProduk.id ? "bg-blue-50 text-blue-700" : "text-gray-900"
                                  }`}
                                >
                                  <div className="font-medium truncate">
                                    {subProduk.nama}
                                  </div>
                                  <div className="text-xs text-gray-600 mt-1">
                                    Kode: {subProduk.kode} | Stok: {subProduk.stok} {subProduk.satuan} | 
                                    Cabang: {subProduk.cabang.nama}
                                  </div>
                                  <div className="text-xs text-gray-500 mt-0.5">
                                    Kategori: {subProduk.produk.kategori.nama}
                                  </div>
                                </button>
                              ))
                            )}
                          </div>
                        </div>
                      )}
                    </div>

                    {/* Jumlah Input */}
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">
                        Jumlah <span className="text-red-500">*</span>
                      </label>
                      <div className="relative">
                        <input
                          type="number"
                          min="1"
                          className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                          placeholder="Masukkan jumlah"
                          value={item.jumlah}
                          onChange={(e) =>
                            updateItem(index, "jumlah", Math.max(1, parseInt(e.target.value) || 1))
                          }
                        />
                        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-500">
                          {selectedSubProduk?.satuan || "unit"}
                        </div>
                      </div>
                      {selectedSubProduk && (
                        <p className="text-xs text-gray-500 mt-2">
                          Stok saat ini: {selectedSubProduk.stok} {selectedSubProduk.satuan}
                        </p>
                      )}
                    </div>
                  </div>

                  {/* Catatan Item (Opsional) */}
                  <div className="mt-4">
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Catatan Item (Opsional)
                    </label>
                    <input
                      type="text"
                      className="w-full border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none transition-all duration-200"
                      placeholder="Contoh: Stok menipis, Permintaan tinggi, Kebutuhan proyek, dll."
                      value={item.catatan}
                      onChange={(e) =>
                        updateItem(index, "catatan", e.target.value)
                      }
                    />
                  </div>
                </div>
              );
            })}
          </div>

          {/* Add Item Button */}
          <button
            onClick={addItem}
            disabled={items.length >= 10}
            className={`mt-6 w-full border-2 border-dashed rounded-xl p-4 flex flex-col items-center justify-center transition-all duration-200 group ${
              items.length >= 10
                ? "border-gray-200 bg-gray-50 cursor-not-allowed"
                : "border-gray-300 hover:border-blue-500 hover:bg-blue-50 hover:text-blue-700"
            }`}
          >
            <Plus className={`h-6 w-6 mb-2 ${
              items.length >= 10 ? "text-gray-400" : "text-gray-400 group-hover:text-blue-600"
            }`} />
            <span className={`font-medium ${
              items.length >= 10 ? "text-gray-400" : ""
            }`}>
              {items.length >= 10 ? "Maksimal 10 item tercapai" : "Tambah Item Lainnya"}
            </span>
            <span className="text-sm text-gray-500 mt-1">
              {items.length}/10 item
            </span>
          </button>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col sm:flex-row gap-4 justify-between pt-6 border-t">
          <button
            onClick={() => router.back()}
            className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
          >
            Kembali
          </button>

          <div className="flex gap-4">
            <button
              onClick={() => {
                setItems([{ subProdukId: "", jumlah: 1, catatan: "" }]);
                setCatatan("");
                setError(null);
              }}
              className="px-6 py-3 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50 hover:shadow focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500 transition-all duration-200"
            >
              Reset Form
            </button>

            <button
              onClick={handleSubmit}
              disabled={submitting || loadingSubProduk}
              className="px-8 py-3 border border-transparent rounded-lg shadow-sm text-sm font-medium text-white bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-green-500 disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 flex items-center justify-center gap-2"
            >
              {submitting ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white"></div>
                  Mengirim...
                </>
              ) : (
                <>
                  <Send size={16} />
                  Kirim Permintaan Restock
                </>
              )}
            </button>
          </div>
        </div>

        {/* Help Text */}
        <div className="mt-8 p-4 bg-blue-50 rounded-lg border border-blue-100">
          <h3 className="font-medium text-blue-800 mb-2">Informasi Penting</h3>
          <ul className="text-sm text-blue-700 space-y-1">
            <li>• Semua item dengan tanda (<span className="text-red-500">*</span>) wajib diisi</li>
            <li>• Pastikan jumlah yang diminta sesuai dengan kebutuhan</li>
            <li>• Permintaan akan ditinjau oleh admin pusat</li>
            <li>• Status permintaan dapat dicek di halaman permintaan restock</li>
          </ul>
        </div>
      </div>
    </div>
  );
}