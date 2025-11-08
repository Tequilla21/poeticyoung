import React, { useState, useEffect } from "react";
import Hero from "./components/Hero";
import Stream from "./components/Stream";
import Clips from "./components/Clips";
import { supabase } from "./supabase";

export default function App() {
  const [user, setUser] = useState(null);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function getSession() {
      const { data } = await supabase.auth.getSession();
      setUser(data?.session?.user ?? null);
      setLoading(false);
    }
    getSession();

    const { data: listener } = supabase.auth.onAuthStateChange((_event, session) => {
      setUser(session?.user ?? null);
    });

    return () => listener.subscription.unsubscribe();
  }, []);

  if (loading) return <p className="text-white text-center mt-20">Loading...</p>;

  return (
    <>
      <Hero />
      <Stream />
      <Clips />
    </>
  );
}

