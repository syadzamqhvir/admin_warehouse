import { useEffect, useState } from "react";
import { LayoutDashboard, Package, TruckIcon, FileText, DollarSign, BarChart3, Bell, Search, Mail, ArrowUpRight } from "lucide-react";

// Sidebar Component
function Sidebar() {
  return (
    <div className="w-64 bg-white min-h-screen border-r border-gray-200 flex flex-col">
      <div className="p-6 border-b border-gray-200">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-red-600 rounded-xl flex items-center justify-center">
            <Package className="text-white" size={20} />
          </div>
          <div className="text-xl font-bold text-gray-800">Admin PT Anak</div>
        </div>
      </div>
      
      <div className="px-6 pt-6 pb-2">
        <span className="text-xs font-semibold text-gray-400 uppercase tracking-wide">MENU</span>
      </div>

      <nav className="flex-1 px-4 py-2">
        <div className="space-y-1">
          <div className="bg-red-50 text-red-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer">
            <LayoutDashboard size={20} />
            <span className="text-sm font-medium">Dashboard</span>
          </div>
          <div className="text-gray-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <Package size={20} />
            <span className="text-sm font-medium">Stok Barang Cabang</span>
          </div>
          <div className="text-gray-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <TruckIcon size={20} />
            <span className="text-sm font-medium">Barang Masuk / Keluar</span>
          </div>
          <div className="text-gray-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <FileText size={20} />
            <span className="text-sm font-medium">Request Customer</span>
          </div>
          <div className="text-gray-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <DollarSign size={20} />
            <span className="text-sm font-medium">Transaksi & Pembayaran</span>
          </div>
          <div className="text-gray-600 rounded-lg px-4 py-3 flex items-center gap-3 cursor-pointer hover:bg-gray-50 transition">
            <BarChart3 size={20} />
            <span className="text-sm font-medium">Laporan Harian / Bulanan</span>
          </div>
        </div>
      </nav>
    </div>
  );
}