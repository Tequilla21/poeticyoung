import React, { useState } from "react";
import { supabase } from "../supabase";
import { useNavigate } from "react-router-dom";

const allowedAdmins = [
  "tequillaterry7@gmail.com",
  "dontewashington056@gmail.com",
];

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [pw, setPw] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");

    const { data, error: authError } = await supabase.auth.signInWithPassword({
      email,
      password: pw,
    });

    if (authError) {
      setError("Invalid login.");
      return;
    }

    const loggedIn = data?.user;
    if (loggedIn && allowedAdmins.includes(loggedIn.email)) {
      navigate("/admin");
    } else {
      navigate("/");
    }
  };

  return (
    <main className="min-h-screen bg-darkBg text-white flex items-center justify-center px-6">
      <div className="bg-[#111] p-8 rounded-xl border border-neonPurple shadow-xl max-w-md w-full">
        <h1 className="text-4xl font-bold text-center text-neonPurple mb-6">
          Admin Login
        </h1>

        <form onSubmit={handleLogin} className="space-y-4">
          <input
            type="email"
            placeholder="Email"
            onChange={(e) => setEmail(e.target.value)}
            className="w-full p-3 rounded text-black"
          />

          <input
            type="password"
            placeholder="Password"
            onChange={(e) => setPw(e.target.value)}
            className="w-full p-3 rounded text-black"
          />

          {error && <p className="text-red-400 text-sm">{error}</p>}

          <button
            type="submit"
            className="w-full bg-neonPurple py-3 rounded font-bold hover:bg-neonBlue hover:text-black transition"
          >
            Log In
          </button>
        </form>
      </div>
    </main>
  );
}
