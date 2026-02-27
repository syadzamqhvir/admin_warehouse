// app/admin/layout.tsx - Updated with Active State Logic
"use client"; // Tambahkan ini agar bisa menggunakan usePathname

import { 
  LayoutDashboard, 
  Package, 
  Inbox, 
  BarChart3, 
  Bell, 
  Settings, 
  LogOut, 
  Home, 
  AlertTriangle, 
  MessageSquare 
} from "lucide-react";
import Link from "next/link";
import { usePathname } from "next/navigation"; // Hook untuk deteksi path aktif
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const pathname = usePathname(); // Ambil path saat ini

  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/admin/dashboard",
      badge: null
    },
    {
      title: "Barang Masuk",
      icon: <Inbox size={20} />,
      path: "/admin/incoming",
      badge: 5,
      subtext: "Dari Super Admin"
    },
    {
      title: "Inventory Stok",
      icon: <Package size={20} />,
      path: "/admin/stok",
      badge: <AlertTriangle className="w-3 h-3 text-amber-500" />,
      subtext: "Monitoring stok "
    },
    
  ];

  return (
    <div className="flex min-h-screen bg-slate-50">
      {/* Sidebar */}
      <div className="w-64 bg-gradient-to-b from-slate-900 to-blue-950 flex flex-col shadow-xl sticky top-0 h-screen">
        {/* Logo Section */}
        <div className="p-6 border-b border-slate-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
              <Package className="text-white" size={24} />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Admin Panel</div>
              <div className="text-xs text-blue-300">Cabang Jakarta Pusat</div>
            </div>
          </div>
        </div>

        <div className="px-6 pt-6 pb-3 text-xs font-semibold text-blue-300 uppercase tracking-wider">
          Main Menu
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => {
            // Cek apakah item ini sedang aktif
            const isActive = pathname === item.path;

            return (
              <Link key={item.path} href={item.path}>
                <div className="group relative">
                  <div className={`
                    flex items-center justify-between rounded-lg px-4 py-3 
                    transition-all duration-200
                    ${isActive 
                      ? 'bg-blue-600/90 text-white shadow-lg ring-1 ring-blue-400/30' // Style saat AKTIF
                      : 'text-slate-300 hover:bg-slate-800 hover:text-white' // Style saat TIDAK AKTIF
                    }
                  `}>
                    <div className="flex items-center gap-3">
                      <div className={`
                        transition-transform duration-200
                        ${isActive ? 'text-white scale-110' : 'text-blue-400 group-hover:text-white'}
                      `}>
                        {item.icon}
                      </div>
                      <div className="flex flex-col">
                        <span className={`text-sm font-medium ${isActive ? 'font-bold' : ''}`}>
                          {item.title}
                        </span>
                        {item.subtext && (
                          <span className={`text-xs opacity-75 ${isActive ? 'text-blue-100' : 'text-blue-400'}`}>
                            {item.subtext}
                          </span>
                        )}
                      </div>
                    </div>
                    
                    {item.badge && (
                      <div className={`
                        flex items-center justify-center
                        ${typeof item.badge === 'number' 
                          ? 'bg-rose-500 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full' 
                          : ''
                        }
                      `}>
                        {item.badge}
                      </div>
                    )}
                  </div>
                  
                  {/* Indikator Garis Samping - Hanya muncul/lebih terang jika aktif */}
                  <div className={`
                    absolute left-0 top-1/2 -translate-y-1/2 w-1 rounded-r-full transition-all duration-300
                    ${isActive 
                      ? 'h-8 bg-blue-400 opacity-100' 
                      : 'h-0 bg-slate-600 opacity-0 group-hover:opacity-100 group-hover:h-6'
                    }
                  `}></div>
                </div>
              </Link>
            );
          })}
        </nav>

        {/* User & Settings Section Tetap Sama... */}
        <div className="mt-auto border-t border-slate-800 p-4 space-y-2">
           <Link href="/admin/settings">
            <div className={`flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${pathname === '/admin/settings' ? 'bg-slate-800 text-white' : 'text-slate-200 hover:bg-slate-800'}`}>
              <Settings size={18} className="text-blue-400" />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </Link>
          <div className="pt-2 border-t border-slate-800">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3 text-white">
                <div className="w-8 h-8 bg-blue-500 rounded-full flex items-center justify-center text-xs font-bold">AJ</div>
                <div>
                  <div className="text-sm font-medium">Admin Jakarta</div>
                  <div className="text-xs text-blue-400">admin@company.com</div>
                </div>
              </div>
              <button className="p-2 text-slate-400 hover:text-white hover:bg-slate-800 rounded-lg">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar */}
        <div className="bg-white border-b border-slate-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-slate-100 rounded-lg text-slate-600">
              <Home size={20} />
            </button>
            <div className="text-slate-300">/</div>
            <div className="font-medium text-slate-800 capitalize">
              {pathname.split("/").pop()?.replace("-", " ")}
            </div>
          </div>
          
          <div className="px-4 py-2 bg-slate-50 rounded-lg border border-slate-100 text-sm text-slate-700 font-medium">
            {new Date().toLocaleDateString('id-ID', { weekday: 'long', year: 'numeric', month: 'long', day: 'numeric' })}
          </div>
        </div>

        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-white to-blue-50/20">
          {children}
        </div>
      </div>
    </div>
  );
}