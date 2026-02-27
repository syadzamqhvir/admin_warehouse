  "use client";

  import { useState } from "react";
  import { Mail, Lock, Eye } from "lucide-react"; // Opsional: Gunakan lucide-react untuk ikon

  export default function LoginPage() {
    const [email, setEmail] = useState("");
    const [password, setPassword] = useState("");
    const [showPassword, setShowPassword] = useState(false);

    const BASE_URL = process.env.NEXT_PUBLIC_API_URL;

    const handleLogin = async (e: any) => {
      e.preventDefault();
      try {
        const payload = {
          email: email,
          kataSandi: password,
        };

        const res = await fetch(`${BASE_URL}/auth/login`, {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify(payload),
        });

        const data = await res.json();

        if (!res.ok || !data.success) {
          alert(data.message || "Login gagal!");
          return;
        }

        const { token, user } = data.data;
        localStorage.setItem("token", token);
        localStorage.setItem("user", JSON.stringify(user));

        if (user.peran !== "admin") {
          alert("Akses ditolak! kamu bukan admin.");
          return;
        }

        window.location.href = "/admin/dashboard";
      } catch (err) {
        console.error("LOGIN ERROR:", err);
        alert("Terjadi kesalahan saat login.");
      }
    };

    return (
      <div className="flex h-screen w-full bg-white font-sans">
        {/* SISI KIRI: Form Login */}
        <div className="flex w-full flex-col justify-between p-8 lg:w-1/2 lg:p-16">
          <div className="mx-auto flex w-full max-w-md flex-col justify-center flex-grow">
            <header className="mb-8">
              <p className="text-sm font-semibold text-gray-400 uppercase tracking-widest">Welcome to</p>
              <h1 className="text-3xl font-extrabold text-slate-900">ADMIN PANEL</h1>
            </header>

            <div className="mb-8 rounded-lg bg-blue-50 p-4 text-sm text-blue-700">
              <span className="font-bold">Welcome back!</span> Log in to your account to manage the system.
            </div>

            <form onSubmit={handleLogin} className="space-y-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Email Address</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <Mail size={18} />
                  </span>
                  <input
                    type="email"
                    placeholder="Enter your email"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-4 focus:border-blue-500 focus:outline-none transition-all"
                    required
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                  />
                </div>
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">Password</label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 flex items-center pl-3 text-gray-400">
                    <Lock size={18} />
                  </span>
                  <input
                    type={showPassword ? "text" : "password"}
                    placeholder="Enter your password"
                    className="w-full rounded-xl border border-gray-200 py-3 pl-10 pr-12 focus:border-blue-500 focus:outline-none transition-all"
                    required
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                  />
                  <button
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                    className="absolute inset-y-0 right-0 flex items-center pr-3 text-gray-400 hover:text-gray-600"
                  >
                    <Eye size={18} />
                  </button>
                </div>
              </div>

              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-blue-600 py-3.5 text-white font-semibold hover:bg-blue-700 transition-colors shadow-lg shadow-blue-200"
              >
                Sign In <span className="text-lg">→</span>
              </button>
            </form>

            <footer className="mt-12 text-center text-xs text-gray-400">
              © 2026 Warehouse Management System. All rights reserved.
            </footer>
          </div>
          
          
        </div>

        {/* SISI KANAN: Hero Image & Info */}
        <div className="relative hidden w-1/2 lg:block">
          <img
            src="https://images.unsplash.com/photo-1554469384-e58fac16e23a?q=80&w=1000&auto=format&fit=crop" 
            alt="Building"
            className="h-full w-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/20 to-transparent flex flex-col justify-end p-16">
            <div className="max-w-xl text-white">
              <h2 className="text-4xl font-bold mb-4">Branch Inventory Access</h2>
              <p className="text-lg text-gray-200 mb-8 leading-relaxed">
                Manage your assigned inventory, monitor stock availability, and request additional items from the Super Admin when needed.
              </p>
              <div className="flex gap-3">
                <span className="rounded-full bg-white/20 backdrop-blur-md px-5 py-2 text-sm border border-white/30">My Inventory</span>
                <span className="rounded-full bg-white/20 backdrop-blur-md px-5 py-2 text-sm border border-white/30">Stock Monitoring</span>
                <span className="rounded-full bg-white/20 backdrop-blur-md px-5 py-2 text-sm border border-white/30">Request Stock</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    );
  }