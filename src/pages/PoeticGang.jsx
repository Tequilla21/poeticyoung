import React, { useState, useEffect } from "react";
import { supabase } from "../supabase";
import {
  FaTiktok,
  FaDiscord,
  FaKickstarterK,
  FaYoutube,
  FaInstagram,
} from "react-icons/fa6";

export default function PoeticGang() {
  const [polls, setPolls] = useState([]);
  const [newPoll, setNewPoll] = useState("");
  const [options, setOptions] = useState(["", ""]);
  const [expiresAt, setExpiresAt] = useState("");
  const [user, setUser] = useState(null);

  // ✅ store votes → { pollId: selectedIndex }
  const [voted, setVoted] = useState(() => {
    try {
      return JSON.parse(localStorage.getItem("poeticPollVotes")) || {};
    } catch {
      return {};
    }
  });

  // ✅ Load user
  useEffect(() => {
    const loadUser = async () => {
      const { data } = await supabase.auth.getUser();
      setUser(data?.user ?? null);
    };
    loadUser();
  }, []);

  // ✅ Fetch polls
  const fetchPolls = async () => {
    const { data, error } = await supabase
      .from("polls")
      .select("*")
      .order("created_at", { ascending: false });

    if (!error) setPolls(data);
    else console.error(error);
  };

  useEffect(() => {
    fetchPolls();
  }, []);

  // ✅ Admin creation
  const admins = ["tequillaterry7@gmail.com", "dontewashington056@gmail.com"];
  const isAdmin = user?.email && admins.includes(user.email);

  const createPoll = async () => {
    if (!newPoll.trim() || options.some((o) => !o.trim()))
      return alert("Poll + options required");

    const insert = {
      question: newPoll.trim(),
      options: options.map((o) => ({ text: o, votes: 0 })),
      expires_at: expiresAt || null,
      voters: [],
    };

    const { error } = await supabase.from("polls").insert([insert]);
    if (error) console.error(error);
    else {
      setNewPoll("");
      setOptions(["", ""]);
      setExpiresAt("");
      fetchPolls();
    }
  };

  // ✅ Voting
  const handleVote = async (poll, optionIndex) => {
    if (poll.expires_at && new Date() > new Date(poll.expires_at))
      return alert("Poll expired 💀");

    if (voted[poll.id] !== undefined) return alert("You already voted!");

    const updated = [...poll.options];
    updated[optionIndex].votes++;

    const { error } = await supabase
      .from("polls")
      .update({ options: updated })
      .eq("id", poll.id);

    if (!error) {
      const newVotes = { ...voted, [poll.id]: optionIndex };
      setVoted(newVotes);
      localStorage.setItem("poeticPollVotes", JSON.stringify(newVotes));
      fetchPolls();
    }
  };

  const getPercent = (poll, count) => {
    const total = poll.options.reduce((sum, o) => sum + o.votes, 0);
    if (total === 0) return "0%";
    return Math.round((count / total) * 100) + "%";
  };

  return (
    <main className="min-h-screen bg-darkBg text-white px-6 py-20">

      <section className="text-center mb-12">
        <h1 className="text-5xl font-bold text-neonPurple">POETICGANG 💜</h1>
        <p className="text-gray-400 mt-2">
          Welcome to the family — where fans become part of the legacy.
        </p>
      </section>

      {/* ✅ CREATE POLL — admin only */}
      {isAdmin && (
        <div className="bg-[#111] p-6 rounded-xl border border-neonPurple max-w-xl mx-auto mb-12">
          <h3 className="text-2xl font-semibold text-neonBlue mb-4">Create New Poll</h3>

          <input
            type="text"
            placeholder="What's the question?"
            value={newPoll}
            onChange={(e) => setNewPoll(e.target.value)}
            className="w-full p-2 rounded mb-3 text-black"
          />

          {options.map((opt, idx) => (
            <input
              key={idx}
              type="text"
              placeholder={`Option ${idx + 1}`}
              value={opt}
              onChange={(e) => {
                const copy = [...options];
                copy[idx] = e.target.value;
                setOptions(copy);
              }}
              className="w-full p-2 rounded mb-2 text-black"
            />
          ))}

          <button
            onClick={() => setOptions([...options, ""])}
            className="text-sm text-gray-300 hover:text-neonBlue"
          >
            + Add option
          </button>

          <input
            type="datetime-local"
            value={expiresAt}
            onChange={(e) => setExpiresAt(e.target.value)}
            className="w-full p-2 rounded mt-3 text-black"
          />

          <button
            onClick={createPoll}
            className="w-full bg-neonPurple mt-4 py-2 rounded font-bold hover:bg-neonBlue hover:text-black"
          >
            Post Poll
          </button>
        </div>
      )}

      {/* ✅ POLLS */}
      <div className="max-w-3xl mx-auto space-y-8">
        {polls.length === 0 ? (
          <p className="text-gray-500 text-center">No polls yet 😴</p>
        ) : (
          polls.map((poll) => {
            const isExpired =
              poll.expires_at && new Date() > new Date(poll.expires_at);

            return (
              <div key={poll.id} className="bg-[#111] p-6 rounded-xl border border-gray-700 shadow-md">
                <h3 className="text-xl font-semibold text-neonBlue mb-4">
                  {poll.question}
                </h3>

                {isExpired && (
                  <p className="text-red-400 font-semibold mb-2">
                    Poll closed ❌
                  </p>
                )}

                {poll.options.map((opt, idx) => {
                  const choice = voted[poll.id];
                  const highlight = choice === idx;

                  return (
                    <button
                      key={idx}
                      onClick={() => handleVote(poll, idx)}
                      disabled={isExpired || choice !== undefined}
                      className={`w-full text-left px-4 py-2 mb-2 border rounded-lg transition
                      ${
                        highlight
                          ? "border-neonPurple bg-[#292040]"
                          : "border-gray-600 bg-darkBg"
                      }
                      hover:border-neonPurple`}
                    >
                      {opt.text} —{" "}
                      <span className="text-neonBlue">
                        {getPercent(poll, opt.votes)} ({opt.votes})
                      </span>
                    </button>
                  );
                })}

                {voted[poll.id] !== undefined && (
                  <p className="mt-2 text-sm text-gray-300">
                    ✅ You voted for:{" "}
                    <span className="text-neonPurple font-bold">
                      {poll.options[voted[poll.id]]?.text}
                    </span>
                  </p>
                )}
              </div>
            );
          })
        )}
      </div>

      {/* ✅ SOCIALS */}
      <div className="mt-16 flex flex-wrap justify-center gap-8 text-4xl">
        <a href="https://tiktok.com" target="_blank"><FaTiktok className="hover:text-neonPurple transition" /></a>
        <a href="https://discord.com" target="_blank"><FaDiscord className="hover:text-neonPurple transition" /></a>
        <a href="https://kick.com" target="_blank"><FaKickstarterK className="hover:text-neonPurple transition" /></a>
        <a href="https://youtube.com" target="_blank"><FaYoutube className="hover:text-neonPurple transition" /></a>
        <a href="https://instagram.com" target="_blank"><FaInstagram className="hover:text-neonPurple transition" /></a>
      </div>
    </main>
  );
}
