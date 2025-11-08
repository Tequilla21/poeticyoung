import React from "react";

export default function About() {
  return (
    <main className="min-h-screen bg-darkBg text-white px-6 py-24 space-y-24">

      {/* ✅ Hero */}
      <section className="text-center">
        <h1 className="text-6xl font-extrabold text-neonPurple drop-shadow-[0_0_20px_#b84eff]">
          About PoeticYoung
        </h1>
        <p className="text-gray-300 mt-4 max-w-2xl mx-auto text-lg">
          The WRLD isn’t just music — it’s energy, community, and purpose.
        </p>
      </section>

      {/* ✅ Who is PoeticYoung? */}
      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold text-neonBlue">Who is PoeticYoung?</h2>
        <p className="text-gray-300 leading-relaxed">
          PoeticYoung is an Atlanta-based creative who blends storytelling,
          vulnerability, and raw energy to craft a world where music connects
          deeply with everyday life. His vision pushes past sound — it’s about
          community, healing, and evolving together.
        </p>
      </section>

      {/* ✅ Mission */}
      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold text-neonBlue">Mission</h2>
        <p className="text-gray-300 leading-relaxed">
          To build a community-driven universe — where fans are family,
          creativity is spiritual, and every voice matters. The mission is to
          empower people to express themselves, find healing, and celebrate who
          they are.
        </p>
      </section>

      {/* ✅ Origin Story */}
      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold text-neonBlue">Origin Story</h2>
        <p className="text-gray-300 leading-relaxed">
          PoeticYoung started as a kid with a story to tell. Through struggle,
          growth, and self-discovery, he crafted his voice and vision. From
          recording early tracks to performing for growing crowds — every moment
          became a chapter in this WRLD.
        </p>
      </section>

      {/* ✅ Meet the Team */}
      <section className="max-w-5xl mx-auto space-y-6">
        <h2 className="text-4xl font-bold text-neonBlue">Meet the Team</h2>

        <p className="text-gray-300">
          These are the people behind the scenes — shaping the WRLD.
        </p>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">

          {[...Array(8)].map((_, i) => (
            <div
              key={i}
              className="bg-[#111] border border-gray-700 rounded-xl p-6 flex flex-col items-center"
            >
              {/* Placeholder image circle */}
              <div className="w-24 h-24 bg-darkBg border border-neonPurple rounded-full mb-4" />
              <h3 className="font-bold text-xl text-neonPurple">Team Member {i + 1}</h3>
              <p className="text-gray-400 text-center mt-2 text-sm">Role TBD</p>
            </div>
          ))}

        </div>
      </section>

      {/* ✅ Brand Values */}
      <section className="max-w-4xl mx-auto space-y-6">
        <h2 className="text-4xl font-bold text-neonBlue">Brand Values</h2>

        <ul className="list-disc list-inside text-gray-300 space-y-3">
          <li>Authenticity — be real, be raw</li>
          <li>Community — fans are family</li>
          <li>Growth — we evolve together</li>
          <li>Creativity — express without limits</li>
          <li>Resilience — rise through adversity</li>
        </ul>
      </section>

      {/* ✅ Achievements */}
      <section className="max-w-4xl mx-auto space-y-4">
        <h2 className="text-4xl font-bold text-neonBlue">Achievements</h2>
        <ul className="list-disc list-inside text-gray-300 space-y-2">
          <li>Multiple independent releases</li>
          <li>Built a growing streaming + social community</li>
          <li>Live performances across ATL</li>
          <li>Brand + universe development</li>
        </ul>
      </section>

      {/* ✅ Message from Poetic */}
      <section className="max-w-4xl mx-auto text-center space-y-6 bg-[#111] border border-neonPurple p-8 rounded-2xl">
        <h2 className="text-4xl font-bold text-neonPurple">Message from Poetic</h2>
        <p className="text-gray-300 leading-relaxed text-lg">
          “The WRLD is ours — not just mine. Every song, stream, and moment is a
          step toward something greater. Thank you for believing. Let’s build
          the future together.”
        </p>
      </section>

      {/* ✅ CTA */}
      <section className="text-center">
        <a
          href="https://www.twitch.tv/poeticyoung"
          target="_blank"
          rel="noopener noreferrer"
        >
          <button className="bg-neonPurple px-10 py-4 text-lg font-bold rounded-xl hover:bg-neonBlue hover:text-black transition shadow-[0_0_20px_#b84eff]">
            Join the WRLD
          </button>
        </a>
      </section>

    </main>
  );
}

