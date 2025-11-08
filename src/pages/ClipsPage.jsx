import React, { useState, useEffect } from "react";
import { supabase } from "../supabase";

export default function ClipsPage() {
  const [clips, setClips] = useState([]);
  const [loading, setLoading] = useState(true);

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

  useEffect(() => {
    fetchClips().finally(() => setLoading(false));
  }, []);

  if (loading)
    return (
      <main className="min-h-screen bg-darkBg text-white flex items-center justify-center">
        <p className="text-gray-400">Loading...</p>
      </main>
    );

  return (
    <main className="min-h-screen bg-darkBg text-white px-6 py-20">
      <h1 className="text-5xl font-bold text-neonPurple text-center mb-10">
        🎬 Poetic Clips
      </h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6 w-full max-w-6xl mx-auto">
        {clips.length === 0 ? (
          <p className="text-gray-400 text-center">No clips yet 😴</p>
        ) : (
          clips.map((clip, idx) => (
            <div
              key={idx}
              className="rounded-xl overflow-hidden shadow-lg border border-gray-700 bg-[#111]"
            >
              <video
                controls
                src={clip.url}
                className="w-full h-64 object-cover"
              ></video>
              <p className="p-3 text-center text-gray-300">{clip.name}</p>
            </div>
          ))
        )}
      </div>
    </main>
  );
}
