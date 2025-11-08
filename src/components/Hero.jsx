import { motion } from "framer-motion";
import avatar from "../assets/PoeticYoungProfile.png"; // make sure this file is in /src/assets/

export default function Hero() {
  return (
    <section className="min-h-screen flex flex-col items-center justify-center text-center pt-20">
      <motion.img
        src={avatar}
        alt="PoeticYoung"
        className="w-48 md:w-64 rounded-full mb-6 border-4 border-neonPurple shadow-[0_0_30px_#b84eff]"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1 }}
      />
      <h1 className="text-4xl md:text-6xl font-orbitron text-neonPurple mb-3">
        POETICYOUNG
      </h1>
      <p className="text-lg md:text-xl text-neonBlue mb-8">
        Streaming Chaos. Creating Vibes. 💫
      </p>
      <div className="flex gap-6">
        <a
          href="https://twitch.tv/PoeticYoung"
          className="bg-neonPurple text-black font-bold py-3 px-6 rounded-md hover:scale-105 transition-transform"
        >
          🎥 Watch Live
        </a>
        <a
          href="#socials"
          className="border border-neonBlue text-neonBlue py-3 px-6 rounded-md hover:bg-neonBlue hover:text-black transition-all"
        >
          🔥 Join the Gang
        </a>
      </div>
    </section>
  );
}
