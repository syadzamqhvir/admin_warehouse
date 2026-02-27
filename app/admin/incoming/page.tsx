'use client';

import { useRouter } from "next/navigation";
import { useState, useEffect, useMemo, useCallback } from 'react';
import { 
  Search, Filter, Package, Clock, CheckCircle, Truck,
  AlertCircle, Download, Eye, Check, X, RefreshCw, Printer, Plus,
  Box, PackageCheck, ClipboardList, ArrowDownCircle
} from 'lucide-react';

// Tipe data yang disederhanakan
interface SubProduk {
  id: string;
  nama: string;
  satuan: string;
  hargaDasar: string;
  stok: number;
}

interface RestockItem {
  id: number;
  jumlah: number;
  subProduk: SubProduk;
}

interface Admin {
  id: string;
  nama: string;
  email: string;
}

interface Cabang {
  id: string;
  nama: string;
  alamat: string;
  telepon: string;
  penanggungJawab: string;
}

interface RestockRequest {
  id: number;
  status: 'dikirim' | 'diterima' | 'ditolak' | 'menunggu';
  catatan: string;
  dibuatPada: string;
  dikirimPada: string | null;
  diterimaPada: string | null;
  kadaluarsaPada: string;
  items: RestockItem[];
  admin: Admin;
  cabangAdmin: Cabang;
}

interface ApiResponse {
  success: boolean;
  data: RestockRequest[];
  message: string;
}

// Helper functions
const formatDate = (dateString: string): string => {
  if (!dateString) return 'Tidak tersedia';
  
  try {
    const date = new Date(dateString);
    if (isNaN(date.getTime())) return 'Format tidak valid';
    
    const day = date.getDate().toString().padStart(2, '0');
    const month = date.toLocaleDateString('id-ID', { month: 'short' });
    const year = date.getFullYear();
    const hours = date.getHours().toString().padStart(2, '0');
    const minutes = date.getMinutes().toString().padStart(2, '0');
    
    return `${day} ${month} ${year} ${hours}:${minutes}`;
  } catch {
    return 'Error format';
  }
};

const getRelativeTime = (dateString: string): string => {
  if (!dateString) return '';
  
  try {
    const date = new Date(dateString);
    const now = new Date();
    const diffMs = now.getTime() - date.getTime();
    const diffMinutes = Math.floor(diffMs / (1000 * 60));
    const diffHours = Math.floor(diffMs / (1000 * 60 * 60));
    const diffDays = Math.floor(diffMs / (1000 * 60 * 60 * 24));
    
    if (diffMinutes < 1) return 'Baru saja';
    if (diffMinutes < 60) return `${diffMinutes} menit lalu`;
    if (diffHours < 24) return `${diffHours} jam lalu`;
    if (diffDays < 7) return `${diffDays} hari lalu`;
    
    return formatDate(dateString);
  } catch {
    return '';
  }
};

const formatCurrency = (amount: string | number): string => {
  const numAmount = typeof amount === 'string' ? parseInt(amount) || 0 : amount;
  return new Intl.NumberFormat('id-ID', {
    style: 'currency',
    currency: 'IDR',
    minimumFractionDigits: 0,
  }).format(numAmount);
};

// ========== FUNGSI GET AUTH TOKEN DIPINDAHKAN KE ATAS ==========
// Fungsi untuk mendapatkan token dari localStorage atau cookies
const getAuthToken = (): string | null => {
  // Coba dari localStorage terlebih dahulu
  if (typeof window !== 'undefined') {
    // Cek beberapa kemungkinan nama token
    const token = localStorage.getItem('token') || 
                  localStorage.getItem('auth_token') || 
                  localStorage.getItem('access_token') ||
                  document.cookie
                    .split('; ')
                    .find(row => row.startsWith('token='))
                    ?.split('=')[1];
    
    return token || null;
  }
  return null;
};
// ========== AKHIR PEMINDAHAN ==========

// Komponen untuk status badge
const StatusBadge = ({ status }: { status: string }) => {
  const config = {
    dikirim: { color: 'bg-blue-100 text-blue-800 border-blue-200', icon: <Truck className="h-3.5 w-3.5" />, label: 'Dikirim' },
    diterima: { color: 'bg-green-100 text-green-800 border-green-200', icon: <CheckCircle className="h-3.5 w-3.5" />, label: 'Diterima' },
    ditolak: { color: 'bg-red-100 text-red-800 border-red-200', icon: <X className="h-3.5 w-3.5" />, label: 'Ditolak' },
    menunggu: { color: 'bg-yellow-100 text-yellow-800 border-yellow-200', icon: <Clock className="h-3.5 w-3.5" />, label: 'Menunggu' },
  }[status] || { color: 'bg-gray-100 text-gray-800 border-gray-200', icon: <AlertCircle className="h-3.5 w-3.5" />, label: status };

  return (
    <span className={`inline-flex items-center gap-1.5 px-3 py-1.5 rounded-full text-xs font-semibold border ${config.color}`}>
      {config.icon}
      {config.label}
    </span>
  );
};

