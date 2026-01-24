// app/admin/layout.tsx - Updated dengan sticky sidebar
import { 
  LayoutDashboard, 
  Package, 
  Truck, 
  FileText, 
  Inbox, 
  BarChart3, 
  Users,
  Bell,
  Settings,
  LogOut,
  Home,
  CheckCircle,
  AlertTriangle,
  MessageSquare
} from "lucide-react";
import Link from "next/link";
import { ReactNode } from "react";

export default function AdminLayout({ children }: { children: ReactNode }) {
  const menuItems = [
    {
      title: "Dashboard",
      icon: <LayoutDashboard size={20} />,
      path: "/admin/dashboard",
      badge: null
    },
    {
      title: "Request Customer",
      icon: <FileText size={20} />,
      path: "/admin/requests",
      badge: 12
    },
    {
      title: "Pengiriman Barang",
      icon: <Truck size={20} />,
      path: "/admin/deliveries",
      badge: 3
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
      badge: <AlertTriangle className="w-3 h-3 text-yellow-600" />
    },
    {
      title: "Data Customer",
      icon: <Users size={20} />,
      path: "/admin/customers",
      badge: null
    },
    {
      title: "Laporan",
      icon: <BarChart3 size={20} />,
      path: "/admin/reports",
      badge: null
    },
  ];

  return (
    <div className="flex min-h-screen bg-gray-50">
      {/* Sidebar - Warna hijau tua - STICKY */}
      <div className="w-64 bg-gradient-to-b from-emerald-900 to-green-900 flex flex-col shadow-xl sticky top-0 h-screen">
        {/* Logo & Header */}
        <div className="p-6 border-b border-emerald-800">
          <div className="flex items-center gap-3">
            <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-600 rounded-xl flex items-center justify-center shadow-lg">
              <Package className="text-white" size={24} />
            </div>
            <div>
              <div className="text-lg font-bold text-white">Admin Panel</div>
              <div className="text-xs text-emerald-300">Cabang Jakarta Pusat</div>
            </div>
          </div>
        </div>

        {/* Menu Label */}
        <div className="px-6 pt-6 pb-3">
          <span className="text-xs font-semibold text-emerald-300 uppercase tracking-wider">
            Main Menu
          </span>
        </div>

        {/* Navigation Menu */}
        <nav className="flex-1 px-3 py-2 space-y-1 overflow-y-auto">
          {menuItems.map((item) => (
            <Link key={item.path} href={item.path}>
              <div className="group relative">
                <div className={`
                  flex items-center justify-between rounded-lg px-4 py-3 
                  transition-all duration-200
                  ${item.path === "/admin/dashboard" 
                    ? 'bg-emerald-800 text-white shadow-md' 
                    : 'text-emerald-100 hover:bg-emerald-800 hover:text-white'
                  }
                `}>
                  <div className="flex items-center gap-3">
                    <div className={`
                      transition-transform duration-200
                      ${item.path === "/admin/dashboard" 
                        ? 'text-white' 
                        : 'text-emerald-300 group-hover:text-white'
                      }
                    `}>
                      {item.icon}
                    </div>
                    <div className="flex flex-col">
                      <span className="text-sm font-medium">{item.title}</span>
                      {item.subtext && (
                        <span className="text-xs text-emerald-400 opacity-75">{item.subtext}</span>
                      )}
                    </div>
                  </div>
                  
                  {item.badge && (
                    <div className={`
                      flex items-center justify-center
                      ${typeof item.badge === 'number' 
                        ? 'bg-red-500 text-white text-xs font-bold min-w-5 h-5 px-1 rounded-full' 
                        : ''
                      }
                    `}>
                      {typeof item.badge === 'number' ? item.badge : item.badge}
                    </div>
                  )}
                </div>
                
                {/* Hover effect line */}
                <div className="absolute left-0 top-1/2 -translate-y-1/2 w-1 h-0 bg-gradient-to-b from-green-400 to-emerald-500 rounded-r-full opacity-0 group-hover:opacity-100 group-hover:h-8 transition-all duration-300"></div>
              </div>
            </Link>
          ))}
        </nav>

        {/* Bottom Section */}
        <div className="mt-auto border-t border-emerald-800 p-4 space-y-2">
          {/* Notifications */}
          <Link href="/admin/notifications">
            <div className="flex items-center justify-between px-4 py-3 rounded-lg text-emerald-100 hover:bg-emerald-800 transition-colors">
              <div className="flex items-center gap-3">
                <Bell size={18} className="text-emerald-300" />
                <span className="text-sm font-medium">Notifications</span>
              </div>
              <div className="bg-red-500 text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                3
              </div>
            </div>
          </Link>

          {/* Settings */}
          <Link href="/admin/settings">
            <div className="flex items-center gap-3 px-4 py-3 rounded-lg text-emerald-100 hover:bg-emerald-800 transition-colors">
              <Settings size={18} className="text-emerald-300" />
              <span className="text-sm font-medium">Settings</span>
            </div>
          </Link>

          {/* User Profile & Logout */}
          <div className="pt-2 border-t border-emerald-800">
            <div className="flex items-center justify-between px-4 py-3">
              <div className="flex items-center gap-3">
                <div className="w-8 h-8 bg-gradient-to-br from-green-400 to-emerald-500 rounded-full flex items-center justify-center text-white font-bold text-sm">
                  AJ
                </div>
                <div>
                  <div className="text-sm font-medium text-white">Admin Jakarta</div>
                  <div className="text-xs text-emerald-300">admin@company.com</div>
                </div>
              </div>
              <button className="p-2 text-emerald-300 hover:text-white hover:bg-emerald-800 rounded-lg transition-colors">
                <LogOut size={18} />
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* Main Content Area - SCROLLABLE */}
      <div className="flex-1 flex flex-col overflow-hidden">
        {/* Top Bar - STICKY */}
        <div className="bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between sticky top-0 z-10">
          <div className="flex items-center gap-4">
            <button className="p-2 hover:bg-gray-100 rounded-lg text-gray-600">
              <Home size={20} />
            </button>
            <div className="text-gray-600">/</div>
            <div className="font-medium text-gray-800">Dashboard</div>
          </div>
          
          <div className="flex items-center gap-4">
            {/* Quick Stats */}
            <div className="hidden md:flex items-center gap-6">
              <div className="flex items-center gap-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span className="text-sm text-gray-600">Online</span>
              </div>
              <div className="flex items-center gap-2">
                <MessageSquare size={16} className="text-gray-400" />
                <span className="text-sm text-gray-600">Live Chat</span>
              </div>
            </div>
            
            {/* Date */}
            <div className="px-4 py-2 bg-gray-50 rounded-lg">
              <div className="text-sm text-gray-700">
                {new Date().toLocaleDateString('id-ID', { 
                  weekday: 'long', 
                  year: 'numeric', 
                  month: 'long', 
                  day: 'numeric' 
                })}
              </div>
            </div>
          </div>
        </div>

        {/* Page Content - SCROLLABLE */}
        <div className="flex-1 overflow-y-auto bg-gradient-to-br from-green-50 to-emerald-50">
          {children}
        </div>
      </div>
    </div>
  );
}