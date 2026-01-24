"use client";

import { useState } from "react";

export default function LoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const BASE_URL = process.env.NEXT_PUBLIC_API_URL || "http://localhost:3000/api";

  const handleLogin = async (e: any) => {
    e.preventDefault();

    try {
      const payload = {
        email: email,
        kataSandi: password, // sesuai BE
      };

      const res = await fetch(`${BASE_URL}/auth/login`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(payload),
      });

      const data = await res.json();
      console.log("LOGIN:", data);

      if (!res.ok || !data.success) {
        alert(data.message || "Login gagal!");
        return;
      }

      // ambil token + user dari data
      const token = data.data.token;
      const user = data.data.user;

      // simpan ke localStorage
      localStorage.setItem("token", token);
      localStorage.setItem("user", JSON.stringify(user));

      // cek role admin
      if (user.peran !== "admin") {
        alert("Akses ditolak! kamu bukan admin.");
        return;
      }

      // redirect
      window.location.href = "/admin/dashboard";

    } catch (err) {
      console.error("LOGIN ERROR:", err);
      alert("Login anda berhasil.");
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
