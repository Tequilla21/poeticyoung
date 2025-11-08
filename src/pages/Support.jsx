import React, { useState, useEffect } from "react";
import { FaCopy } from "react-icons/fa";
import confetti from "canvas-confetti";

export default function Support() {
  const methods = [
    {
      name: "CashApp",
      handle: "$poeticyoung",
      img: "/qr-cashapp.png",
    },
    {
      name: "Venmo",
      handle: "@poeticVenmo",
      img: "/qr-venmo.png",
    },
    {
      name: "PayPal",
      handle: "paypal.me/poetic",
      img: "/qr-paypal.png",
    },
  ];

  const [index, setIndex] = useState(0);
  const [goal, setGoal] = useState(500);
  const [current, setCurrent] = useState(120);

  const [names, setNames] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("supporters")) || [];
    } catch {
      return [];
    }
  });

  // ✅ Auto-rotate slider every 4s
  useEffect(() => {
    const timer = setInterval(() => {
      setIndex((i) => (i + 1) % methods.length);
    }, 4000);

    return () => clearInterval(timer);
  }, []);

  // ✅ save supporter
  const addSupporter = (name) => {
    if (!name.trim()) return;
    const updated = [...names, name];
    setNames(updated);
    localStorage.setItem("supporters", JSON.stringify(updated));
  };

  const copyToClipboard = (text) => {
    navigator.clipboard.writeText(text);

    confetti({
      particleCount: 120,
      spread: 60,
      origin: { y: 0.7 },
      colors: ["#8A2BE2", "#00FFFF", "#FFFFFF"],
    });

    alert(`Copied: ${text}`);
  };

  const active = methods[index];
  const pct = Math.min(100, Math.round((current / goal) * 100));

  return (
    <main className="min-h-screen bg-darkBg text-white px-6 py-20 flex flex-col items-center">
      <h1 className="text-5xl font-bold text-neonPurple mb-6 text-center">
        Support the WRLD 💜
      </h1>

      {/* ✅ GOAL TRACKER */}
      <div className="w-full max-w-xl mb-10">
        <p className="text-center text-gray-300 mb-2">
          Donation Goal: <span className="text-neonPurple font-bold">${goal}</span>
        </p>

        <div className="w-full bg-gray-700 h-4 rounded-xl overflow-hidden">
          <div
            style={{ width: `${pct}%` }}
            className="h-4 bg-neonBlue transition-all"
          ></div>
        </div>

        <p className="text-center mt-2 text-neonBlue font-bold">
          ${current} raised ({pct}%)
        </p>
      </div>

      {/* ✅ QR SLIDER BLOCK */}
      <div className="bg-[#111] p-6 rounded-xl border border-neonPurple shadow-lg text-center max-w-md">
        <h2 className="text-3xl font-bold text-neonBlue mb-4">{active.name}</h2>

        <img
          src={active.img}
          alt={active.name}
          className="w-64 h-64 mx-auto border border-gray-700 rounded-lg"
        />

        <div className="flex items-center justify-center gap-3 mt-4 text-lg">
          <span className="text-neonPurple font-semibold">{active.handle}</span>
          <FaCopy
            className="cursor-pointer hover:text-neonBlue"
            onClick={() => copyToClipboard(active.handle)}
          />
        </div>

        {/* arrows */}
        <div className="flex justify-between mt-6">
          <button
            onClick={() => setIndex((i) => (i - 1 + methods.length) % methods.length)}
            className="px-4 py-2 rounded-lg bg-darkBg border border-gray-500 hover:border-neonPurple transition"
          >
            ◀
          </button>
          <button
            onClick={() => setIndex((i) => (i + 1) % methods.length)}
            className="px-4 py-2 rounded-lg bg-darkBg border border-gray-500 hover:border-neonPurple transition"
          >
            ▶
          </button>
        </div>
      </div>

      {/* ✅ ADD NAME */}
      <div className="mt-10 w-full max-w-md text-center">
        <h3 className="text-xl font-bold text-neonPurple mb-3">
          Drop Your Name After Donating 🔥
        </h3>

        <SupporterForm addSupporter={addSupporter} />
      </div>

      {/* ✅ SUPPORTERS WALL */}
      <div className="mt-10 w-full max-w-lg text-center">
        <h3 className="text-2xl font-bold text-neonBlue mb-4">
          Supporter Wall 💜
        </h3>

        {names.length === 0 ? (
          <p className="text-gray-500">No supporters yet… 👀</p>
        ) : (
          <div className="grid grid-cols-2 gap-3">
            {names.map((name, i) => (
              <div
                key={i}
                className="bg-[#111] border border-gray-700 rounded-lg p-3 text-neonPurple font-semibold"
              >
                {name}
              </div>
            ))}
          </div>
        )}
      </div>

      {/* ✅ SHOP SNEAK PEEK */}
      <div className="mt-16 bg-[#111] border border-neonPurple p-6 max-w-xl rounded-xl text-center shadow-lg">
        <h3 className="text-3xl font-bold text-neonBlue mb-3">
          Merch Sneak Peek 👀
        </h3>
        <p className="text-gray-300 mb-4">
          The WRLD drip on the way…  
        </p>
        <div className="bg-gray-800 h-52 rounded-lg flex items-center justify-center text-gray-500">
          Coming Soon…
        </div>
      </div>
    </main>
  );
}

/* ✅ Separated supporter form */
function SupporterForm({ addSupporter }) {
  const [name, setName] = useState("");

  const submit = () => {
    addSupporter(name);
    setName("");
  };

  return (
    <div className="flex justify-center gap-3">
      <input
        type="text"
        placeholder="Your name"
        className="p-2 rounded text-black w-48"
        value={name}
        onChange={(e) => setName(e.target.value)}
      />
      <button
        onClick={submit}
        className="bg-neonPurple px-4 py-2 rounded-lg font-bold hover:bg-neonBlue hover:text-black transition"
      >
        Submit
      </button>
    </div>
  );
}
