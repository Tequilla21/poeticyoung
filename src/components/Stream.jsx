import React from "react";

export default function Stream() {
  return (
    <section className="min-h-screen bg-darkBg flex flex-col items-center justify-center text-white py-20">
      <h2 className="text-4xl font-bold mb-8 text-neonPurple">🎥 Live Stream</h2>

      {/* Twitch Embed */}
      <div className="w-full max-w-4xl aspect-video mb-8">
        <iframe
          src="https://player.twitch.tv/?channel=poeticyoung&parent=localhost"
          height="100%"
          width="100%"
          allowFullScreen={true}
          frameBorder="0"
        ></iframe>
      </div>

      <p className="text-gray-400 text-center max-w-xl">
        Follow <span className="text-neonPurple">@poeticyoung</span> on Twitch to catch all streams, IRL moments, and gaming sessions live!
      </p>
    </section>
  );
}
