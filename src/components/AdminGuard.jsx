import React, { useEffect, useState } from "react";
import { supabase } from "../supabase";
import { Navigate } from "react-router-dom";

const allowedAdmins = [
  "tequillaterry7@gmail.com",
  "dontewashington056@gmail.com",
];

export default function AdminGuard({ children }) {
  const [loading, setLoading] = useState(true);
  const [authorized, setAuthorized] = useState(false);

  useEffect(() => {
    const check = async () => {
      const { data } = await supabase.auth.getUser();
      const email = data?.user?.email;

      if (email && allowedAdmins.includes(email)) {
        setAuthorized(true);
      }

      setLoading(false);
    };

    check();
  }, []);

  if (loading) return <p className="text-white mt-20 text-center">Checking access…</p>;

  if (!authorized) return <Navigate to="/login" />;

  return <>{children}</>;
}
