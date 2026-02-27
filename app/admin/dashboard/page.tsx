"use client";

import {
  Package,
  AlertCircle,
  Search,
  Filter,
  Eye,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  MoreVertical,
  Layers,
  Box,
  Settings,
  Plus,
  Upload,
  CheckSquare,
  Square,
  Home,
  ShoppingCart,
  Users,
  Mail,
  Wifi,
  Cable,
  Zap,
  Server,
  Radio,
} from "lucide-react";
import { useState } from "react";

const AdminInventoryPage = () => {
  const [activeTab, setActiveTab] = useState("semua");
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  const [viewMode, setViewMode] = useState<"grid" | "table">("table");

  const inventoryItems = [
    // ACCESS POINTS
    { id: 1, code: "AP-001", name: "UNIFI UAP AC MESH", category: "Access Point", categoryIcon: "📶", currentStock: 15, minStock: 10, unit: "unit", status: "in_stock", lastRestock: "10 Feb 2024", requestedToSuperAdmin: false, price: 1899000, location: "Gudang A - Rak 1", sku: "UBNT-UAP-AC-MESH" },
    { id: 2, code: "AP-002", name: "RB CAP AC", category: "Access Point", categoryIcon: "📶", currentStock: 8, minStock: 15, unit: "unit", status: "low_stock", lastRestock: "5 Feb 2024", requestedToSuperAdmin: true, price: 1250000, location: "Gudang A - Rak 1", sku: "MIKRO-CAP-AC" },
    { id: 3, code: "AP-003", name: "RUIJIE RG-RAP-2200F", category: "Access Point", categoryIcon: "📶", currentStock: 12, minStock: 10, unit: "unit", status: "in_stock", lastRestock: "8 Feb 2024", requestedToSuperAdmin: false, price: 2150000, location: "Gudang A - Rak 2", sku: "RUI-RAP-2200F" },
    { id: 4, code: "AP-004", name: "RUIJIE RG-RAP-2200E", category: "Access Point", categoryIcon: "📶", currentStock: 4, minStock: 8, unit: "unit", status: "critical", lastRestock: "15 Jan 2024", requestedToSuperAdmin: false, price: 1950000, location: "Gudang A - Rak 2", sku: "RUI-RAP-2200E" },
    { id: 5, code: "AP-005", name: "TP-LINK MR100", category: "Access Point", categoryIcon: "📶", currentStock: 0, minStock: 5, unit: "unit", status: "out_of_stock", lastRestock: "20 Jan 2024", requestedToSuperAdmin: true, price: 850000, location: "Gudang A - Rak 3", sku: "TPL-MR100" },
    { id: 6, code: "AP-006", name: "CISCO ACCESS POINT", category: "Access Point", categoryIcon: "📶", currentStock: 3, minStock: 5, unit: "unit", status: "critical", lastRestock: "12 Jan 2024", requestedToSuperAdmin: false, price: 3500000, location: "Gudang A - Rak 1", sku: "CIS-AP-001" },
    
    // NETWORK CABLES
    { id: 7, code: "CBL-001", name: "BELDEN CAT 5E CABLE", category: "Kabel", categoryIcon: "🔌", currentStock: 45, minStock: 20, unit: "box", status: "in_stock", lastRestock: "12 Feb 2024", requestedToSuperAdmin: false, price: 1250000, location: "Gudang B - Rak 1", sku: "BEL-CAT5E" },
    { id: 8, code: "CBL-002", name: "ZIMMLINK CAT 5E CABLE", category: "Kabel", categoryIcon: "🔌", currentStock: 92, minStock: 30, unit: "box", status: "in_stock", lastRestock: "3 Feb 2024", requestedToSuperAdmin: false, price: 890000, location: "Gudang B - Rak 1", sku: "ZIM-CAT5E" },
    { id: 9, code: "CBL-003", name: "BELDEN CAT 6 CABLE", category: "Kabel", categoryIcon: "🔌", currentStock: 28, minStock: 25, unit: "box", status: "low_stock", lastRestock: "7 Feb 2024", requestedToSuperAdmin: true, price: 1850000, location: "Gudang B - Rak 2", sku: "BEL-CAT6" },
    { id: 10, code: "CBL-004", name: "VASCOLINK CAT 5E CABLE", category: "Kabel", categoryIcon: "🔌", currentStock: 15, minStock: 20, unit: "box", status: "low_stock", lastRestock: "25 Jan 2024", requestedToSuperAdmin: false, price: 750000, location: "Gudang B - Rak 1", sku: "VAS-CAT5E" },
    
    // FIBER OPTIC
    { id: 11, code: "FIB-001", name: "1 CORE FIBER OPTIC DROP CABLE", category: "Fiber Optik", categoryIcon: "⚡", currentStock: 100, minStock: 50, unit: "meter", status: "in_stock", lastRestock: "1 Feb 2024", requestedToSuperAdmin: false, price: 3500, location: "Gudang C - Rak 1", sku: "FIB-1CORE" },
    { id: 12, code: "FIB-002", name: "2 CORE FIBER OPTIC DROP CABLE", category: "Fiber Optik", categoryIcon: "⚡", currentStock: 100, minStock: 50, unit: "meter", status: "in_stock", lastRestock: "1 Feb 2024", requestedToSuperAdmin: false, price: 5500, location: "Gudang C - Rak 1", sku: "FIB-2CORE" },
    { id: 13, code: "FIB-003", name: "6 CORE MINI ADSS", category: "Fiber Optik", categoryIcon: "⚡", currentStock: 56, minStock: 40, unit: "meter", status: "in_stock", lastRestock: "28 Jan 2024", requestedToSuperAdmin: false, price: 12500, location: "Gudang C - Rak 2", sku: "FIB-6CORE" },
    { id: 14, code: "FIB-004", name: "24 CORE ADSS", category: "Fiber Optik", categoryIcon: "⚡", currentStock: 72, minStock: 30, unit: "meter", status: "in_stock", lastRestock: "15 Jan 2024", requestedToSuperAdmin: false, price: 45000, location: "Gudang C - Rak 3", sku: "FIB-24CORE" },
    { id: 15, code: "FIB-005", name: "144 CORE ADSS", category: "Fiber Optik", categoryIcon: "⚡", currentStock: 28, minStock: 20, unit: "meter", status: "in_stock", lastRestock: "20 Jan 2024", requestedToSuperAdmin: true, price: 185000, location: "Gudang C - Rak 4", sku: "FIB-144CORE" },
    
    // ATTENUATORS
    { id: 16, code: "ATT-001", name: "3 DB FIBER OPTIC ATTENUATOR", category: "Attenuator", categoryIcon: "📉", currentStock: 100, minStock: 30, unit: "pcs", status: "in_stock", lastRestock: "5 Feb 2024", requestedToSuperAdmin: false, price: 45000, location: "Gudang D - Rak 1", sku: "ATT-3DB" },
    { id: 17, code: "ATT-002", name: "5 DB FIBER OPTIC ATTENUATOR", category: "Attenuator", categoryIcon: "📉", currentStock: 85, minStock: 30, unit: "pcs", status: "in_stock", lastRestock: "5 Feb 2024", requestedToSuperAdmin: false, price: 55000, location: "Gudang D - Rak 1", sku: "ATT-5DB" },
    { id: 18, code: "ATT-003", name: "10 DB FIBER OPTIC ATTENUATOR", category: "Attenuator", categoryIcon: "📉", currentStock: 42, minStock: 25, unit: "pcs", status: "in_stock", lastRestock: "5 Feb 2024", requestedToSuperAdmin: false, price: 75000, location: "Gudang D - Rak 1", sku: "ATT-10DB" },
    
    // CONNECTORS
    { id: 19, code: "CON-001", name: "SC CONNECTOR", category: "Konektor", categoryIcon: "🔌", currentStock: 500, minStock: 100, unit: "pcs", status: "in_stock", lastRestock: "8 Feb 2024", requestedToSuperAdmin: false, price: 5000, location: "Gudang E - Rak 1", sku: "CON-SC" },
    { id: 20, code: "CON-002", name: "LC CONNECTOR", category: "Konektor", categoryIcon: "🔌", currentStock: 450, minStock: 100, unit: "pcs", status: "in_stock", lastRestock: "8 Feb 2024", requestedToSuperAdmin: false, price: 5500, location: "Gudang E - Rak 1", sku: "CON-LC" },
    { id: 21, code: "CON-003", name: "RJ45 CONNECTOR VASCOLINK", category: "Konektor", categoryIcon: "🔌", currentStock: 1200, minStock: 500, unit: "pcs", status: "in_stock", lastRestock: "10 Feb 2024", requestedToSuperAdmin: false, price: 1500, location: "Gudang E - Rak 2", sku: "CON-RJ45-VAS" },
    { id: 22, code: "CON-004", name: "RJ45 CONNECTOR BELDEN", category: "Konektor", categoryIcon: "🔌", currentStock: 350, minStock: 300, unit: "pcs", status: "low_stock", lastRestock: "2 Feb 2024", requestedToSuperAdmin: true, price: 2500, location: "Gudang E - Rak 2", sku: "CON-RJ45-BEL" },
    
    // PATCH CORDS
    { id: 23, code: "PCH-001", name: "PATCH CORD LC-LC 1M", category: "Patch Cord", categoryIcon: "🔗", currentStock: 200, minStock: 50, unit: "pcs", status: "in_stock", lastRestock: "7 Feb 2024", requestedToSuperAdmin: false, price: 35000, location: "Gudang F - Rak 1", sku: "PCH-LC-1M" },
    { id: 24, code: "PCH-002", name: "PATCH CORD LC-LC 2M", category: "Patch Cord", categoryIcon: "🔗", currentStock: 150, minStock: 50, unit: "pcs", status: "in_stock", lastRestock: "7 Feb 2024", requestedToSuperAdmin: false, price: 45000, location: "Gudang F - Rak 1", sku: "PCH-LC-2M" },
    { id: 25, code: "PCH-003", name: "PATCH CORD LC-LC 3M", category: "Patch Cord", categoryIcon: "🔗", currentStock: 75, minStock: 40, unit: "pcs", status: "in_stock", lastRestock: "7 Feb 2024", requestedToSuperAdmin: false, price: 55000, location: "Gudang F - Rak 1", sku: "PCH-LC-3M" },
    { id: 26, code: "PCH-004", name: "PATCH CORD LC-LC 5M", category: "Patch Cord", categoryIcon: "🔗", currentStock: 30, minStock: 25, unit: "pcs", status: "low_stock", lastRestock: "7 Feb 2024", requestedToSuperAdmin: true, price: 75000, location: "Gudang F - Rak 2", sku: "PCH-LC-5M" },
    { id: 27, code: "PCH-005", name: "PATCH CORD LC-LC 10M", category: "Patch Cord", categoryIcon: "🔗", currentStock: 12, minStock: 15, unit: "pcs", status: "critical", lastRestock: "20 Jan 2024", requestedToSuperAdmin: false, price: 120000, location: "Gudang F - Rak 2", sku: "PCH-LC-10M" },
  ];

  // Hitung statistik ulang berdasarkan data di atas
  const stats = {
    total: inventoryItems.length,
    inStock: inventoryItems.filter(i => i.status === "in_stock").length,
    lowStock: inventoryItems.filter(i => i.status === "low_stock").length,
    critical: inventoryItems.filter(i => i.status === "critical").length,
    outOfStock: inventoryItems.filter(i => i.status === "out_of_stock").length,
    pending: inventoryItems.filter(i => i.requestedToSuperAdmin).length,
  };

  const categories = [
    { label: "Semua", value: "semua", count: inventoryItems.length },
    { label: "Access Point", value: "access point", count: inventoryItems.filter(i => i.category === "Access Point").length },
    { label: "Kabel", value: "kabel", count: inventoryItems.filter(i => i.category === "Kabel").length },
    { label: "Fiber Optik", value: "fiber optik", count: inventoryItems.filter(i => i.category === "Fiber Optik").length },
    { label: "Konektor", value: "konektor", count: inventoryItems.filter(i => i.category === "Konektor").length },
    { label: "Patch Cord", value: "patch cord", count: inventoryItems.filter(i => i.category === "Patch Cord").length },
  ];

  const handleSelectItem = (id: number) => {
    setSelectedItems((prev) =>
      prev.includes(id) ? prev.filter((i) => i !== id) : [...prev, id]
    );
  };

  const handleSelectAll = () => {
    setSelectedItems(
      selectedItems.length === inventoryItems.length ? [] : inventoryItems.map((i) => i.id)
    );
  };

  const formatCurrency = (amount: number) =>
    new Intl.NumberFormat("id-ID", { style: "currency", currency: "IDR", minimumFractionDigits: 0 }).format(amount);

  const getStatusBadge = (status: string, requested: boolean) => {
    if (requested)
      return <span className="inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium text-purple-600 bg-purple-50"><Clock className="w-3 h-3" />Pending</span>;
    const map: Record<string, { label: string; cls: string; icon: React.ReactNode }> = {
      in_stock:     { label: "Normal",  cls: "text-blue-600 bg-blue-50",    icon: <CheckCircle className="w-3 h-3" /> },
      low_stock:    { label: "Menipis", cls: "text-yellow-600 bg-yellow-50", icon: <AlertTriangle className="w-3 h-3" /> },
      critical:     { label: "Kritis",  cls: "text-orange-500 bg-orange-50", icon: <AlertCircle className="w-3 h-3" /> },
      out_of_stock: { label: "Habis",   cls: "text-red-500 bg-red-50",       icon: <XCircle className="w-3 h-3" /> },
    };
    const s = map[status];
    return <span className={`inline-flex items-center gap-1 px-2 py-0.5 rounded text-xs font-medium ${s.cls}`}>{s.icon}{s.label}</span>;
  };

  // Filter berdasarkan kategori
  const filteredItems = activeTab === "semua" 
    ? inventoryItems 
    : inventoryItems.filter(i => i.category.toLowerCase() === activeTab.toLowerCase());

  return (
    <div className="min-h-screen bg-gray-50">

      {/* Navbar */}
      <header className="bg-white border-b border-gray-200 sticky top-0 z-20">
        <div className="max-w-screen-xl mx-auto px-6 h-14 flex items-center justify-between">
          <div className="flex items-center gap-6">
            <div className="flex items-center gap-2">
              <div className="w-7 h-7 bg-blue-600 rounded-lg flex items-center justify-center">
                <Package className="w-4 h-4 text-white" />
              </div>
              <span className="font-semibold text-gray-900 text-sm">Classic Designs</span>
            </div>
          </div>
          <div className="flex items-center gap-3">
            <button className="relative p-1.5 text-gray-400 hover:text-gray-600">
              <Mail className="w-4 h-4" />
              <span className="absolute top-0.5 right-0.5 w-1.5 h-1.5 bg-red-500 rounded-full" />
            </button>
            <button className="p-1.5 text-gray-400 hover:text-gray-600">
              <Settings className="w-4 h-4" />
            </button>
            <div className="flex items-center gap-2 pl-3 border-l border-gray-100">
              <div className="w-7 h-7 bg-blue-600 rounded-full flex items-center justify-center text-white text-xs font-bold">AI</div>
              <div>
                <p className="text-xs font-medium text-gray-800 leading-none">Admin</p>
                <p className="text-xs text-gray-400">Super Admin</p>
              </div>
            </div>
          </div>
        </div>
      </header>

      <div className="max-w-screen-xl mx-auto px-6 py-6 space-y-5">

        {/* Page title + actions */}
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-lg font-semibold text-gray-900">Inventory Jaringan</h1>
            <p className="text-xs text-gray-400 mt-0.5">Kelola stok perangkat jaringan dan aksesoris</p>
          </div>
        </div>

        {/* 3 Summary Cards */}
        <div className="grid grid-cols-3 gap-4">
          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-400 mb-3">Total Stok Admin</p>
            <p className="text-3xl font-bold text-gray-900">{stats.inStock}</p>
            <p className="text-xs text-gray-400 mt-1">dari {stats.total} produk terdaftar</p>
            <div className="flex items-center gap-3 mt-3 pt-3 border-t border-gray-100 text-xs">
              <span className="text-yellow-500">{stats.lowStock} menipis</span>
              <span className="text-gray-200">·</span>
              <span className="text-red-400">{stats.outOfStock} habis</span>
            </div>
          </div>

          <div className="bg-blue-600 rounded-xl p-5">
            <p className="text-xs text-blue-200 mb-3">Permintaan Restock</p>
            <p className="text-3xl font-bold text-white">{stats.pending}</p>
            <p className="text-xs text-blue-200 mt-1">menunggu approval Super Admin</p>
            <div className="mt-3 pt-3 border-t border-blue-500">
              <button className="text-xs text-blue-100 hover:text-white transition-colors">Lihat semua →</button>
            </div>
          </div>

          <div className="bg-white rounded-xl border border-gray-200 p-5">
            <p className="text-xs text-gray-400 mb-3">Perlu Perhatian</p>
            <p className="text-3xl font-bold text-orange-500">{stats.lowStock + stats.critical + stats.outOfStock}</p>
            <p className="text-xs text-gray-400 mt-1">item di bawah stok minimum</p>
            <div className="mt-3 pt-3 border-t border-gray-100">
              <button className="text-xs text-orange-500 hover:text-orange-600 transition-colors">Tangani sekarang →</button>
            </div>
          </div>
        </div>

        {/* Toolbar */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-1 overflow-x-auto pb-1">
            {categories.map((cat) => (
              <button
                key={cat.value}
                onClick={() => setActiveTab(cat.value)}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-colors whitespace-nowrap ${
                  activeTab === cat.value
                    ? "bg-blue-600 text-white"
                    : "text-gray-500 hover:text-gray-700 hover:bg-gray-100"
                }`}
              >
                {cat.label} <span className={`ml-1 ${activeTab === cat.value ? "text-blue-200" : "text-gray-400"}`}>{cat.count}</span>
              </button>
            ))}
          </div>
          <div className="flex items-center gap-2">
            <div className="relative">
              <Search className="absolute left-2.5 top-1/2 -translate-y-1/2 w-3.5 h-3.5 text-gray-400" />
              <input
                type="text"
                placeholder="Cari produk..."
                className="pl-8 pr-3 py-1.5 border border-gray-200 rounded-lg text-xs w-48 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
            </div>
            <button className="flex items-center gap-1.5 px-3 py-1.5 border border-gray-200 rounded-lg text-xs text-gray-500 hover:bg-gray-50">
              <Filter className="w-3.5 h-3.5" />Filter
            </button>
            <div className="flex border border-gray-200 rounded-lg overflow-hidden">
              <button onClick={() => setViewMode("table")} className={`p-1.5 ${viewMode === "table" ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-50"}`}>
                <Layers className="w-3.5 h-3.5" />
              </button>
              <button onClick={() => setViewMode("grid")} className={`p-1.5 ${viewMode === "grid" ? "bg-blue-600 text-white" : "text-gray-400 hover:bg-gray-50"}`}>
                <Box className="w-3.5 h-3.5" />
              </button>
            </div>
            <button
              disabled={selectedItems.length === 0}
              className={`flex items-center gap-1.5 px-3 py-1.5 rounded-lg text-xs font-medium transition-colors ${
                selectedItems.length > 0
                  ? "bg-blue-600 hover:bg-blue-700 text-white"
                  : "bg-gray-100 text-gray-300 cursor-not-allowed"
              }`}
            >
              <Upload className="w-3.5 h-3.5" />
              Request Approval
              {selectedItems.length > 0 && (
                <span className="bg-white text-blue-600 rounded px-1 text-xs font-bold">{selectedItems.length}</span>
              )}
            </button>
          </div>
        </div>

        {/* Table */}
        <div className="bg-white rounded-xl border border-gray-200 overflow-hidden">
          <table className="w-full">
            <thead>
              <tr className="border-b border-gray-100 bg-gray-50/50">
                <th className="py-3 px-4 w-8">
                  <button onClick={handleSelectAll} className="text-gray-300 hover:text-blue-600">
                    {selectedItems.length === filteredItems.length
                      ? <CheckSquare className="w-4 h-4 text-blue-600" />
                      : <Square className="w-4 h-4" />}
                  </button>
                </th>
                {["Produk", "SKU", "Kategori", "Stok", "Harga", "Status", "Lokasi", "Restock", ""].map((h) => (
                  <th key={h} className="py-3 px-4 text-left text-xs font-medium text-gray-400">{h}</th>
                ))}
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-50">
              {filteredItems.map((item) => (
                <tr key={item.id} className="hover:bg-gray-50/60 transition-colors">
                  <td className="py-3 px-4">
                    <button onClick={() => handleSelectItem(item.id)} className="text-gray-300 hover:text-blue-600">
                      {selectedItems.includes(item.id)
                        ? <CheckSquare className="w-4 h-4 text-blue-600" />
                        : <Square className="w-4 h-4" />}
                    </button>
                  </td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-2.5">
                      <div className="w-8 h-8 bg-gray-100 rounded-lg flex items-center justify-center text-sm shrink-0">
                        {item.categoryIcon}
                      </div>
                      <div>
                        <p className="text-xs font-medium text-gray-800">{item.name}</p>
                        <p className="text-xs text-gray-400">{item.code}</p>
                      </div>
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs font-mono text-gray-400">{item.sku}</td>
                  <td className="py-3 px-4 text-xs text-gray-600">{item.category}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1.5">
                      <span className={`text-xs font-semibold ${
                        item.status === "in_stock" ? "text-gray-800" :
                        item.status === "low_stock" ? "text-yellow-600" :
                        item.status === "critical" ? "text-orange-500" : "text-red-500"
                      }`}>{item.currentStock}</span>
                      <span className="text-xs text-gray-300">/ {item.minStock} {item.unit}</span>
                    </div>
                    <div className="w-16 h-1 bg-gray-100 rounded-full mt-1.5 overflow-hidden">
                      <div
                        className={`h-full rounded-full ${
                          item.currentStock >= item.minStock ? "bg-blue-400" :
                          item.currentStock >= item.minStock * 0.5 ? "bg-yellow-400" :
                          item.currentStock > 0 ? "bg-orange-400" : "bg-red-400"
                        }`}
                        style={{ width: `${Math.min((item.currentStock / item.minStock) * 100, 100)}%` }}
                      />
                    </div>
                  </td>
                  <td className="py-3 px-4 text-xs text-gray-600">{formatCurrency(item.price)}</td>
                  <td className="py-3 px-4">{getStatusBadge(item.status, item.requestedToSuperAdmin)}</td>
                  <td className="py-3 px-4 text-xs text-gray-400">{item.location}</td>
                  <td className="py-3 px-4 text-xs text-gray-400">{item.lastRestock}</td>
                  <td className="py-3 px-4">
                    <div className="flex items-center gap-1">
                      <button className="p-1 text-gray-300 hover:text-blue-500 rounded hover:bg-blue-50 transition-colors">
                        <Eye className="w-3.5 h-3.5" />
                      </button>
                      <button className="p-1 text-gray-300 hover:text-gray-500 rounded hover:bg-gray-100 transition-colors">
                        <MoreVertical className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <div className="border-t border-gray-100 px-4 py-3 flex items-center justify-between">
            <p className="text-xs text-gray-400">1–{filteredItems.length} dari {inventoryItems.length} produk</p>
            <div className="flex items-center gap-1">
              {["Prev", "1", "2", "3", "Next"].map((p) => (
                <button
                  key={p}
                  className={`px-2.5 py-1 rounded-lg text-xs transition-colors ${
                    p === "1"
                      ? "bg-blue-600 text-white"
                      : "text-gray-400 border border-gray-200 hover:bg-gray-50"
                  }`}
                >
                  {p}
                </button>
              ))}
            </div>
          </div>
        </div>

      </div>
    </div>
  );
};

export default AdminInventoryPage;