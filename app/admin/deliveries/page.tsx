// app/admin/deliveries/page.tsx
"use client";

import { 
  Truck, 
  Package, 
  CheckCircle, 
  Clock, 
  AlertCircle,
  Search,
  Filter,
  MapPin,
  Calendar,
  User,
  Phone,
  ChevronRight,
  Download,
  Eye,
  Navigation,
  FileText,
  CheckSquare,
  XCircle
} from "lucide-react";
import { useState } from "react";

const DeliveriesPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Data dummy pengiriman barang
  const deliveries = [
    {
      id: "DEL-001",
      customer: {
        name: "PT. Maju Jaya Abadi",
        contact: "Budi Santoso",
        phone: "081234567890",
        address: "Jl. Sudirman No. 123, Jakarta Pusat"
      },
      items: [
        { name: "Laptop Dell XPS 13", quantity: 5, unit: "unit" },
        { name: "Monitor 24 inch", quantity: 5, unit: "unit" }
      ],
      requestId: "REQ-001",
      requestDate: "15 Jan 2024",
      deliveryDate: "18 Jan 2024",
      status: "pending", // pending, processing, on_delivery, delivered, cancelled
      driver: {
        name: "Ahmad Rizki",
        phone: "081288889999",
        vehicle: "Mitsubishi L300 - B 1234 CD"
      },
      totalItems: 10,
      notes: "Barang fragile, handle with care",
      priority: "high"
    },
    {
      id: "DEL-002",
      customer: {
        name: "CV. Sentosa Sejahtera",
        contact: "Sari Dewi",
        phone: "081298765432",
        address: "Jl. Thamrin No. 45, Jakarta Selatan"
      },
      items: [
        { name: "Printer Epson L3150", quantity: 2, unit: "unit" },
        { name: "Kertas A4", quantity: 10, unit: "rim" },
        { name: "Toner Printer", quantity: 4, unit: "box" }
      ],
      requestId: "REQ-002",
      requestDate: "14 Jan 2024",
      deliveryDate: "16 Jan 2024",
      status: "processing",
      driver: {
        name: "Bambang Wijaya",
        phone: "081277778888",
        vehicle: "Toyota HiAce - B 5678 EF"
      },
      totalItems: 16,
      notes: "Segera antar sebelum jam 12 siang",
      priority: "medium"
    },
    {
      id: "DEL-003",
      customer: {
        name: "UD. Makmur Jaya",
        contact: "Ahmad Rizki",
        phone: "081377788899",
        address: "Jl. Gatot Subroto No. 89, Jakarta Barat"
      },
      items: [
        { name: "Meja Kerja", quantity: 8, unit: "unit" },
        { name: "Kursi Kantor", quantity: 8, unit: "unit" }
      ],
      requestId: "REQ-003",
      requestDate: "13 Jan 2024",
      deliveryDate: "20 Jan 2024",
      status: "on_delivery",
      driver: {
        name: "Siti Nurhaliza",
        phone: "081366667777",
        vehicle: "Isuzu ELF - B 9012 GH"
      },
      totalItems: 16,
      notes: "Panggil sebelum datang",
      priority: "low"
    },
    {
      id: "DEL-004",
      customer: {
        name: "PT. Sejahtera Bersama",
        contact: "Dian Anggraini",
        phone: "081355566677",
        address: "Jl. HR Rasuna Said No. 101, Jakarta Selatan"
      },
      items: [
        { name: "AC Split 1 PK", quantity: 4, unit: "unit" }
      ],
      requestId: "REQ-004",
      requestDate: "12 Jan 2024",
      deliveryDate: "15 Jan 2024",
      status: "delivered",
      driver: {
        name: "Fajar Setiawan",
        phone: "081344445555",
        vehicle: "Mitsubishi L300 - B 3456 IJ"
      },
      totalItems: 4,
      notes: "Telah diterima oleh security",
      priority: "high",
      deliveredAt: "15 Jan 2024, 14:30"
    },
  ];

  // Stats
  const stats = {
    total: deliveries.length,
    pending: deliveries.filter(d => d.status === "pending").length,
    processing: deliveries.filter(d => d.status === "processing").length,
    on_delivery: deliveries.filter(d => d.status === "on_delivery").length,
    delivered: deliveries.filter(d => d.status === "delivered").length,
  };

  // Filter deliveries
  const filteredDeliveries = deliveries.filter(delivery => {
    const matchesSearch = 
      delivery.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      delivery.id.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === "all" || delivery.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: string) => {
    switch(status) {
      case "pending":
        return { 
          color: "bg-yellow-50 text-yellow-800 border-yellow-200", 
          icon: Clock, 
          label: "Menunggu Pengiriman",
          bgColor: "bg-yellow-100",
          textColor: "text-yellow-700"
        };
      case "processing":
        return { 
          color: "bg-blue-50 text-blue-800 border-blue-200", 
          icon: Package, 
          label: "Disiapkan",
          bgColor: "bg-blue-100",
          textColor: "text-blue-700"
        };
      case "on_delivery":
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
          label: "Terkirim",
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

  return (
    <div className="min-h-screen bg-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center justify-between">
            <div>
              <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
                <Truck className="w-8 h-8 text-green-600" />
                Pengiriman Barang ke Customer
              </h1>
              <p className="text-gray-600 mt-2">Kelola dan lacak pengiriman barang ke customer</p>
            </div>
            <button className="px-6 py-3 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2 shadow-sm hover:shadow-md transition-shadow">
              <Truck className="w-5 h-5" />
              Buat Pengiriman Baru
            </button>
          </div>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-5 gap-4 mb-8">
          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Total</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.total}</p>
              </div>
              <div className="p-2 bg-gray-50 rounded-lg">
                <Truck className="w-6 h-6 text-gray-600" />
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
                <p className="text-gray-500 text-sm">Disiapkan</p>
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
                <p className="text-gray-500 text-sm">Dalam Perjalanan</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.on_delivery}</p>
              </div>
              <div className="p-2 bg-purple-50 rounded-lg">
                <Truck className="w-6 h-6 text-purple-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Terkirim</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.delivered}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Section */}
        <div className="bg-white border border-gray-200 rounded-xl p-6 mb-6 shadow-sm">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari customer, ID pengiriman, atau driver..."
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
                <option value="processing">Disiapkan</option>
                <option value="on_delivery">Dalam Perjalanan</option>
                <option value="delivered">Terkirim</option>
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

        {/* Deliveries List */}
        <div className="space-y-6">
          {filteredDeliveries.map((delivery) => {
            const statusInfo = getStatusInfo(delivery.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <div key={delivery.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Delivery Header */}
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
                            ID: <span className="font-mono font-bold text-gray-800">{delivery.id}</span>
                          </div>
                        </div>
                        <div className="text-right">
                          <p className="text-sm text-gray-500">Request ID</p>
                          <p className="font-medium text-gray-800">{delivery.requestId}</p>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        {/* Customer Info */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white rounded-lg">
                              <User className="w-5 h-5 text-green-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">{delivery.customer.name}</h4>
                              <p className="text-sm text-gray-600">{delivery.customer.contact}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex items-center gap-2">
                              <Phone className="w-4 h-4 text-gray-500" />
                              <span className="text-sm text-gray-700">{delivery.customer.phone}</span>
                            </div>
                            <div className="flex items-start gap-2">
                              <MapPin className="w-4 h-4 text-gray-500 mt-0.5" />
                              <span className="text-sm text-gray-700">{delivery.customer.address}</span>
                            </div>
                          </div>
                        </div>
                        
                        {/* Delivery Info */}
                        <div className="p-4 bg-gray-50 rounded-lg">
                          <div className="flex items-center gap-3 mb-3">
                            <div className="p-2 bg-white rounded-lg">
                              <Truck className="w-5 h-5 text-blue-600" />
                            </div>
                            <div>
                              <h4 className="font-bold text-gray-800">Info Pengiriman</h4>
                              <p className="text-sm text-gray-600">Driver: {delivery.driver.name}</p>
                            </div>
                          </div>
                          <div className="space-y-2">
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Tanggal Request:</span>
                              <span className="font-medium text-gray-800">{delivery.requestDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Tanggal Pengiriman:</span>
                              <span className="font-medium text-gray-800">{delivery.deliveryDate}</span>
                            </div>
                            <div className="flex justify-between">
                              <span className="text-sm text-gray-600">Kendaraan:</span>
                              <span className="font-medium text-gray-800">{delivery.driver.vehicle}</span>
                            </div>
                          </div>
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
                      Barang yang Dikirim ({delivery.totalItems} items)
                    </h4>
                    <div className="text-sm text-gray-600">
                      Priority: <span className={`px-2 py-1 rounded-full text-xs font-medium ${
                        delivery.priority === "high" ? "bg-red-100 text-red-700" :
                        delivery.priority === "medium" ? "bg-yellow-100 text-yellow-700" :
                        "bg-green-100 text-green-700"
                      }`}>
                        {delivery.priority}
                      </span>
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
                        {delivery.items.map((item, index) => (
                          <tr key={index} className="border-b border-gray-100 last:border-b-0">
                            <td className="py-3 text-gray-600">{index + 1}</td>
                            <td className="py-3 font-medium text-gray-800">{item.name}</td>
                            <td className="py-3">
                              <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full font-semibold">
                                {item.quantity}
                              </span>
                            </td>
                            <td className="py-3 text-gray-600">{item.unit}</td>
                            <td className="py-3">
                              <div className="flex items-center gap-2">
                                <div className={`w-2 h-2 rounded-full ${
                                  delivery.status === "delivered" ? "bg-green-500" :
                                  delivery.status === "on_delivery" ? "bg-purple-500" :
                                  "bg-yellow-500"
                                }`}></div>
                                <span className="text-sm text-gray-700">
                                  {delivery.status === "delivered" ? "Terkirim" :
                                   delivery.status === "on_delivery" ? "Dalam Perjalanan" :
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
                  {delivery.notes && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-800 mb-1">Catatan Pengiriman:</p>
                          <p className="text-gray-700">{delivery.notes}</p>
                        </div>
                      </div>
                    </div>
                  )}

                  {/* Delivery Time for delivered items */}
                  {delivery.status === "delivered" && delivery.deliveredAt && (
                    <div className="mt-4 p-4 bg-green-50 border border-green-100 rounded-lg">
                      <div className="flex items-center gap-3">
                        <CheckCircle className="w-5 h-5 text-green-600" />
                        <div>
                          <p className="font-medium text-gray-800">Barang Telah Dikirim</p>
                          <p className="text-gray-700">Terkirim pada: {delivery.deliveredAt}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    Driver: <span className="font-medium text-gray-800">{delivery.driver.name}</span> • 
                    Telp: <span className="font-medium text-gray-800">{delivery.driver.phone}</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Detail
                    </button>
                    
                    {delivery.status === "pending" && (
                      <>
                        <button className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 flex items-center gap-2">
                          <CheckSquare className="w-4 h-4" />
                          Proses
                        </button>
                        <button className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center gap-2">
                          <XCircle className="w-4 h-4" />
                          Batalkan
                        </button>
                      </>
                    )}
                    
                    {delivery.status === "processing" && (
                      <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2">
                        <Truck className="w-4 h-4" />
                        Mulai Pengiriman
                      </button>
                    )}
                    
                    {delivery.status === "on_delivery" && (
                      <button className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 flex items-center gap-2">
                        <CheckCircle className="w-4 h-4" />
                        Tandai Terkirim
                      </button>
                    )}
                    
                    <button className="px-4 py-2 bg-blue-50 text-blue-700 border border-blue-200 rounded-lg hover:bg-blue-100 flex items-center gap-2">
                      <Navigation className="w-4 h-4" />
                      Lacak
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredDeliveries.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Truck className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada pengiriman ditemukan</h3>
            <p className="text-gray-500">Coba ubah filter pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default DeliveriesPage;