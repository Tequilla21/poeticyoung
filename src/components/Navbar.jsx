import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { supabase } from "../supabase";

export default function Navbar() {
  const [user, setUser] = useState(null);

  const allowedAdmins = [
    "tequillaterry7@gmail.com",
    "dontewashington056@gmail.com",
  ];

  const isAdmin = user?.email && allowedAdmins.includes(user.email);

  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
    };
    getUser();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  const handleLogout = async () => {
    await supabase.auth.signOut();
    setUser(null);
    window.location.reload();
  };

  return (
    <nav className="fixed top-0 w-full flex justify-between items-center px-8 py-4 bg-darkBg/80 backdrop-blur-md border-b border-neonPurple z-50">
      <Link to="/" className="text-neonPurple font-orbitron text-2xl hover:text-neonBlue transition-all">
        POETICYOUNG
      </Link>

      <div className="flex gap-6 text-neonBlue font-semibold items-center">
        <Link to="/about" className="hover:text-white transition-all">About</Link>

        <a
          href="https://www.twitch.tv/poeticyoung"
          target="_blank"
          rel="noopener noreferrer"
          className="hover:text-white transition-all"
        >
          Stream
        </a>

        <Link to="/clips" className="hover:text-white transition-all">Clips</Link>

        <Link to="/poeticgang" className="hover:text-white transition-all">
          PoeticGang
        </Link>

        <Link to="/support" className="hover:text-white transition-all">Support</Link>

        {/* 🔐 admin link only visible if allowed */}
        {isAdmin && (
          <Link
            to="/admin"
            className="hover:text-neonPurple transition-all font-bold"
          >
            Admin
          </Link>
        )}

        {user ? (
          <button
            onClick={handleLogout}
            className="bg-neonBlue text-black px-4 py-2 rounded-lg font-bold hover:bg-neonPurple hover:text-white transition-all"
          >
            Log Out
          </button>
        ) : (
          <Link
            to="/login"
            className="bg-neonPurple text-white px-4 py-2 rounded-lg font-bold hover:bg-neonBlue hover:text-black transition-all"
          >
            Log In
          </Link>
        )}
      </div>
    </nav>
  );
}

