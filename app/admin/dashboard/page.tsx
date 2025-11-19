"use client";

import { useEffect, useState } from "react";
import {
  LayoutDashboard, Package, TruckIcon, FileText,
  DollarSign, BarChart3, Bell, Search, Mail, ArrowUpRight
} from "lucide-react";

export default function AdminDashboard() {
  const [stok, setStok] = useState(0);
  const [pendingRequest, setPendingRequest] = useState(0);
  const baseUrl = "https://09f8a18a9b0b.ngrok-free.app";

  useEffect(() => {
    const fetchData = async () => {
      const token = localStorage.getItem("token");
      try {
        const res = await fetch(`${baseUrl}/admin/summary`, {
          headers: { Authorization: `Bearer ${token}` },
        });
        const data = await res.json();
        setStok(data.totalStok ?? 0);
        setPendingRequest(data.pendingRequest ?? 0);
      } catch (err) {
        console.error(err);
      }
    };
    fetchData();
  }, []);

  return (
    <div className="flex">
      {/* DASHBOARD CONTENT */}
      <div className="flex-1 bg-gray-50 min-h-screen">
        {/* Header */}
        <div className="bg-white px-8 py-4 flex items-center justify-between border-b border-gray-200">
          <div className="flex items-center gap-3 flex-1 max-w-md">
            <Search className="text-gray-400" size={20} />
            <input type="text" placeholder="Search task" className="flex-1 outline-none text-sm" />
            <kbd className="px-2 py-1 bg-gray-100 rounded text-xs text-gray-500">⌘F</kbd>
          </div>
          <div className="flex items-center gap-6">
            <Mail className="text-gray-600 cursor-pointer" size={20} />
            <Bell className="text-gray-600 cursor-pointer" size={20} />
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 bg-red-600 rounded-full"></div>
              <div>
                <div className="text-sm font-semibold">Admin PT Anak</div>
                <div className="text-xs text-gray-500">admin@ptanak.com</div>
              </div>
            </div>
          </div>
        </div>

        {/* Main */}
        <div className="p-8">
          <div className="mb-8">
            <h1 className="text-3xl font-bold text-gray-800 mb-2">Dashboard</h1>
            <p className="text-gray-500">Kelola stok cabang, proses request, dan lapor ke PT Induk.</p>
          </div>

          {/* Cards */}
          <div className="grid grid-cols-4 gap-6 mb-8">
            <div className="bg-gradient-to-br from-red-600 to-red-700 text-white p-6 rounded-2xl shadow-lg">
              <div className="text-sm font-medium mb-2 opacity-90">Total Stok</div>
              <div className="text-4xl font-bold">{stok.toLocaleString()}</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
              <div className="text-sm font-medium text-gray-600 mb-2">Barang Masuk</div>
              <div className="text-4xl font-bold text-gray-800">0</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
              <div className="text-sm font-medium text-gray-600 mb-2">Barang Keluar</div>
              <div className="text-4xl font-bold text-gray-800">0</div>
            </div>
            <div className="bg-white p-6 rounded-2xl shadow border border-gray-200">
              <div className="text-sm font-medium text-gray-600 mb-2">Request Pending</div>
              <div className="text-4xl font-bold text-gray-800">{pendingRequest}</div>
            </div>
          </div>

          {/* Sisanya (notifikasi, status, quick action) tinggal copy-paste aja kalau mau */}
        </div>
      </div>
    </div>
  );
}