import React, { useState, useEffect } from "react";
import { supabase } from "../supabase";

export default function Clips() {
  const [clips, setClips] = useState([]);
  const [uploading, setUploading] = useState(false);
  const [user, setUser] = useState(null);

  // ✅ only these two accounts can upload
  const allowedUploaders = [
    "tequillaterry7@gmail.com",
    "dontewashington056@gmail.com",
  ];

  // 🔹 Get the current user
  useEffect(() => {
    const getUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
    };
    getUser();
  }, []);

  // 🔹 Fetch all clips from Supabase bucket
  const fetchClips = async () => {
    const { data, error } = await supabase.storage.from("clips").list("", {
      limit: 100,
      offset: 0,
      sortBy: { column: "created_at", order: "desc" },
    });

    if (error) {
      console.error("Error fetching clips:", error);
      return;
    }

    const urls = data.map((file) => {
      const { data: publicData } = supabase.storage
        .from("clips")
        .getPublicUrl(file.name);
      return { name: file.name, url: publicData.publicUrl };
    });

    setClips(urls);
  };

  // 🔹 Handle upload
  const handleUpload = async (e) => {
    const files = Array.from(e.target.files);

    for (const file of files) {
      setUploading(true);
      const fileName = `${Date.now()}-${file.name}`;

      const { error } = await supabase.storage.from("clips").upload(fileName, file);

      if (error) {
        console.error("Upload error:", error);
        setUploading(false);
        return;
      }

      const { data: urlData } = supabase.storage
        .from("clips")
        .getPublicUrl(fileName);

      setClips((prev) => [...prev, { name: file.name, url: urlData.publicUrl }]);
      setUploading(false);
    }
  };

  useEffect(() => {
    fetchClips();
  }, []);

  // 🧠 check if user is allowed
  const canUpload = user && allowedUploaders.includes(user.email);

  return (
    <section
      id="clips"
      className="min-h-screen bg-darkBg text-white flex flex-col items-center py-20"
    >
      <h2 className="text-4xl font-bold mb-6 text-neonPurple">🎬 Poetic Clips</h2>

      {/* 🔐 only show upload if allowed */}
      {canUpload ? (
        <label className="cursor-pointer bg-neonBlue text-black font-semibold px-6 py-3 rounded-lg hover:bg-neonPurple hover:text-white transition mb-8">
          {uploading ? "Uploading..." : "Upload Clip"}
          <input
            type="file"
            accept="video/mp4,video/mov"
            multiple
            className="hidden"
            onChange={handleUpload}
          />
        </label>
      ) : user ? (
        <p className="text-gray-400 mb-6">
          👀 You’re signed in, but you don’t have upload permissions.
        </p>
      ) : null}

      {/* 🎥 all clips */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 px-6 w-full max-w-6xl">
        {clips.length === 0 ? (
          <p className="text-gray-400 text-center col-span-full">
            No clips uploaded yet 😴
          </p>
        ) : (
          clips.map((clip, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden shadow-lg border border-gray-700 bg-[#111]"
            >
              <video controls src={clip.url} className="w-full h-64 object-cover" />
              <p className="p-3 text-center text-gray-300">{clip.name}</p>
            </div>
          ))
        )}
      </div>
    </section>
  );
}