// Komponen untuk card statistik
const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color 
}: { 
  title: string; 
  value: number; 
  icon: React.ElementType;
  color: string;
}) => (
  <div className="bg-white rounded-xl shadow-sm p-5 border border-gray-100 hover:shadow-md transition-shadow">
    <div className="flex items-center">
      <div className={`p-3 rounded-lg ${color} mr-4`}>
        <Icon className="h-6 w-6" />
      </div>
      <div>
        <p className="text-sm font-medium text-gray-600">{title}</p>
        <p className="text-2xl font-bold text-gray-900 mt-1">{value}</p>
      </div>
    </div>
  </div>
);

// Komponen untuk modal menerima restock
const ReceiveRestockModal = ({ 
  isOpen, 
  onClose, 
  request,
  onReceive 
}: { 
  isOpen: boolean; 
  onClose: () => void;
  request: RestockRequest | null;
  onReceive: (requestId: number, catatan: string) => Promise<void>;
}) => {
  const [catatan, setCatatan] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  if (!isOpen || !request) return null;

  const handleSubmit = async () => {
    if (!request) return;
    
    setLoading(true);
    setError(null);
    
    try {
      await onReceive(request.id, catatan);
      onClose();
      setCatatan('');
    } catch (err) {
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
      <div className="bg-white rounded-xl shadow-xl max-w-md w-full">
        <div className="p-6">
          <div className="flex items-center justify-between mb-4">
            <div className="flex items-center">
              <div className="p-2 bg-green-100 text-green-600 rounded-lg mr-3">
                <PackageCheck className="h-6 w-6" />
              </div>
              <div>
                <h3 className="text-lg font-bold text-gray-900">Terima Barang Restock</h3>
                <p className="text-sm text-gray-600">Permintaan #{request.id}</p>
              </div>
            </div>
            <button
              onClick={onClose}
              className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <div className="mb-6">
            <div className="bg-blue-50 rounded-lg p-4 mb-4">
              <div className="flex items-center text-blue-700 mb-2">
                <Box className="h-4 w-4 mr-2" />
                <span className="text-sm font-medium">Detail Pengiriman</span>
              </div>
              <div className="space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-gray-600">Cabang:</span>
                  <span className="font-medium">{request.cabangAdmin.nama}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Dikirim pada:</span>
                  <span className="font-medium">{request.dikirimPada ? formatDate(request.dikirimPada) : '-'}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-gray-600">Jumlah item:</span>
                  <span className="font-medium">{request.items.length} jenis barang</span>
                </div>
              </div>
            </div>

            <div className="mb-4">
              <label className="block text-sm font-medium text-gray-700 mb-2">
                <div className="flex items-center">
                  <ClipboardList className="h-4 w-4 mr-2 text-gray-500" />
                  Catatan Penerimaan (Opsional)
                </div>
              </label>
              <textarea
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                placeholder="Contoh: Barang diterima lengkap, kondisi baik, tidak ada kerusakan"
                className="w-full px-3 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none text-sm resize-none"
                rows={3}
              />
              <p className="text-xs text-gray-500 mt-1">Catatan akan disimpan di riwayat permintaan</p>
            </div>

            {error && (
              <div className="mb-4 bg-red-50 border border-red-200 rounded-lg p-3">
                <div className="flex items-center text-red-700">
                  <AlertCircle className="h-4 w-4 mr-2 flex-shrink-0" />
                  <p className="text-sm">{error}</p>
                </div>
              </div>
            )}

            <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4">
              <div className="flex items-start">
                <AlertCircle className="h-5 w-5 text-yellow-600 mr-2 flex-shrink-0 mt-0.5" />
                <div>
                  <p className="text-sm font-medium text-yellow-800">Konfirmasi Penerimaan</p>
                  <p className="text-xs text-yellow-700 mt-1">
                    Dengan menekan tombol "Konfirmasi Terima", Anda menyatakan bahwa barang telah diterima di cabang dan stok akan otomatis diperbarui.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end gap-3">
            <button
              onClick={onClose}
              disabled={loading}
              className="px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 hover:bg-gray-50 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium"
            >
              Batal
            </button>
            <button
              onClick={handleSubmit}
              disabled={loading}
              className="px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 disabled:opacity-50 disabled:cursor-not-allowed text-sm font-medium flex items-center"
            >
              {loading ? (
                <>
                  <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-white mr-2"></div>
                  Memproses...
                </>
              ) : (
                <>
                  <Check className="h-4 w-4 mr-2" />
                  Konfirmasi Terima
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function RestockRequestsPage() {
  const [requests, setRequests] = useState<RestockRequest[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('semua');
  const [selectedRequest, setSelectedRequest] = useState<RestockRequest | null>(null);
  const [showDetailModal, setShowDetailModal] = useState(false);
  const [showReceiveModal, setShowReceiveModal] = useState(false);
  const [isRefreshing, setIsRefreshing] = useState(false);
  const router = useRouter();

  const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL || 'http://localhost:3000/api';

  // Fungsi untuk fetch data dengan authentication
  const fetchRestockRequests = async () => {
    try {
      setIsRefreshing(true);
      setError(null);
      
      const token = getAuthToken(); // <-- Sekarang berfungsi karena sudah didefinisikan di atas
      
      if (!token) {
        setError('Token tidak ditemukan. Silakan login ulang.');
        setLoading(false);
        setIsRefreshing(false);
        return;
      }

      const FULL_API_URL = `${API_BASE_URL}/requests/restock`;
      console.log('Fetching from:', FULL_API_URL);

      const response = await fetch(FULL_API_URL, {
        method: 'GET',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
          'ngrok-skip-browser-warning': 'true',
        },
        cache: 'no-store'
      });
      
      console.log('Response status:', response.status);
      
      if (!response.ok) {
        if (response.status === 401) {
          throw new Error('Sesi telah berakhir. Silakan login ulang.');
        }
        if (response.status === 404) {
          throw new Error('Endpoint tidak ditemukan.');
        }
        throw new Error(`HTTP ${response.status}: ${response.statusText}`);
      }
      
      const responseText = await response.text();
      console.log('Raw response text:', responseText);
      
      let data: ApiResponse;
      try {
        data = JSON.parse(responseText);
      } catch (jsonError) {
        console.error('JSON parse error:', jsonError);
        throw new Error('Response bukan JSON valid');
      }
      
      console.log('Parsed data:', data);
      
      if (data.success) {
        setRequests(Array.isArray(data.data) ? data.data : []);
      } else {
        throw new Error(data.message || 'API gagal');
      }
    } catch (err) {
      console.error('Error:', err);
      setError(err instanceof Error ? err.message : 'Terjadi kesalahan saat memuat data');
    } finally {
      setLoading(false);
      setIsRefreshing(false);
    }
  };

  useEffect(() => {
    fetchRestockRequests();
  }, []);

  // ==================== FUNGSI FILTER ====================
  
  /**
   * Fungsi untuk memeriksa apakah sebuah string mengandung search term
   * Handle null/undefined values
   */
  const containsSearchTerm = (value: string | null | undefined, searchLower: string): boolean => {
    if (!value) return false;
    return value.toLowerCase().includes(searchLower);
  };

  /**
   * Fungsi filtering yang ditingkatkan
   */
  const filterRequests = useCallback((requests: RestockRequest[], search: string, status: string) => {
    // Jika search kosong dan status semua, return semua requests
    if (!search.trim() && status === 'semua') {
      return requests;
    }

    const searchLower = search.toLowerCase().trim();

    return requests.filter(request => {
      // Filter berdasarkan status terlebih dahulu
      if (status !== 'semua' && request.status !== status) {
        return false;
      }

      // Jika search kosong, return true (karena status sudah sesuai)
      if (!searchLower) {
        return true;
      }

      // ===== PENCARIAN DI SEMUA FIELD =====
      
      // 1. ID Request (konversi ke string)
      if (request.id.toString().includes(searchLower)) {
        return true;
      }

      // 2. Informasi Cabang
      if (containsSearchTerm(request.cabangAdmin?.nama, searchLower) ||
          containsSearchTerm(request.cabangAdmin?.alamat, searchLower) ||
          containsSearchTerm(request.cabangAdmin?.telepon, searchLower) ||
          containsSearchTerm(request.cabangAdmin?.penanggungJawab, searchLower)) {
        return true;
      }

      // 3. Informasi Admin
      if (containsSearchTerm(request.admin?.nama, searchLower) ||
          containsSearchTerm(request.admin?.email, searchLower)) {
        return true;
      }

      // 4. Catatan
      if (containsSearchTerm(request.catatan, searchLower)) {
        return true;
      }

      // 5. Status (dalam bahasa Indonesia)
      if (request.status.toLowerCase().includes(searchLower)) {
        return true;
      }

      // 6. Items/Produk
      const hasMatchingItem = request.items.some(item => {
        const subProduk = item.subProduk;
        return containsSearchTerm(subProduk?.nama, searchLower) ||
               containsSearchTerm(subProduk?.id, searchLower) ||
               containsSearchTerm(subProduk?.satuan, searchLower) ||
               item.jumlah.toString().includes(searchLower);
      });

      if (hasMatchingItem) {
        return true;
      }

      // 7. Tanggal (format: "28 Feb 2025 14:30")
      try {
        const dateStr = formatDate(request.dibuatPada).toLowerCase();
        if (dateStr.includes(searchLower)) {
          return true;
        }
      } catch (e) {
        // Abaikan error parsing tanggal
      }

      return false;
    });
  }, []);

  // Gunakan useMemo untuk mengoptimalkan filtering
  const filteredRequests = useMemo(() => {
    return filterRequests(requests, searchTerm, statusFilter);
  }, [requests, searchTerm, statusFilter, filterRequests]);

  // Handler untuk membersihkan pencarian
  const handleClearSearch = () => {
    setSearchTerm('');
  };

  // ==================== AKHIR FUNGSI FILTER ====================

  // Handler untuk menerima restock (barang datang)
  const handleReceiveRestock = async (requestId: number, catatan: string = '') => {
    try {
      const token = getAuthToken();
      
      if (!token) {
        alert('Token autentikasi tidak ditemukan. Silakan login ulang.');
        return;
      }

      const receiveUrl = `${API_BASE_URL}/requests/restock/${requestId}/receive`;
      console.log('Mengirim request ke:', receiveUrl);
      
      const response = await fetch(receiveUrl, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ catatan }),
      });

      const responseText = await response.text();
      console.log('Receive response:', responseText);
      
      let data;
      try {
        data = JSON.parse(responseText);
      } catch (e) {
        throw new Error('Format response tidak valid');
      }
      
      if (response.ok && data.success) {
        alert(`✅ Permintaan restock #${requestId} berhasil diterima!\n\nStok barang telah diperbarui.`);
        fetchRestockRequests(); // Refresh data
      } else {
        throw new Error(data.message || 'Gagal menerima restock');
      }
    } catch (err) {
      console.error('Error receiving restock:', err);
      throw new Error(`❌ Gagal menerima restock: ${err instanceof Error ? err.message : 'Terjadi kesalahan'}`);
    }
  };

  // Handler untuk update status
  const handleUpdateStatus = async (requestId: number, newStatus: string) => {
    if (!confirm(`Ubah status permintaan #${requestId} menjadi "${newStatus}"?`)) {
      return;
    }

    try {
      const token = getAuthToken();
      if (!token) {
        alert('Token autentikasi tidak ditemukan. Silakan login ulang.');
        return;
      }

      const updateUrl = `${API_BASE_URL}/requests/restock/${requestId}/status`;
      
      const response = await fetch(updateUrl, {
        method: 'PATCH',
        headers: {
          'Content-Type': 'application/json',
          'Accept': 'application/json',
          'Authorization': `Bearer ${token}`,
        },
        body: JSON.stringify({ status: newStatus }),
      });

      const data = await response.json();
      
      if (response.ok && data.success) {
        alert(`Status permintaan #${requestId} berhasil diubah`);
        fetchRestockRequests();
      } else {
        throw new Error(data.message || 'Gagal mengupdate status');
      }
    } catch (err) {
      console.error('Error updating status:', err);
      alert(`Gagal mengupdate status: ${err instanceof Error ? err.message : 'Terjadi kesalahan'}`);
    }
  };

  // Handler untuk buka modal menerima restock
  const handleOpenReceiveModal = (request: RestockRequest) => {
    if (request.status !== 'dikirim') {
      alert('Hanya permintaan dengan status "dikirim" yang dapat diterima.');
      return;
    }
    setSelectedRequest(request);
    setShowReceiveModal(true);
  };

  // Hitung statistik
  const stats = {
    total: requests.length,
    menunggu: requests.filter(r => r.status === 'menunggu').length,
    dikirim: requests.filter(r => r.status === 'dikirim').length,
    diterima: requests.filter(r => r.status === 'diterima').length,
    ditolak: requests.filter(r => r.status === 'ditolak').length,
  };

  // Handler untuk lihat detail
  const handleViewDetail = (request: RestockRequest) => {
    setSelectedRequest(request);
    setShowDetailModal(true);
  };

  // Export data ke CSV
  const handleExportCSV = () => {
    if (filteredRequests.length === 0) return;
    
    const headers = ['ID', 'Cabang', 'Admin', 'Status', 'Jumlah Item', 'Total Quantity', 'Dibuat Pada', 'Catatan'];
    const csvData = filteredRequests.map(req => [
      req.id,
      `"${req.cabangAdmin.nama}"`,
      `"${req.admin.nama}"`,
      req.status,
      req.items.length,
      req.items.reduce((sum, item) => sum + item.jumlah, 0),
      formatDate(req.dibuatPada),
      `"${(req.catatan || '').replace(/"/g, '""')}"`
    ]);

    const csvContent = [headers.join(','), ...csvData.map(row => row.join(','))].join('\n');
    const blob = new Blob(['\uFEFF' + csvContent], { type: 'text/csv;charset=utf-8;' });
    const url = window.URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `permintaan-restock-${new Date().toISOString().split('T')[0]}.csv`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    window.URL.revokeObjectURL(url);
  };

  // Handler untuk buat permintaan baru
  const handleCreateNewRequest = () => {
    router.push("/admin/incoming/create");
  };
  
  // Render loading state
  if (loading && !isRefreshing) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
        <div className="max-w-7xl mx-auto">
          <div className="flex items-center justify-center h-96">
            <div className="text-center">
              <div className="inline-block animate-spin rounded-full h-12 w-12 border-[3px] border-current border-t-transparent text-blue-600"></div>
              <p className="mt-4 text-gray-600 font-medium">Memuat data permintaan restock...</p>
            </div>
          </div>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 p-4 md:p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div>
              <h1 className="text-2xl md:text-3xl font-bold text-gray-900">Permintaan Restock</h1>
              <p className="text-gray-600 mt-2">Kelola permintaan restock barang dari berbagai cabang</p>
            </div>
            <div className="flex items-center gap-3">
              <button
                onClick={handleCreateNewRequest}
                className="inline-flex items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-emerald-600 to-emerald-700 hover:from-emerald-700 hover:to-emerald-800"
              >
                <Plus className="h-4 w-4 mr-2" />
                Buat Permintaan
              </button>
              <button
                onClick={handleExportCSV}
                disabled={filteredRequests.length === 0}
                className={`inline-flex items-center px-4 py-2.5 border border-gray-300 rounded-lg shadow-sm text-sm font-medium ${
                  filteredRequests.length === 0 
                    ? 'text-gray-400 bg-gray-100 cursor-not-allowed' 
                    : 'text-gray-700 bg-white hover:bg-gray-50'
                }`}
              >
                <Download className="h-4 w-4 mr-2" />
                Export CSV
              </button>
              <button
                onClick={fetchRestockRequests}
                className="inline-flex items-center px-4 py-2.5 border border-transparent text-sm font-medium rounded-lg shadow-sm text-white bg-gradient-to-r from-blue-600 to-blue-700 hover:from-blue-700 hover:to-blue-800"
              >
                <RefreshCw className={`h-4 w-4 mr-2 ${isRefreshing ? 'animate-spin' : ''}`} />
                {isRefreshing ? 'Memuat...' : 'Refresh'}
              </button>
            </div>
          </div>
        </div>

        {/* Error Display */}
        {error && (
          <div className="mb-6 bg-red-50 border border-red-200 rounded-xl p-5">
            <div className="flex items-center">
              <AlertCircle className="h-6 w-6 text-red-600 mr-3" />
              <div className="flex-1">
                <h3 className="text-lg font-medium text-red-800">Terjadi Kesalahan</h3>
                <p className="text-red-700 mt-1">{error}</p>
                {error.includes('Token') || error.includes('Sesi') ? (
                  <div className="mt-3">
                    <a
                      href="/login"
                      className="inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-red-600 hover:bg-red-700"
                    >
                      Login Ulang
                    </a>
                  </div>
                ) : (
                  <button
                    onClick={fetchRestockRequests}
                    className="mt-3 inline-flex items-center px-4 py-2 border border-transparent text-sm font-medium rounded-md text-white bg-blue-600 hover:bg-blue-700"
                  >
                    <RefreshCw className="h-4 w-4 mr-2" />
                    Coba Lagi
                  </button>
                )}
              </div>
            </div>
          </div>
        )}

        {/* Stats Cards */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 md:gap-6 mb-8">
          <StatCard 
            title="Total Permintaan" 
            value={stats.total} 
            icon={Package} 
            color="bg-blue-50 text-blue-600" 
          />
          <StatCard 
            title="Menunggu" 
            value={stats.menunggu} 
            icon={Clock} 
            color="bg-yellow-50 text-yellow-600" 
          />
          <StatCard 
            title="Dikirim" 
            value={stats.dikirim} 
            icon={Truck} 
            color="bg-blue-50 text-blue-600" 
          />
          <StatCard 
            title="Diterima" 
            value={stats.diterima} 
            icon={CheckCircle} 
            color="bg-green-50 text-green-600" 
          />
          <StatCard 
            title="Ditolak" 
            value={stats.ditolak} 
            icon={X} 
            color="bg-red-50 text-red-600" 
          />
        </div>

        {/* Filters */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 p-5 md:p-6 mb-6">
          <div className="flex flex-col md:flex-row gap-4">
            <div className="flex-1 relative">
              <Search className="absolute left-3.5 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari berdasarkan ID, cabang, admin, produk, atau catatan..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="w-full pl-11 pr-10 py-2.5 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none"
              />
              {searchTerm && (
                <button
                  onClick={handleClearSearch}
                  className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
                >
                  <X className="h-5 w-5" />
                </button>
              )}
            </div>
            <div className="flex items-center gap-3">
              <div className="flex items-center gap-2">
                <Filter className="h-5 w-5 text-gray-400" />
                <select
                  value={statusFilter}
                  onChange={(e) => setStatusFilter(e.target.value)}
                  className="border border-gray-300 rounded-lg px-3 py-2.5 focus:ring-2 focus:ring-blue-500 focus:border-blue-500 outline-none min-w-[150px]"
                >
                  <option value="semua">Semua Status</option>
                  <option value="menunggu">Menunggu</option>
                  <option value="dikirim">Dikirim</option>
                  <option value="diterima">Diterima</option>
                  <option value="ditolak">Ditolak</option>
                </select>
              </div>
            </div>
          </div>
          
          {/* Info hasil pencarian */}
          {searchTerm && (
            <div className="mt-3 text-sm text-gray-600">
              Ditemukan <span className="font-semibold text-blue-600">{filteredRequests.length}</span> hasil untuk "{searchTerm}"
            </div>
          )}
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl shadow-sm border border-gray-100 overflow-hidden">
          <div className="overflow-x-auto">
            <table className="min-w-full divide-y divide-gray-200">
              <thead className="bg-gray-50">
                <tr>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">ID</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Cabang</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Admin</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Status</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Jumlah Item</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Dibuat Pada</th>
                  <th className="px-6 py-4 text-left text-xs font-semibold text-gray-700 uppercase">Aksi</th>
                </tr>
              </thead>
              <tbody className="bg-white divide-y divide-gray-200">
                {filteredRequests.length === 0 ? (
                  <tr>
                    <td colSpan={7} className="px-6 py-12 text-center">
                      <div className="text-gray-500">
                        <Package className="h-12 w-12 mx-auto text-gray-300 mb-3" />
                        <p className="font-medium text-gray-600">Tidak ada data permintaan restock</p>
                        {searchTerm && (
                          <p className="mt-1 text-sm">
                            Tidak ditemukan hasil untuk "{searchTerm}"
                            <button
                              onClick={handleClearSearch}
                              className="ml-2 text-blue-600 hover:text-blue-800 font-medium"
                            >
                              Hapus pencarian
                            </button>
                          </p>
                        )}
                      </div>
                    </td>
                  </tr>
                ) : (
                  filteredRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-8 h-8 flex items-center justify-center bg-blue-50 text-blue-700 font-semibold rounded-lg mr-3">#</div>
                          <div>
                            <div className="text-sm font-semibold text-gray-900">#{request.id}</div>
                            <div className="text-xs text-gray-500">{getRelativeTime(request.dibuatPada)}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{request.cabangAdmin.nama}</div>
                        <div className="text-sm text-gray-500 truncate max-w-[200px]">{request.cabangAdmin.alamat}</div>
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm font-medium text-gray-900">{request.admin.nama}</div>
                        <div className="text-sm text-gray-500 truncate max-w-[200px]">{request.admin.email}</div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <StatusBadge status={request.status} />
                      </td>
                      <td className="px-6 py-4">
                        <div className="text-sm text-gray-900 font-medium">{request.items.length} item</div>
                        <div className="text-sm text-gray-500">
                          Total: <span className="font-semibold">{request.items.reduce((sum, item) => sum + item.jumlah, 0)}</span> unit
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="text-sm text-gray-900">{formatDate(request.dibuatPada)}</div>
                        {request.dikirimPada && (
                          <div className="text-xs text-gray-500">Dikirim: {formatDate(request.dikirimPada)}</div>
                        )}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center gap-2">
                          <button
                            onClick={() => handleViewDetail(request)}
                            className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                          >
                            <Eye className="h-3.5 w-3.5 mr-1.5" />
                            Detail
                          </button>
                          
                          {request.status === 'menunggu' && (
                            <>
                              <button
                                onClick={() => handleUpdateStatus(request.id, 'dikirim')}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent rounded-md text-white bg-blue-600 hover:bg-blue-700"
                              >
                                <Truck className="h-3.5 w-3.5 mr-1.5" />
                                Kirim
                              </button>
                              <button
                                onClick={() => handleUpdateStatus(request.id, 'ditolak')}
                                className="inline-flex items-center px-3 py-1.5 border border-gray-300 rounded-md text-gray-700 bg-white hover:bg-gray-50"
                              >
                                <X className="h-3.5 w-3.5 mr-1.5" />
                                Tolak
                              </button>
                            </>
                          )}
                          
                          {request.status === 'dikirim' && (
                            <>
                              <button
                                onClick={() => handleOpenReceiveModal(request)}
                                className="inline-flex items-center px-3 py-1.5 border border-transparent rounded-md text-white bg-green-600 hover:bg-green-700"
                              >
                                <ArrowDownCircle className="h-3.5 w-3.5 mr-1.5" />
                                Terima Barang
                              </button>
                            </>
                          )}
                        </div>
                      </td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Pagination Info */}
        {filteredRequests.length > 0 && (
          <div className="mt-6 flex items-center justify-between bg-white px-6 py-4 rounded-xl shadow-sm border border-gray-100">
            <div className="text-sm text-gray-700">
              Menampilkan <span className="font-semibold">{filteredRequests.length}</span> dari{' '}
              <span className="font-semibold">{requests.length}</span> permintaan
            </div>
            {searchTerm && (
              <div className="text-sm text-gray-500">
                <button
                  onClick={handleClearSearch}
                  className="text-blue-600 hover:text-blue-800 font-medium"
                >
                  Hapus pencarian
                </button>
              </div>
            )}
          </div>
        )}

        {/* Modal Detail */}
        {showDetailModal && selectedRequest && (
          <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center p-4 z-50">
            <div className="bg-white rounded-xl shadow-xl max-w-4xl w-full max-h-[90vh] overflow-y-auto">
              <div className="p-6 md:p-8">
                <div className="flex items-center justify-between mb-6">
                  <div>
                    <h3 className="text-xl md:text-2xl font-bold text-gray-900">
                      Detail Permintaan Restock #{selectedRequest.id}
                    </h3>
                    <p className="text-gray-600 mt-1">Dibuat oleh {selectedRequest.admin.nama}</p>
                  </div>
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="text-gray-400 hover:text-gray-600 hover:bg-gray-100 p-2 rounded-full"
                  >
                    <X className="h-6 w-6" />
                  </button>
                </div>

                {/* Informasi Utama */}
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
                  <div className="space-y-6">
                    <div className="bg-blue-50 rounded-xl p-5 border border-blue-100">
                      <h4 className="text-sm font-semibold text-blue-800 mb-3">Informasi Cabang</h4>
                      <p className="text-gray-900 font-semibold">{selectedRequest.cabangAdmin.nama}</p>
                      <p className="text-sm text-gray-600">{selectedRequest.cabangAdmin.alamat}</p>
                      <p className="text-sm text-gray-600">Telp: {selectedRequest.cabangAdmin.telepon}</p>
                      <p className="text-sm text-gray-600">Penanggung Jawab: {selectedRequest.cabangAdmin.penanggungJawab}</p>
                    </div>
                  </div>
                  
                  <div className="space-y-6">
                    <div className="bg-white rounded-xl p-5 border border-gray-200 shadow-sm">
                      <h4 className="text-sm font-semibold text-gray-700 mb-3">Status & Timeline</h4>
                      <div className="space-y-3">
                        <div className="flex items-center justify-between">
                          <span className="text-gray-600">Status:</span>
                          <StatusBadge status={selectedRequest.status} />
                        </div>
                        <div className="space-y-1.5 text-sm">
                          <div className="flex justify-between">
                            <span className="text-gray-600">Dibuat:</span>
                            <span className="font-medium">{formatDate(selectedRequest.dibuatPada)}</span>
                          </div>
                          {selectedRequest.dikirimPada && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Dikirim:</span>
                              <span className="font-medium">{formatDate(selectedRequest.dikirimPada)}</span>
                            </div>
                          )}
                          {selectedRequest.diterimaPada && (
                            <div className="flex justify-between">
                              <span className="text-gray-600">Diterima:</span>
                              <span className="font-medium">{formatDate(selectedRequest.diterimaPada)}</span>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Daftar Barang */}
                <div className="mb-8">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="text-lg font-semibold text-gray-900">Barang yang Diminta</h4>
                    <div className="text-sm text-gray-600">
                      {selectedRequest.items.length} jenis barang | Total: {selectedRequest.items.reduce((sum, item) => sum + item.jumlah, 0)} unit
                    </div>
                  </div>
                  <div className="overflow-x-auto rounded-xl border border-gray-200">
                    <table className="min-w-full divide-y divide-gray-200">
                      <thead className="bg-gray-50">
                        <tr>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">No</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Nama Produk</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Jumlah</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Satuan</th>
                          <th className="px-4 py-3 text-left text-xs font-semibold text-gray-700 uppercase">Stok Saat Ini</th>
                        </tr>
                      </thead>
                      <tbody className="bg-white divide-y divide-gray-200">
                        {selectedRequest.items.map((item, index) => (
                          <tr key={item.id} className="hover:bg-gray-50">
                            <td className="px-4 py-4 whitespace-nowrap">
                              <div className="text-sm text-gray-900 font-medium">{index + 1}</div>
                            </td>
                            <td className="px-4 py-4">
                              <div className="text-sm font-medium text-gray-900">{item.subProduk.nama}</div>
                              <div className="text-xs text-gray-500">SKU: {item.subProduk.id}</div>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-semibold">
                                {item.jumlah}
                              </span>
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap text-sm text-gray-900">
                              {item.subProduk.satuan}
                            </td>
                            <td className="px-4 py-4 whitespace-nowrap">
                              <span className={`px-3 py-1 rounded-full text-sm font-semibold ${
                                item.subProduk.stok < item.jumlah 
                                  ? 'bg-red-100 text-red-800'
                                  : 'bg-green-100 text-green-800'
                              }`}>
                                {item.subProduk.stok} unit
                              </span>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                </div>

                {/* Catatan */}
                {selectedRequest.catatan && (
                  <div className="mb-6">
                    <h4 className="text-sm font-semibold text-gray-700 mb-2">Catatan:</h4>
                    <div className="bg-gray-50 rounded-lg p-4 border border-gray-200">
                      <p className="text-gray-700">{selectedRequest.catatan}</p>
                    </div>
                  </div>
                )}

                {/* Actions */}
                <div className="flex flex-col sm:flex-row justify-end gap-3 pt-6 border-t">
                  {selectedRequest.status === 'dikirim' && (
                    <button
                      onClick={() => {
                        setShowDetailModal(false);
                        setTimeout(() => handleOpenReceiveModal(selectedRequest), 100);
                      }}
                      className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-lg text-white bg-green-600 hover:bg-green-700"
                    >
                      <PackageCheck className="h-4 w-4 mr-2" />
                      Terima Barang Datang
                    </button>
                  )}
                  
                  <button
                    onClick={() => {
                      const printWindow = window.open('', '_blank');
                      if (printWindow) {
                        printWindow.document.write(`
                          <html><head><title>Detail Permintaan #${selectedRequest.id}</title></head>
                          <body><h1>Detail Permintaan Restock #${selectedRequest.id}</h1></body></html>
                        `);
                        printWindow.document.close();
                        printWindow.print();
                      }
                    }}
                    className="inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50"
                  >
                    <Printer className="h-4 w-4 mr-2" />
                    Cetak Detail
                  </button>
                  
                  {selectedRequest.status === 'menunggu' && (
                    <button
                      onClick={() => {
                        setShowDetailModal(false);
                        setTimeout(() => handleUpdateStatus(selectedRequest.id, 'dikirim'), 100);
                      }}
                      className="inline-flex items-center justify-center px-4 py-2.5 border border-transparent rounded-lg text-white bg-blue-600 hover:bg-blue-700"
                    >
                      <Truck className="h-4 w-4 mr-2" />
                      Setujui & Kirim
                    </button>
                  )}
                  
                  <button
                    onClick={() => setShowDetailModal(false)}
                    className="inline-flex items-center justify-center px-4 py-2.5 border border-gray-300 rounded-lg text-gray-700 bg-white hover:bg-gray-50"
                  >
                    Tutup
                  </button>
                </div>
              </div>
            </div>
          </div>
        )}

        {/* Modal Menerima Restock */}
        <ReceiveRestockModal
          isOpen={showReceiveModal}
          onClose={() => {
            setShowReceiveModal(false);
            setSelectedRequest(null);
          }}
          request={selectedRequest}
          onReceive={handleReceiveRestock}
        />
      </div>
    </div>
  );
}