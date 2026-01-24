// app/dashboard/admin/inventory/page.jsx - Inventory Management (Admin View Only)
"use client";

import { 
  Package, 
  AlertCircle, 
  TrendingUp, 
  Search,
  Filter,
  Eye,
  Download,
  Clock,
  CheckCircle,
  XCircle,
  AlertTriangle,
  BarChart3,
  RefreshCw
} from 'lucide-react';
import { useState } from 'react';

const AdminInventoryPage = () => {
  const [activeTab, setActiveTab] = useState('all');
  const [selectedItems, setSelectedItems] = useState<number[]>([]);
  
  const inventoryItems = [
    {
      id: 1,
      code: 'PRD-001',
      name: 'Laptop Dell XPS 13',
      category: 'Elektronik',
      currentStock: 15,
      minStock: 10,
      unit: 'unit',
      status: 'in_stock',
      lastRestock: '10 Jan 2024',
      requestedToSuperAdmin: false
    },
    {
      id: 2,
      code: 'PRD-002',
      name: 'Printer Epson L3150',
      category: 'Office',
      currentStock: 8,
      minStock: 15,
      unit: 'unit',
      status: 'low_stock',
      lastRestock: '5 Jan 2024',
      requestedToSuperAdmin: true
    },
    {
      id: 3,
      code: 'PRD-003',
      name: 'Meja Kerja Executive',
      category: 'Furniture',
      currentStock: 12,
      minStock: 5,
      unit: 'unit',
      status: 'in_stock',
      lastRestock: '8 Jan 2024',
      requestedToSuperAdmin: false
    },
    {
      id: 4,
      code: 'PRD-004',
      name: 'Kursi Kantor Ergonomic',
      category: 'Furniture',
      currentStock: 4,
      minStock: 8,
      unit: 'unit',
      status: 'critical',
      lastRestock: '15 Des 2023',
      requestedToSuperAdmin: false
    },
    {
      id: 5,
      code: 'PRD-005',
      name: 'AC Split 1 PK',
      category: 'Elektronik',
      currentStock: 0,
      minStock: 5,
      unit: 'unit',
      status: 'out_of_stock',
      lastRestock: '20 Des 2023',
      requestedToSuperAdmin: true
    },
  ];

  const categories = ['Semua', 'Elektronik', 'Office', 'Furniture', 'Lainnya'];

  const stats = {
    totalItems: 45,
    inStock: 33,
    lowStock: 8,
    critical: 3,
    outOfStock: 1,
    pendingRequest: 5
  };

  const handleRequestToSuperAdmin = () => {
    if (selectedItems.length === 0) return;
    alert(`Request ke Super Admin untuk ${selectedItems.length} barang`);
    // Logic untuk request ke Super Admin
  };

  const handleSelectItem = (id: number) => {
    setSelectedItems(prev => 
      prev.includes(id) 
        ? prev.filter(itemId => itemId !== id)
        : [...prev, id]
    );
  };

  const getStatusBadge = (status: string, requested: boolean) => {
    const baseClasses = "px-3 py-1 rounded-full text-sm font-medium flex items-center gap-1";
    
    if (requested) {
      return (
        <span className={`${baseClasses} bg-purple-100 text-purple-700`}>
          <Clock className="w-3 h-3" />
          Menunggu Super Admin
        </span>
      );
    }

    switch(status) {
      case 'in_stock':
        return <span className={`${baseClasses} bg-green-100 text-green-700`}>Stok Cukup</span>;
      case 'low_stock':
        return <span className={`${baseClasses} bg-yellow-100 text-yellow-700`}>Stok Rendah</span>;
      case 'critical':
        return <span className={`${baseClasses} bg-orange-100 text-orange-700`}>Kritis</span>;
      case 'out_of_stock':
        return <span className={`${baseClasses} bg-red-100 text-red-700`}>Habis</span>;
      default:
        return <span className={`${baseClasses} bg-gray-100 text-gray-700`}>Unknown</span>;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-green-50 to-emerald-50 p-6">
      <div className="max-w-7xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-3xl font-bold text-gray-800 flex items-center gap-3">
            <Package className="w-8 h-8 text-green-600" />
            Inventory Monitoring
          </h1>
          <p className="text-gray-600 mt-2">Pantau stok barang dan request tambahan ke Super Admin</p>
        </div>

        {/* Stats Overview */}
        <div className="grid grid-cols-2 md:grid-cols-6 gap-4 mb-8">
          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Total Barang</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.totalItems}</p>
              </div>
              <Package className="w-6 h-6 text-green-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Stok Cukup</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.inStock}</p>
              </div>
              <CheckCircle className="w-6 h-6 text-blue-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Stok Rendah</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.lowStock}</p>
              </div>
              <AlertTriangle className="w-6 h-6 text-yellow-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Kritis</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.critical}</p>
              </div>
              <AlertCircle className="w-6 h-6 text-orange-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Habis</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.outOfStock}</p>
              </div>
              <XCircle className="w-6 h-6 text-red-500" />
            </div>
          </div>

          <div className="bg-white rounded-xl shadow-sm p-4">
            <div className="flex justify-between items-center">
              <div>
                <p className="text-gray-500 text-xs">Pending Request</p>
                <p className="text-xl font-bold text-gray-800 mt-1">{stats.pendingRequest}</p>
              </div>
              <Clock className="w-6 h-6 text-purple-500" />
            </div>
          </div>
        </div>

        {/* Action Bar */}
        <div className="bg-white rounded-xl shadow-sm p-6 mb-6">
          <div className="flex flex-col lg:flex-row justify-between gap-4">
            <div className="flex flex-wrap gap-2">
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category.toLowerCase())}
                  className={`px-4 py-2 rounded-lg ${activeTab === category.toLowerCase() ? 'bg-green-100 text-green-700 border border-green-300' : 'bg-gray-100 text-gray-700'}`}
                >
                  {category}
                </button>
              ))}
            </div>
            
            <div className="flex gap-3">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
                <input
                  type="text"
                  placeholder="Cari barang..."
                  className="pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-green-500 w-full md:w-64"
                />
              </div>
              
              <button className="px-4 py-2 bg-gray-100 text-gray-700 rounded-lg hover:bg-gray-200 flex items-center gap-2">
                <Filter className="w-4 h-4" />
                Filter
              </button>
              
              <button 
                onClick={handleRequestToSuperAdmin}
                disabled={selectedItems.length === 0}
                className={`px-4 py-2 rounded-lg flex items-center gap-2 ${selectedItems.length > 0 ? 'bg-gradient-to-r from-green-500 to-emerald-600 text-white hover:from-green-600 hover:to-emerald-700' : 'bg-gray-200 text-gray-400 cursor-not-allowed'}`}
              >
                <Package className="w-4 h-4" />
                Request ke Super Admin
                {selectedItems.length > 0 && (
                  <span className="bg-white text-green-600 text-xs px-2 py-1 rounded-full">
                    {selectedItems.length}
                  </span>
                )}
              </button>
            </div>
          </div>
        </div>

        {/* Inventory Table */}
        <div className="bg-white rounded-xl shadow-sm overflow-hidden mb-6">
          <div className="overflow-x-auto">
            <table className="min-w-full">
              <thead>
                <tr className="bg-gray-50">
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700 w-12">
                    <input 
                      type="checkbox" 
                      className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      onChange={(e) => {
                        if (e.target.checked) {
                          setSelectedItems(inventoryItems.map(item => item.id));
                        } else {
                          setSelectedItems([]);
                        }
                      }}
                    />
                  </th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Kode Barang</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Nama Barang</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Kategori</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Stok</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Status</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Last Restock</th>
                  <th className="py-4 px-6 text-left text-sm font-semibold text-gray-700">Aksi</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-200">
                {inventoryItems.map((item) => (
                  <tr key={item.id} className="hover:bg-gray-50">
                    <td className="py-4 px-6">
                      <input 
                        type="checkbox" 
                        checked={selectedItems.includes(item.id)}
                        onChange={() => handleSelectItem(item.id)}
                        className="rounded border-gray-300 text-green-600 focus:ring-green-500"
                      />
                    </td>
                    <td className="py-4 px-6 font-mono text-gray-800">{item.code}</td>
                    <td className="py-4 px-6">
                      <div className="font-medium text-gray-800">{item.name}</div>
                      <div className="text-sm text-gray-500">Satuan: {item.unit}</div>
                    </td>
                    <td className="py-4 px-6">
                      <span className="px-3 py-1 bg-gray-100 text-gray-700 text-sm rounded-full">
                        {item.category}
                      </span>
                    </td>
                    <td className="py-4 px-6">
                      <div className="flex flex-col">
                        <div className="flex items-center gap-2">
                          <span className={`font-bold text-lg ${
                            item.status === 'in_stock' ? 'text-green-600' :
                            item.status === 'low_stock' ? 'text-yellow-600' :
                            item.status === 'critical' ? 'text-orange-600' :
                            'text-red-600'
                          }`}>
                            {item.currentStock}
                          </span>
                          <span className="text-sm text-gray-500">/ min: {item.minStock}</span>
                        </div>
                        {/* Progress Bar */}
                        <div className="w-full bg-gray-200 rounded-full h-2 mt-2">
                          <div 
                            className={`h-2 rounded-full ${
                              item.currentStock >= item.minStock ? 'bg-green-500' :
                              item.currentStock >= item.minStock * 0.5 ? 'bg-yellow-500' :
                              item.currentStock > 0 ? 'bg-orange-500' : 'bg-red-500'
                            }`}
                            style={{ width: `${Math.min((item.currentStock / item.minStock) * 100, 100)}%` }}
                          ></div>
                        </div>
                      </div>
                    </td>
                    <td className="py-4 px-6">
                      {getStatusBadge(item.status, item.requestedToSuperAdmin)}
                    </td>
                    <td className="py-4 px-6 text-gray-700">{item.lastRestock}</td>
                    <td className="py-4 px-6">
                      <div className="flex gap-2">
                        <button className="p-2 text-blue-600 hover:bg-blue-50 rounded-lg">
                          <Eye className="w-4 h-4" />
                        </button>
                        <button className="p-2 text-green-600 hover:bg-green-50 rounded-lg">
                          <BarChart3 className="w-4 h-4" />
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>

        {/* Stock Alert Section */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
          {/* Critical Stock Items */}
          <div className="bg-gradient-to-r from-red-50 to-orange-50 border border-red-100 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <h3 className="font-semibold text-gray-800">Barang Stok Kritis</h3>
            </div>
            <div className="space-y-3">
              {inventoryItems
                .filter(item => item.status === 'critical' || item.status === 'out_of_stock')
                .map(item => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-red-200">
                    <div>
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Stok: {item.currentStock} / min: {item.minStock}</p>
                    </div>
                    <button className="px-3 py-1 bg-gradient-to-r from-green-500 to-emerald-600 text-white text-sm rounded-lg hover:from-green-600 hover:to-emerald-700">
                      Request Stock
                    </button>
                  </div>
                ))}
            </div>
          </div>

          {/* Pending Requests to Super Admin */}
          <div className="bg-gradient-to-r from-purple-50 to-violet-50 border border-purple-100 rounded-xl p-6">
            <div className="flex items-center gap-3 mb-4">
              <Clock className="w-6 h-6 text-purple-600" />
              <h3 className="font-semibold text-gray-800">Request ke Super Admin</h3>
            </div>
            <div className="space-y-3">
              {inventoryItems
                .filter(item => item.requestedToSuperAdmin)
                .map(item => (
                  <div key={item.id} className="flex justify-between items-center p-3 bg-white rounded-lg border border-purple-200">
                    <div>
                      <h4 className="font-medium text-gray-800">{item.name}</h4>
                      <p className="text-sm text-gray-600">Requested on: 12 Jan 2024</p>
                    </div>
                    <span className="px-3 py-1 bg-purple-100 text-purple-700 text-sm rounded-full">
                      Pending
                    </span>
                  </div>
                ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminInventoryPage;