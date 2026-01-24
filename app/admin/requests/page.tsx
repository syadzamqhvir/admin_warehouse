// app/admin/requests/page.tsx
"use client";

import { 
  ShoppingCart, 
  User, 
  Calendar, 
  Search, 
  Filter,
  Plus,
  Eye,
  CheckCircle,
  Clock,
  XCircle,
  Package,
  ChevronRight,
  Download,
  MessageSquare,
  Phone,
  Mail,
  Building,
  AlertCircle
} from "lucide-react";
import { useState } from "react";

const RequestsPage = () => {
  const [activeTab, setActiveTab] = useState("all");
  const [searchTerm, setSearchTerm] = useState("");
  const [selectedStatus, setSelectedStatus] = useState("all");

  // Data dummy request customer
  const requests = [
    {
      id: 1,
      customer: {
        name: "PT. Maju Jaya Abadi",
        contact: "Budi Santoso",
        email: "budi@majujaya.com",
        phone: "081234567890",
        address: "Jl. Sudirman No. 123, Jakarta"
      },
      items: [
        { name: "Laptop Dell XPS 13", quantity: 5, unit: "unit" },
        { name: "Monitor 24 inch", quantity: 5, unit: "unit" },
        { name: "Keyboard Wireless", quantity: 5, unit: "pcs" }
      ],
      requestDate: "15 Jan 2024",
      deliveryDate: "18 Jan 2024",
      status: "pending",
      priority: "high",
      notes: "Untuk karyawan baru divisi IT",
      totalItems: 3,
      branch: "Jakarta Pusat"
    },
    {
      id: 2,
      customer: {
        name: "CV. Sentosa Sejahtera",
        contact: "Sari Dewi",
        email: "sari@sentosa.com",
        phone: "081298765432",
        address: "Jl. Thamrin No. 45, Jakarta"
      },
      items: [
        { name: "Printer Epson L3150", quantity: 2, unit: "unit" },
        { name: "Kertas A4", quantity: 10, unit: "rim" }
      ],
      requestDate: "14 Jan 2024",
      deliveryDate: "16 Jan 2024",
      status: "processing",
      priority: "medium",
      notes: "Pengganti printer rusak",
      totalItems: 2,
      branch: "Jakarta Selatan"
    },
    {
      id: 3,
      customer: {
        name: "UD. Makmur Jaya",
        contact: "Ahmad Rizki",
        email: "ahmad@makmur.com",
        phone: "081377788899",
        address: "Jl. Gatot Subroto No. 89, Jakarta"
      },
      items: [
        { name: "Meja Kerja", quantity: 8, unit: "unit" },
        { name: "Kursi Kantor", quantity: 8, unit: "unit" },
        { name: "Filing Cabinet", quantity: 4, unit: "unit" }
      ],
      requestDate: "13 Jan 2024",
      deliveryDate: "20 Jan 2024",
      status: "completed",
      priority: "low",
      notes: "Penambahan ruang kerja",
      totalItems: 3,
      branch: "Jakarta Barat"
    },
    {
      id: 4,
      customer: {
        name: "PT. Sejahtera Bersama",
        contact: "Dian Anggraini",
        email: "dian@sejahtera.com",
        phone: "081355566677",
        address: "Jl. HR Rasuna Said No. 101, Jakarta"
      },
      items: [
        { name: "AC Split 1 PK", quantity: 4, unit: "unit" },
        { name: "Proyektor", quantity: 2, unit: "unit" }
      ],
      requestDate: "12 Jan 2024",
      deliveryDate: "15 Jan 2024",
      status: "rejected",
      priority: "high",
      notes: "Stok tidak tersedia",
      totalItems: 2,
      branch: "Jakarta Pusat"
    },
  ];

  // Stats
  const stats = {
    total: requests.length,
    pending: requests.filter(r => r.status === "pending").length,
    processing: requests.filter(r => r.status === "processing").length,
    completed: requests.filter(r => r.status === "completed").length,
    rejected: requests.filter(r => r.status === "rejected").length,
  };

  // Filter requests
  const filteredRequests = requests.filter(request => {
    const matchesSearch = 
      request.customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      request.branch.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = selectedStatus === "all" || request.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  });

  const getStatusInfo = (status: string) => {
    switch(status) {
      case "pending":
        return { color: "bg-yellow-100 text-yellow-800 border-yellow-200", icon: Clock, label: "Pending" };
      case "processing":
        return { color: "bg-blue-100 text-blue-800 border-blue-200", icon: Package, label: "Processing" };
      case "completed":
        return { color: "bg-green-100 text-green-800 border-green-200", icon: CheckCircle, label: "Completed" };
      case "rejected":
        return { color: "bg-red-100 text-red-800 border-red-200", icon: XCircle, label: "Rejected" };
      default:
        return { color: "bg-gray-100 text-gray-800 border-gray-200", icon: Clock, label: "Pending" };
    }
  };

  const getPriorityBadge = (priority: string) => {
    switch(priority) {
      case "high":
        return "bg-red-100 text-red-700";
      case "medium":
        return "bg-yellow-100 text-yellow-700";
      case "low":
        return "bg-green-100 text-green-700";
      default:
        return "bg-gray-100 text-gray-700";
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
                <ShoppingCart className="w-8 h-8 text-green-600" />
                Request Customer
              </h1>
              <p className="text-gray-600 mt-2">Kelola permintaan barang dari customer</p>
            </div>
           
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
                <ShoppingCart className="w-6 h-6 text-gray-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Pending</p>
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
                <p className="text-gray-500 text-sm">Processing</p>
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
                <p className="text-gray-500 text-sm">Completed</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.completed}</p>
              </div>
              <div className="p-2 bg-green-50 rounded-lg">
                <CheckCircle className="w-6 h-6 text-green-600" />
              </div>
            </div>
          </div>

          <div className="bg-white border border-gray-200 rounded-xl p-4 shadow-sm">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-sm">Rejected</p>
                <p className="text-2xl font-bold text-gray-800 mt-1">{stats.rejected}</p>
              </div>
              <div className="p-2 bg-red-50 rounded-lg">
                <XCircle className="w-6 h-6 text-red-600" />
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
                  placeholder="Cari customer, kontak, atau cabang..."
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
                <option value="pending">Pending</option>
                <option value="processing">Processing</option>
                <option value="completed">Completed</option>
                <option value="rejected">Rejected</option>
              </select>
              
              <button className="px-4 py-3 bg-gray-50 text-gray-700 rounded-lg hover:bg-gray-100 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter Lainnya
              </button>
              
              <button className="px-4 py-3 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Requests List */}
        <div className="space-y-6">
          {filteredRequests.map((request) => {
            const statusInfo = getStatusInfo(request.status);
            const StatusIcon = statusInfo.icon;
            
            return (
              <div key={request.id} className="bg-white border border-gray-200 rounded-xl shadow-sm overflow-hidden hover:shadow-md transition-shadow">
                {/* Request Header */}
                <div className="p-6 border-b border-gray-100">
                  <div className="flex flex-col lg:flex-row justify-between gap-4">
                    <div className="flex-1">
                      <div className="flex items-center gap-4 mb-4">
                        <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-lg flex items-center justify-center">
                          <User className="w-6 h-6 text-green-600" />
                        </div>
                        <div>
                          <h3 className="text-lg font-bold text-gray-800">{request.customer.name}</h3>
                          <div className="flex items-center gap-4 mt-1">
                            <span className="flex items-center gap-1 text-sm text-gray-600">
                              <Building className="w-4 h-4" />
                              {request.branch}
                            </span>
                            <span className={`px-3 py-1 rounded-full text-xs font-medium ${getPriorityBadge(request.priority)}`}>
                              Priority: {request.priority}
                            </span>
                          </div>
                        </div>
                      </div>
                      
                      <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <MessageSquare className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Contact Person</p>
                            <p className="font-medium text-gray-800">{request.customer.contact}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <Phone className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Telepon</p>
                            <p className="font-medium text-gray-800">{request.customer.phone}</p>
                          </div>
                        </div>
                        
                        <div className="flex items-center gap-3">
                          <div className="p-2 bg-gray-50 rounded-lg">
                            <Mail className="w-4 h-4 text-gray-600" />
                          </div>
                          <div>
                            <p className="text-sm text-gray-500">Email</p>
                            <p className="font-medium text-gray-800">{request.customer.email}</p>
                          </div>
                        </div>
                      </div>
                    </div>
                    
                    <div className="flex flex-col items-end gap-3">
                      <div className={`px-4 py-2 rounded-lg border flex items-center gap-2 ${statusInfo.color}`}>
                        <StatusIcon className="w-4 h-4" />
                        <span className="font-medium">{statusInfo.label}</span>
                      </div>
                      
                      <div className="text-right">
                        <p className="text-sm text-gray-500">Request Date</p>
                        <p className="font-medium text-gray-800 flex items-center gap-2">
                          <Calendar className="w-4 h-4" />
                          {request.requestDate}
                        </p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Items List */}
                <div className="p-6">
                  <h4 className="font-semibold text-gray-800 mb-4 flex items-center gap-2">
                    <Package className="w-5 h-5 text-green-600" />
                    Items Requested ({request.totalItems} items)
                  </h4>
                  
                  <div className="bg-gray-50 rounded-lg p-4">
                    <div className="overflow-x-auto">
                      <table className="min-w-full">
                        <thead>
                          <tr className="border-b border-gray-200">
                            <th className="pb-3 text-left text-sm font-semibold text-gray-700">No</th>
                            <th className="pb-3 text-left text-sm font-semibold text-gray-700">Nama Barang</th>
                            <th className="pb-3 text-left text-sm font-semibold text-gray-700">Jumlah</th>
                            <th className="pb-3 text-left text-sm font-semibold text-gray-700">Satuan</th>
                          </tr>
                        </thead>
                        <tbody>
                          {request.items.map((item, index) => (
                            <tr key={index} className="border-b border-gray-100 last:border-b-0">
                              <td className="py-3 text-gray-600">{index + 1}</td>
                              <td className="py-3 font-medium text-gray-800">{item.name}</td>
                              <td className="py-3">
                                <span className="px-3 py-1 bg-green-50 text-green-700 rounded-full font-semibold">
                                  {item.quantity}
                                </span>
                              </td>
                              <td className="py-3 text-gray-600">{item.unit}</td>
                            </tr>
                          ))}
                        </tbody>
                      </table>
                    </div>
                  </div>
                  
                  {/* Notes */}
                  {request.notes && (
                    <div className="mt-4 p-4 bg-blue-50 border border-blue-100 rounded-lg">
                      <div className="flex items-start gap-3">
                        <AlertCircle className="w-5 h-5 text-blue-600 mt-0.5" />
                        <div>
                          <p className="font-medium text-gray-800 mb-1">Catatan:</p>
                          <p className="text-gray-700">{request.notes}</p>
                        </div>
                      </div>
                    </div>
                  )}
                </div>

                {/* Action Buttons */}
                <div className="px-6 py-4 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                  <div className="text-sm text-gray-500">
                    Delivery Date: <span className="font-medium text-gray-800">{request.deliveryDate}</span>
                  </div>
                  
                  <div className="flex gap-3">
                    <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center gap-2">
                      <Eye className="w-4 h-4" />
                      Detail
                    </button>
                    
                    {request.status === "pending" && (
                      <>
                        <button className="px-4 py-2 bg-green-50 text-green-700 border border-green-200 rounded-lg hover:bg-green-100 flex items-center gap-2">
                          <CheckCircle className="w-4 h-4" />
                          Approve
                        </button>
                        <button className="px-4 py-2 bg-red-50 text-red-700 border border-red-200 rounded-lg hover:bg-red-100 flex items-center gap-2">
                          <XCircle className="w-4 h-4" />
                          Reject
                        </button>
                      </>
                    )}
                    
                    {request.status === "processing" && (
                      <button className="px-4 py-2 bg-gradient-to-r from-green-500 to-emerald-600 text-white rounded-lg hover:from-green-600 hover:to-emerald-700 flex items-center gap-2">
                        <Package className="w-4 h-4" />
                        Proses Pengiriman
                      </button>
                    )}
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredRequests.length === 0 && (
          <div className="text-center py-12">
            <div className="w-16 h-16 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <ShoppingCart className="w-8 h-8 text-gray-400" />
            </div>
            <h3 className="text-xl font-semibold text-gray-600 mb-2">Tidak ada request ditemukan</h3>
            <p className="text-gray-500">Coba ubah filter pencarian Anda</p>
          </div>
        )}
      </div>
    </div>
  );
};

export default RequestsPage;