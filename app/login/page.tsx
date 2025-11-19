"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const baseUrl = "https://09f8a18a9b0b.ngrok-free.app";

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      // --- LOGIN ---
      const res = await fetch(`${baseUrl}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
          "ngrok-skip-browser-warning": "true"
        },
        body: JSON.stringify({ email, password }),
      });

      const data = await res.json();
      console.log("LOGIN RESPONSE:", data);

      if (!res.ok) {
        alert(data.error || "Login gagal!");
        return;
      }

      // SIMPAN TOKEN
      const token = data.token;
      localStorage.setItem("token", token);

      // --- AMBIL DATA USER LEWAT /auth/me ---
      const meRes = await fetch(`${baseUrl}/auth/me`, {
        headers: {
          Authorization: `Bearer ${token}`,
          "ngrok-skip-browser-warning": "true",
        },
      });

      const me = await meRes.json();
      console.log("ME RESPONSE:", me);

      if (!meRes.ok) {
        alert("Gagal mengambil data user!");
        return;
      }

      // SIMPAN USER KE LOCAL STORAGE
      localStorage.setItem("user", JSON.stringify(me));

      // REDIRECT KE DASHBOARD
      window.location.href = "/admin/dashboard";
    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Terjadi kesalahan. Coba lagi!");
    }
  };

  return (
    <div className="h-screen flex items-center justify-center bg-gray-100">
      <form
        onSubmit={handleLogin}
        className="bg-white p-6 w-full max-w-sm rounded-xl shadow"
      >
        <h1 className="text-xl font-bold mb-4 text-gray-800">Login Admin</h1>

        <div className="mb-4">
          <label className="text-sm">Email</label>
          <input
            className="w-full px-3 py-2 mt-1 border rounded-lg"
            type="email"
            required
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </div>

        <div className="mb-4">
          <label className="text-sm">Password</label>
          <input
            className="w-full px-3 py-2 mt-1 border rounded-lg"
            type="password"
            required
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>

        <button
          type="submit"
          className="w-full bg-red-700 text-white py-2 rounded-lg hover:bg-red-800"
        >
          Login
        </button>
      </form>
    </div>
  );
}
