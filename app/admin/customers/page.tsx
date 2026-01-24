// app/admin/customers/page.tsx
"use client";

import { 
  Users, 
  UserPlus, 
  Search, 
  Filter, 
  Mail, 
  Phone, 
  Building, 
  MapPin,
  Calendar,
  ShoppingCart,
  CheckCircle,
  Star,
  MoreVertical,
  Download,
  Eye,
  Edit,
  MessageSquare,
  CreditCard,
  BarChart3,
  Tag,
  ChevronRight,
  PlusCircle,
  Activity,
  Award
} from "lucide-react";
import { useState } from "react";

const CustomersPage = () => {
  const [searchTerm, setSearchTerm] = useState("");
  const [activeTab, setActiveTab] = useState("all");
  const [sortBy, setSortBy] = useState("recent");
  
  // Data dummy customers dengan lebih banyak detail
  const customers = [
    {
      id: 1,
      name: "PT. Maju Jaya Abadi",
      contact: "Budi Santoso",
      email: "budi@majujaya.com",
      phone: "081234567890",
      address: "Jl. Sudirman No. 123, Jakarta Pusat",
      city: "Jakarta",
      joinDate: "15 Jan 2022",
      status: "premium",
      totalOrders: 45,
      totalSpent: "Rp 245.500.000",
      lastOrder: "15 Jan 2024",
      satisfaction: 4.8,
      category: "Corporate",
      notes: "Pembayaran selalu tepat waktu"
    },
    {
      id: 2,
      name: "CV. Sentosa Sejahtera",
      contact: "Sari Dewi",
      email: "sari@sentosa.com",
      phone: "081298765432",
      address: "Jl. Thamrin No. 45, Jakarta Selatan",
      city: "Jakarta",
      joinDate: "20 Mar 2023",
      status: "active",
      totalOrders: 32,
      totalSpent: "Rp 128.750.000",
      lastOrder: "14 Jan 2024",
      satisfaction: 4.5,
      category: "SME",
      notes: "Sering request barang khusus"
    },
    {
      id: 3,
      name: "UD. Makmur Jaya",
      contact: "Ahmad Rizki",
      email: "ahmad@makmur.com",
      phone: "081377788899",
      address: "Jl. Gatot Subroto No. 89, Jakarta Barat",
      city: "Jakarta",
      joinDate: "5 Apr 2023",
      status: "active",
      totalOrders: 28,
      totalSpent: "Rp 89.200.000",
      lastOrder: "13 Jan 2024",
      satisfaction: 4.2,
      category: "Retail",
      notes: ""
    },
    {
      id: 4,
      name: "PT. Sejahtera Bersama",
      contact: "Dian Anggraini",
      email: "dian@sejahtera.com",
      phone: "081355566677",
      address: "Jl. HR Rasuna Said No. 101, Jakarta Selatan",
      city: "Jakarta",
      joinDate: "10 Nov 2022",
      status: "premium",
      totalOrders: 56,
      totalSpent: "Rp 312.800.000",
      lastOrder: "12 Jan 2024",
      satisfaction: 4.9,
      category: "Corporate",
      notes: "Customer VIP - Priority service"
    },
    {
      id: 5,
      name: "Toko Elektronik Mandiri",
      contact: "Fajar Setiawan",
      email: "fajar@mandiri.com",
      phone: "081344445555",
      address: "Jl. Pasar Baru No. 78, Jakarta Pusat",
      city: "Jakarta",
      joinDate: "25 Jul 2023",
      status: "active",
      totalOrders: 18,
      totalSpent: "Rp 67.300.000",
      lastOrder: "10 Jan 2024",
      satisfaction: 4.0,
      category: "Retail",
      notes: "Biasa order elektronik"
    },
    {
      id: 6,
      name: "CV. Anugrah Teknik",
      contact: "Rina Wati",
      email: "rina@anugrah.com",
      phone: "081333322211",
      address: "Jl. Industri No. 12, Tangerang",
      city: "Tangerang",
      joinDate: "30 Sep 2023",
      status: "new",
      totalOrders: 5,
      totalSpent: "Rp 23.500.000",
      lastOrder: "8 Jan 2024",
      satisfaction: 4.6,
      category: "Industrial",
      notes: "Customer baru, potensi besar"
    },
    {
      id: 7,
      name: "PT. Bangun Nusantara",
      contact: "Hendra Kusuma",
      email: "hendra@bangun.com",
      phone: "081366667777",
      address: "Jl. M.H. Thamrin No. 1, Jakarta Pusat",
      city: "Jakarta",
      joinDate: "12 May 2022",
      status: "premium",
      totalOrders: 72,
      totalSpent: "Rp 498.100.000",
      lastOrder: "5 Jan 2024",
      satisfaction: 4.9,
      category: "Corporate",
      notes: "Customer terbesar cabang"
    },
    {
      id: 8,
      name: "Toko Sinar Baru",
      contact: "Lisa Wijaya",
      email: "lisa@sinarbaru.com",
      phone: "081388889999",
      address: "Jl. Mangga Dua No. 45, Jakarta Utara",
      city: "Jakarta",
      joinDate: "18 Dec 2023",
      status: "new",
      totalOrders: 3,
      totalSpent: "Rp 12.800.000",
      lastOrder: "3 Jan 2024",
      satisfaction: 4.7,
      category: "Retail",
      notes: ""
    }
  ];

  // Stats
  const stats = {
    total: customers.length,
    active: customers.filter(c => c.status === "active" || c.status === "premium").length,
    premium: customers.filter(c => c.status === "premium").length,
    new: customers.filter(c => c.status === "new").length,
    totalRevenue: "Rp 1,377,950,000",
    avgSatisfaction: 4.6
  };

  // Filter customers
  const filteredCustomers = customers.filter(customer => {
    const matchesSearch = 
      customer.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.contact.toLowerCase().includes(searchTerm.toLowerCase()) ||
      customer.email.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesTab = activeTab === "all" || customer.status === activeTab;
    
    return matchesSearch && matchesTab;
  });

  // Get status badge
  const getStatusBadge = (status: string) => {
    switch(status) {
      case "premium":
        return {
          bg: "bg-gradient-to-r from-yellow-50 to-amber-50",
          text: "text-yellow-700",
          border: "border-yellow-200",
          icon: <Award className="w-4 h-4" />
        };
      case "active":
        return {
          bg: "bg-gradient-to-r from-green-50 to-emerald-50",
          text: "text-green-700",
          border: "border-green-200",
          icon: <CheckCircle className="w-4 h-4" />
        };
      case "new":
        return {
          bg: "bg-gradient-to-r from-blue-50 to-cyan-50",
          text: "text-blue-700",
          border: "border-blue-200",
          icon: <Star className="w-4 h-4" />
        };
      default:
        return {
          bg: "bg-gray-50",
          text: "text-gray-700",
          border: "border-gray-200",
          icon: <Users className="w-4 h-4" />
        };
    }
  };

  // Get category badge
  const getCategoryBadge = (category: string) => {
    switch(category) {
      case "Corporate":
        return "bg-purple-100 text-purple-700";
      case "SME":
        return "bg-blue-100 text-blue-700";
      case "Retail":
        return "bg-green-100 text-green-700";
      case "Industrial":
        return "bg-orange-100 text-orange-700";
      default:
        return "bg-gray-100 text-gray-700";
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-white p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header dengan gradient */}
       

        {/* Stats Cards dengan desain modern */}
        <div className="grid grid-cols-2 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Customer</p>
                <p className="text-3xl font-bold text-gray-800 mt-2">{stats.total}</p>
                <div className="flex items-center gap-2 mt-3">
                  <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                  <span className="text-sm text-gray-600">Active: {stats.active}</span>
                </div>
              </div>
              <div className="p-4 bg-gradient-to-br from-emerald-100 to-green-100 rounded-xl">
                <Users className="w-8 h-8 text-emerald-600" />
              </div>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-gradient-to-br from-yellow-100 to-amber-100 rounded-lg mb-3">
                <Award className="w-6 h-6 text-yellow-600" />
              </div>
              <p className="text-gray-500 text-sm">Premium</p>
              <p className="text-2xl font-bold text-gray-800">{stats.premium}</p>
            </div>
          </div>

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100">
            <div className="flex flex-col items-center text-center">
              <div className="p-3 bg-gradient-to-br from-blue-100 to-cyan-100 rounded-lg mb-3">
                <Star className="w-6 h-6 text-blue-600" />
              </div>
              <p className="text-gray-500 text-sm">New</p>
              <p className="text-2xl font-bold text-gray-800">{stats.new}</p>
            </div>
          </div>

          

          <div className="bg-white rounded-2xl p-6 shadow-sm border border-gray-100 col-span-2">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-gray-500 text-sm font-medium">Total Revenue</p>
                <p className="text-2xl font-bold text-gray-800 mt-2">{stats.totalRevenue}</p>
                <p className="text-sm text-green-600 mt-1 flex items-center gap-1">
                  <Activity className="w-4 h-4" />
                  +18% dari bulan lalu
                </p>
              </div>
              <div className="p-4 bg-gradient-to-br from-purple-100 to-violet-100 rounded-xl">
                <CreditCard className="w-8 h-8 text-purple-600" />
              </div>
            </div>
          </div>
        </div>

        {/* Filter Section dengan glass effect */}
        <div className="bg-white/80 backdrop-blur-sm rounded-2xl p-6 mb-6 shadow-sm border border-gray-100">
          <div className="flex flex-col lg:flex-row gap-4 justify-between">
            <div className="flex-1">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari customer, kontak, email, atau kota..."
                  className="w-full pl-10 pr-4 py-3 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500 focus:border-emerald-500 outline-none transition-all"
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                />
              </div>
            </div>
            
            <div className="flex gap-3">
              <div className="flex bg-gray-100 rounded-xl p-1">
                {["all", "premium", "active", "new"].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`px-4 py-2 rounded-lg text-sm font-medium transition-all ${
                      activeTab === tab 
                        ? 'bg-white text-emerald-700 shadow-sm' 
                        : 'text-gray-600 hover:text-gray-800'
                    }`}
                  >
                    {tab === "all" ? "Semua" : 
                     tab === "premium" ? "Premium" :
                     tab === "active" ? "Aktif" : "Baru"}
                  </button>
                ))}
              </div>
              
              <select
                className="px-4 py-2 bg-white border border-gray-300 rounded-xl focus:ring-2 focus:ring-emerald-500"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option value="recent">Terbaru</option>
                <option value="orders">Total Order</option>
                <option value="revenue">Total Revenue</option>
                <option value="name">Nama A-Z</option>
              </select>
              
              <button className="px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 flex items-center gap-2">
                <Download className="w-4 h-4" />
                Export
              </button>
            </div>
          </div>
        </div>

        {/* Customer Grid dengan card design modern */}
        <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
          {filteredCustomers.map((customer) => {
            const statusBadge = getStatusBadge(customer.status);
            
            return (
              <div key={customer.id} className="group">
                <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden hover:shadow-xl transition-all duration-300 transform hover:-translate-y-1">
                  {/* Customer Header */}
                  <div className="relative">
                    <div className="h-32 bg-gradient-to-r from-emerald-500 to-green-600"></div>
                    <div className="absolute -bottom-6 left-6">
                      <div className="w-16 h-16 bg-gradient-to-br from-emerald-500 to-green-600 rounded-xl flex items-center justify-center text-white font-bold text-xl shadow-lg">
                        {customer.name.charAt(0)}
                      </div>
                    </div>
                    <div className="absolute top-4 right-4">
                      <div className={`px-3 py-1.5 rounded-full flex items-center gap-1.5 ${statusBadge.bg} ${statusBadge.text} ${statusBadge.border} border`}>
                        {statusBadge.icon}
                        <span className="text-xs font-semibold">
                          {customer.status === "premium" ? "Premium" : 
                           customer.status === "active" ? "Aktif" : "Baru"}
                        </span>
                      </div>
                    </div>
                  </div>

                  {/* Customer Info */}
                  <div className="pt-10 px-6 pb-6">
                    <div className="mb-6">
                      <h3 className="text-xl font-bold text-gray-800 mb-1">{customer.name}</h3>
                      <div className="flex items-center gap-2">
                        <UserPlus className="w-4 h-4 text-gray-400" />
                        <span className="text-sm text-gray-500">Bergabung {customer.joinDate}</span>
                      </div>
                    </div>

                    {/* Contact Info */}
                    <div className="space-y-3 mb-6">
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg">
                          <Mail className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500">Email</p>
                          <p className="font-medium text-gray-800 truncate">{customer.email}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-center gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg">
                          <Phone className="w-4 h-4 text-gray-600" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500">Telepon</p>
                          <p className="font-medium text-gray-800">{customer.phone}</p>
                        </div>
                      </div>
                      
                      <div className="flex items-start gap-3">
                        <div className="p-2 bg-gray-50 rounded-lg">
                          <MapPin className="w-4 h-4 text-gray-600 mt-0.5" />
                        </div>
                        <div className="flex-1">
                          <p className="text-sm text-gray-500">Lokasi</p>
                          <p className="font-medium text-gray-800">{customer.city}</p>
                          <p className="text-sm text-gray-600 truncate">{customer.address}</p>
                        </div>
                      </div>
                    </div>

                    {/* Stats & Category */}
                    <div className="grid grid-cols-3 gap-3 mb-6">
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-2xl font-bold text-gray-800">{customer.totalOrders}</p>
                        <p className="text-xs text-gray-500">Orders</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-lg font-bold text-gray-800">{customer.totalSpent}</p>
                        <p className="text-xs text-gray-500">Spent</p>
                      </div>
                      <div className="text-center p-3 bg-gray-50 rounded-lg">
                        <p className="text-2xl font-bold text-gray-800">{customer.satisfaction}</p>
                        <p className="text-xs text-gray-500">Rating</p>
                      </div>
                    </div>

                    <div className="flex items-center justify-between mb-4">
                      <span className={`px-3 py-1 rounded-full text-xs font-medium ${getCategoryBadge(customer.category)}`}>
                        {customer.category}
                      </span>
                      <div className="flex items-center text-yellow-500">
                        {[...Array(5)].map((_, i) => (
                          <Star 
                            key={i} 
                            className={`w-4 h-4 ${i < Math.floor(customer.satisfaction) ? 'fill-current' : ''}`}
                          />
                        ))}
                      </div>
                    </div>

                  

                    {/* Action Buttons */}
                    <div className="flex gap-2 pt-4 border-t border-gray-100">
                      <button className="flex-1 px-4 py-2 bg-white border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 flex items-center justify-center gap-2">
                        <Eye className="w-4 h-4" />
                        Detail
                      </button>
                     
                      <button className="px-3 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200">
                        <MoreVertical className="w-4 h-4" />
                      </button>
                    </div>
                  </div>

                  {/* Last Order Footer */}
                  <div className="px-6 py-3 bg-gray-50 border-t border-gray-100 flex justify-between items-center">
                    <div className="flex items-center gap-2">
                      <Calendar className="w-4 h-4 text-gray-400" />
                      <span className="text-sm text-gray-600">Last order: {customer.lastOrder}</span>
                    </div>
                    <button className="text-emerald-600 hover:text-emerald-700 text-sm font-medium flex items-center gap-1">
                      Order History
                      <ChevronRight className="w-4 h-4" />
                    </button>
                  </div>
                </div>
              </div>
            );
          })}
        </div>

        {/* Empty State */}
        {filteredCustomers.length === 0 && (
          <div className="text-center py-16">
            <div className="w-24 h-24 bg-gradient-to-br from-emerald-100 to-green-100 rounded-2xl flex items-center justify-center mx-auto mb-6">
              <Users className="w-12 h-12 text-emerald-600" />
            </div>
            <h3 className="text-2xl font-bold text-gray-700 mb-3">Tidak ada customer ditemukan</h3>
            <p className="text-gray-500 mb-8">Coba ubah filter pencarian atau tambah customer baru</p>
            <button className="px-8 py-3 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-xl hover:from-emerald-600 hover:to-green-700 flex items-center gap-2 mx-auto shadow-lg hover:shadow-xl">
              <PlusCircle className="w-5 h-5" />
              Tambah Customer Pertama
            </button>
          </div>
        )}

        {/* Pagination */}
        {filteredCustomers.length > 0 && (
          <div className="mt-8 flex justify-center">
            <div className="flex items-center gap-2 bg-white rounded-xl p-2 shadow-sm">
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                Previous
              </button>
              <button className="w-10 h-10 bg-gradient-to-r from-emerald-500 to-green-600 text-white rounded-lg">
                1
              </button>
              <button className="w-10 h-10 text-gray-600 hover:bg-gray-100 rounded-lg">
                2
              </button>
              <button className="w-10 h-10 text-gray-600 hover:bg-gray-100 rounded-lg">
                3
              </button>
              <span className="px-2 text-gray-400">...</span>
              <button className="px-4 py-2 text-gray-600 hover:bg-gray-100 rounded-lg">
                Next
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default CustomersPage;