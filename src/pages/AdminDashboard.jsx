import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

export default function AdminDashboard() {
  const navigate = useNavigate();
  const [user, setUser] = useState(null);
  const [checking, setChecking] = useState(true);

  const allowedAdmins = [
    "tequillaterry7@gmail.com",
    "dontewashington056@gmail.com",
  ];

  useEffect(() => {
    const checkUser = async () => {
      const { data } = await supabase.auth.getUser();
      const currentUser = data?.user ?? null;

      if (!currentUser) {
        navigate("/login");
        return;
      }

      if (!allowedAdmins.includes(currentUser.email)) {
        navigate("/");
        return;
      }

      setUser(currentUser);
      setChecking(false);
    };

    checkUser();
  }, []);

  if (checking)
    return (
      <p className="text-white text-center mt-20 text-2xl">
        Checking access…
      </p>
    );

  return (
    <main className="min-h-screen bg-darkBg text-white px-6 py-20">
      <h1 className="text-5xl font-bold text-neonPurple text-center mb-8">
        ADMIN DASHBOARD 🔐
      </h1>

      <p className="text-center text-gray-300 mb-10">
        Welcome back, {user.email} 👑
      </p>

      {/* ✅ Dashboard Cards */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">

        {/* Polls */}
        <div className="bg-[#111] border border-neonPurple p-6 rounded-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3 text-neonPurple">Manage Polls</h2>
          <p className="text-gray-400 mb-4">Create, close, and delete polls.</p>
          <button
            onClick={() => navigate("/poeticgang")}
            className="bg-neonPurple px-4 py-2 rounded-lg font-bold hover:bg-neonBlue hover:text-black transition"
          >
            Open Poll Manager
          </button>
        </div>

        {/* Clips */}
        <div className="bg-[#111] border border-neonPurple p-6 rounded-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3 text-neonPurple">Manage Clips</h2>
          <p className="text-gray-400 mb-4">Upload + remove clips.</p>
          <button
            onClick={() => navigate("/clips")}
            className="bg-neonPurple px-4 py-2 rounded-lg font-bold hover:bg-neonBlue hover:text-black transition"
          >
            Open Clips Manager
          </button>
        </div>

        {/* Edit About */}
        <div className="bg-[#111] border border-neonPurple p-6 rounded-xl hover:scale-105 transition">
          <h2 className="text-2xl font-bold mb-3 text-neonPurple">Edit About Page</h2>
          <p className="text-gray-400 mb-4">Update biography + team info.</p>
          <button className="bg-neonPurple px-4 py-2 rounded-lg font-bold hover:bg-neonBlue hover:text-black transition">
            (Coming Soon)
          </button>
        </div>

      </div>
    </main>
  );
}
