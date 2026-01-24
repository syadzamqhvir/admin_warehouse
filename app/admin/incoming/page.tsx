// app/admin/incoming/page.tsx
"use client";

import { 
  Package, 
  Truck, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Search,
  Filter,
  User,
  Phone,
  Calendar,
  Download,
  Eye,
  CheckSquare,
  XCircle,
  MapPin,
  Building,
  ChevronRight,
  Bell,
  RefreshCw,
  Mail
} from "lucide-react";
import { useState } from "react";

const IncomingPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Data dummy barang masuk dari Super Admin
  const incomingItems = [
    {
      id: "INC-001",
      requestId: "REQ-001",
      fromSuperAdmin: "Super Admin Pusat",
      items: [
        { name: "Laptop Dell XPS 13", quantity: 20, unit: "unit" },
        { name: "Monitor 24 inch", quantity: 15, unit: "unit" },
        { name: "Keyboard Wireless", quantity: 30, unit: "pcs" }
      ],
      requestDate: "10 Jan 2024",
      estimatedArrival: "15 Jan 2024",
      actualArrival: "15 Jan 2024, 10:30",
      status: "delivered", // pending, processing, shipped, delivered, cancelled
      totalItems: 65,
      shippingMethod: "Kurir Ekspress",
      trackingNumber: "TRK-7890123456",
      driver: {
        name: "Bambang Wijaya",
        phone: "081277778888"
      },
      notes: "Barang fragile, handle with care",
      priority: "high"
    },
    {
      id: "INC-002",
      requestId: "REQ-002",
      fromSuperAdmin: "Super Admin Pusat",
      items: [
        { name: "Printer Epson L3150", quantity: 15, unit: "unit" },
        { name: "Kertas A4", quantity: 50, unit: "rim" },
        { name: "Toner Printer", quantity: 30, unit: "box" }
      ],
      requestDate: "12 Jan 2024",
      estimatedArrival: "18 Jan 2024",
      actualArrival: null,
      status: "shipped",
      totalItems: 95,
      shippingMethod: "Truck Delivery",
      trackingNumber: "TRK-7890123457",
      driver: {
        name: "Ahmad Rizki",
        phone: "081288889999"
      },
      notes: "Akan dikirim dalam 2 batch",
      priority: "medium"
    },
    {
      id: "INC-003",
      requestId: "REQ-003",
      fromSuperAdmin: "Super Admin Pusat",
      items: [
        { name: "Meja Kerja Executive", quantity: 25, unit: "unit" },
        { name: "Kursi Kantor Ergonomic", quantity: 25, unit: "unit" }
      ],
      requestDate: "14 Jan 2024",
      estimatedArrival: "22 Jan 2024",
      actualArrival: null,
      status: "processing",
      totalItems: 50,
      shippingMethod: "Truck Delivery",
      trackingNumber: null,
      driver: null,
      notes: "Masih dalam proses packing",
      priority: "low"
    },
    {
      id: "INC-004",
      requestId: "REQ-004",
      fromSuperAdmin: "Super Admin Pusat",
      items: [
        { name: "AC Split 1 PK", quantity: 10, unit: "unit" },
        { name: "Proyektor", quantity: 8, unit: "unit" }
      ],
      requestDate: "16 Jan 2024",
      estimatedArrival: "25 Jan 2024",
      actualArrival: null,
      status: "pending",
      totalItems: 18,
      shippingMethod: null,
      trackingNumber: null,
      driver: null,
      notes: "Menunggu konfirmasi dari warehouse",
      priority: "high"
    },
  ];

  // Stats
  const stats = {
    total: incomingItems.length,
    pending: incomingItems.filter(d => d.status === "pending").length,
    processing: incomingItems.filter(d => d.status === "processing").length,
    shipped: incomingItems.filter(d => d.status === "shipped").length,
    delivered: incomingItems.filter(d => d.status === "delivered").length,
  };

  // Filter items
  const filteredItems = incomingItems.filter(item => {
    const matchesSearch = 
      item.id.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.requestId.toLowerCase().includes(searchTerm.toLowerCase()) ||
      item.trackingNumber?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === "all" || item.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: string) => {
    switch(status) {
      case "pending":
        return { 
          color: "bg-yellow-50 text-yellow-800 border-yellow-200", 
          icon: Clock, 
          label: "Menunggu Proses",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-700"
        };
      case "processing":
        return { 
          color: "bg-blue-50 text-blue-800 border-blue-200", 
          icon: Package, 
          label: "Diproses Super Admin",
          bgColor: "bg-blue-100",
          textColor: "text-blue-700"
        };
      case "shipped":
        return { 
          color: "bg-purple-50 text-purple-800 border-purple-200", 
          icon: Truck, 
          label: "Dalam Pengiriman",
          bgColor: "bg-purple-100",
          textColor: "text-purple-700"
        };
      case "delivered":
        return { 
          color: "bg-green-50 text-green-800 border-green-200", 
          icon: CheckCircle, 
          label: "Sudah Diterima",
          bgColor: "bg-green-100",
          textColor: "text-green-700"
        };
      case "cancelled":
        return { 
          color: "bg-red-50 text-red-800 border-red-200", 
          icon: XCircle, 
          label: "Dibatalkan",
          bgColor: "bg-red-100",
          textColor: "text-red-700"
        };
      default:
        return { 
          color: "bg-gray-50 text-gray-800 border-gray-200", 
          icon: Clock, 
          label: "Pending",
          bgColor: "bg-gray-100",
          textColor: "text-gray-700"
        };
    }
  };

  const formatDate = (dateString: string | null) => {
    if (!dateString) return "-";
    return dateString;
  };

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Package className="w-8 h-8 text-green-600" />
                Barang Masuk dari Super Admin
              </h1>
              <p className="text-gray-600 mt-2">Monitor dan kelola stok yang datang dari pusat</p>
            </div>
            <div className="flex gap-3">
              <button className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <RefreshCw className="w-4 h-4" />
                Refresh
              </button>
              <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
                <Package className="w-5 h-5" />
                Request Baru ke Super Admin
              </button>
            </div>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total Request</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <Package className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Menunggu</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.pending}</p>
              </div>
              <div className="p-2 bg-yellow-50 rounded-lg">
                <Clock className="w-6 h-6 text-yellow-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Diproses</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.processing}</p>
              </div>
              <div className="p-2 bg-blue-50 rounded-lg">
                <Package className="w-6 h-6 text-blue-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Dikirim</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.shipped}</p>
              </div>
              <div className="p-2 bg-purple-50 rounded-lg">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Diterima</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.delivered}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Notification Banner */}
        {stats.shipped > 0 && (
          <div className="mb-6 bg-gradient-to-r from-blue-50 to-cyan-50 border border-blue-100 rounded-xl p-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-4">
                <Bell className="w-6 h-6 text-blue-600" />
                <div>
                  <h3 className="font-semibold text-gray-800">Ada {stats.shipped} pengiriman dalam perjalanan!</h3>
                  <p className="text-gray-600">Barang dari Super Admin sedang dikirim ke cabang Anda.</p>
                </div>
              </div>
              <button className="px-4 py-2 bg-blue-100 text-blue-700 rounded-lg hover:bg-blue-200 text-sm font-medium">
                Lihat Detail
              </button>
            </div>
          </div>
        )}

        {/* Filter Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari ID request, tracking number, atau barang..."
                  className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 outline-none"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <select
                className="px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 focus:border-green-500 bg-white min-w-[150px]"
                value={selectedStatus}
                onChange={(e) => setSelectedStatus(e.target.value)}
              >
                <option value="all">Semua Status</option>
                <option value="pending">Menunggu</option>
                <option value="processing">Diproses</option>
                <option value="shipped">Dikirim</option>
                <option value="delivered">Diterima</option>
              </select>
              
              <button className="px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                Filter Tanggal
              </button>
              
              <button className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Incoming Items List */}
        <div className="space-y-6">
          {filteredItems.map((item) => {
            const statusInfo = getStatusInfo(item.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <div key={item.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center justify-between mb-4">
                        <div className="flex items-center gap-4">
                          <div className={`px-4 py-2 rounded-lg border flex items-center gap-2 ${statusInfo.color}`}>
                            <StatusIcon className="w-4 h-4" />
                            <span className="font-medium">{statusInfo.label}</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            Request ID: <span className="font-mono font-bold text-gray-800">{item.requestId}</span>
                          </div>
                          <div className="text-sm text-gray-600">
                            Priority: <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                              item.priority === "high" ? "bg-red-100 text-red-700" :
                              item.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                              "bg-green-100 text-green-700"
                            }`}>
                              {item.priority}
                            </span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">ID Pengiriman</p>
                          <p className="font-mono font-bold text-gray-800">{item.id}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        {/* From Super Admin */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white rounded-lg">
                              <Building className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">Dari Super Admin</h4>
                              <p className="text-sm text-gray-600">{item.fromSuperAdmin}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Tanggal Request:</span>
                              <span className="font-medium text-gray-800">{item.requestDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Estimasi Tiba:</span>
                              <span className="font-medium text-gray-800">{item.estimatedArrival}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Shipping Info */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white rounded-lg">
                              <Truck className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">Info Pengiriman</h4>
                              <p className="text-sm text-gray-600">
                                {item.shippingMethod || "Belum ditentukan"}
                              </p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            {item.trackingNumber && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Tracking No:</span>
                                <span className="font-mono text-sm text-gray-800">{item.trackingNumber}</span>
                              </div>
                            )}
                            {item.driver && (
                              <div className="flex justify-between">
                                <span className="text-sm text-gray-600">Driver:</span>
                                <span className="font-medium text-gray-800">{item.driver.name}</span>
                              </div>
                            )}
                          </div>
                        </div>
                        
                        {/* Status Timeline */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white rounded-lg">
                              <Calendar className="w-5 h-5 text-purple-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">Status Timeline</h4>
                              <p className="text-sm text-gray-600">Perkiraan tiba: {item.estimatedArrival}</p>
                            </div>
                          </div>
                          {item.actualArrival && (
                            <div className="p-3 bg-green-50 border border-green-100 rounded">
                              <p className="text-sm text-green-700">
                                <CheckCircle className="w-4 h-4 inline mr-2" />
                                Diterima: {item.actualArrival}
                              </p>
                            </div>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-6">
                  <div className="flex items-center justify-between mb-4">
                    <h4 className="font-semibold text-gray-800 flex items-center gap-2">
                      <Package className="w-5 h-5 text-green-600" />
                      Barang yang Dikirim ({item.totalItems} items)
                    </h4>
                    <div className="text-sm text-gray-600">
                      Shipping: <span className="font-medium text-gray-800">{item.shippingMethod || "-"}</span>
                    </div>
                  </div>
                  
                  <div className="overflow-x-auto">
                    <table className="min-w-full">
                      <thead>
                        <tr className="border-b border-gray-200">
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">No</th>
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">Nama Barang</th>
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">Jumlah</th>
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">Satuan</th>
                          <th className="pb-3 text-left text-sm font-semibold text-gray-700">Status</th>
                        </tr>
                      </thead>
                      <tbody>
                        {item.items.map((product, index) => (
                          <tr key={index} className="border-b border-gray-100 last:border-b-0">
                            <td className="py-3 text-gray-600">{index + 1}</td>
                            <td className="py-3 font-medium text-gray-800">{product.name}</td>
                            <td className="py-3">
                              <span className="px-3 py-1 bg-blue-50 text-blue-700 rounded-full font-semibold">
                                {product.quantity}
                              </span>
                            </td>
                            <td className="py-3 text-gray-600">{product.unit}</td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                  item.status === "delivered" ? "bg-green-500" :
                                  item.status === "shipped" ? "bg-purple-500" :
                                  item.status === "processing" ? "bg-blue-500" :
                                  "bg-yellow-500"
                                }`}></div>
                                <span className="text-sm text-gray-700">
                                  {item.status === "delivered" ? "Telah Diterima" :
                                   item.status === "shipped" ? "Dalam Perjalanan" :
                                   item.status === "processing" ? "Diproses" :
                                   "Menunggu"}
                                </span>
                              </div>
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  
                  {/* Notes */}
                  {item.notes && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-800 mb-1">Catatan:</p>
                          <p className="text-gray-700">{item.notes}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Driver Info */}
                  {item.driver && (
                    <div className="mt-4 p-4 bg-gray-50 border border-gray-100 rounded-lg">
                      <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                          <User className="w-5 h-5 text-gray-600" />
                          <div>
                            <p className="font-medium text-gray-800">Driver: {item.driver.name}</p>
                            <p className="text-sm text-gray-600">Telepon: {item.driver.phone}</p>
                          </div>
                        </div>
                        <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                          <Phone className="w-4 h-4" />
                          Hubungi Driver
                        </button>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    {item.trackingNumber ? (
                      <>Tracking: <span className="font-mono font-medium text-gray-800">{item.trackingNumber}</span></>
                    ) : (
                      "Belum ada tracking number"
                    )}
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Detail
                    </button>
                    
                    {item.status === "shipped" && (
                      <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Konfirmasi Diterima
                      </button>
                    )}
                    
                    {item.status === "delivered" && (
                      <button className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 flex items-center gap-2">
                        <CheckSquare className="w-4 h-4" />
                        Masuk ke Inventory
                      </button>
                    )}
                    
                    {item.status === "pending" && (
                      <button className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center gap-2">
                        <XCircle className="w-4 h-4" />
                        Batalkan Request
                      </button>
                    )}
                    
                    <button className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 flex items-center gap-2">
                      <Mail className="w-4 h-4" />
                      Hubungi Super Admin
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredItems.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada barang masuk ditemukan</h3>
            <p className="text-gray-500">Coba ubah filter pencarian Anda atau buat request baru ke Super Admin</p>
            <button className="mt-4 px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2 mx-auto">
              <Package className="w-5 h-5" />
              Request Stok ke Super Admin
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default IncomingPage;