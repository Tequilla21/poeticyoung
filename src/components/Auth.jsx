import React, { useState } from "react";
import { supabase } from "../supabase";

export default function Auth({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signInWithPassword({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      onLogin(data.user);
    }

    setLoading(false);
  };

  const handleSignup = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError("");

    const { data, error } = await supabase.auth.signUp({
      email,
      password,
    });

    if (error) {
      setError(error.message);
    } else {
      alert("✅ Account created! Now log in.");
    }

    setLoading(false);
  };

  return (
    <div className="min-h-screen flex flex-col items-center justify-center bg-darkBg text-white">
      <h2 className="text-3xl font-bold text-neonPurple mb-6">🔐 Poetic Login</h2>
      <form onSubmit={handleLogin} className="flex flex-col gap-4 w-80">
        <input
          className="p-3 rounded bg-gray-800 border border-gray-600"
          placeholder="Email"
          type="email"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
        />
        <input
          className="p-3 rounded bg-gray-800 border border-gray-600"
          placeholder="Password"
          type="password"
          value={password}
          onChange={(e) => setPassword(e.target.value)}
        />
        {error && <p className="text-red-400 text-sm">{error}</p>}
        <button
          type="submit"
          disabled={loading}
          className="bg-neonBlue text-black font-semibold py-3 rounded hover:bg-neonPurple hover:text-white transition"
        >
          {loading ? "Loading..." : "Log In"}
        </button>
      </form>

      <p className="mt-4 text-gray-400 text-sm">
        Don’t have an account?{" "}
        <button
          onClick={handleSignup}
          className="text-neonPurple underline font-medium"
        >
          Sign Up
        </button>
      </p>
    </div>
  );
}
