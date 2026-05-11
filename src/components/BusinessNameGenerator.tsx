"use client";

import { useState } from "react";

const prefixes = [
  "Next",
  "Smart",
  "Future",
  "Prime",
  "Ultra",
  "Nova",
  "Bright",
  "Quantum",
  "Creative",
  "Vision",
];

const suffixes = [
  "Labs",
  "Solutions",
  "Studio",
  "Works",
  "Hub",
  "Tech",
  "Media",
  "Systems",
  "Zone",
  "Agency",
];

export default function BusinessNameGenerator() {

  const [niche, setNiche] = useState("");
  const [names, setNames] = useState<string[]>([]);

  const generateNames = () => {

    if (!niche) return;

    const generatedNames = Array.from({ length: 12 }, () => {

      const randomPrefix =
        prefixes[Math.floor(Math.random() * prefixes.length)];

      const randomSuffix =
        suffixes[Math.floor(Math.random() * suffixes.length)];

      return `${randomPrefix} ${niche} ${randomSuffix}`;
    });

    setNames(generatedNames);
  };

  return (
    <div className="bg-slate-900 w-full max-w-2xl p-8 rounded-3xl shadow-2xl">

      <h1 className="text-4xl font-bold text-white text-center mb-3">
        Business Name Generator
      </h1>

      <p className="text-slate-400 text-center mb-8">
        Enter your niche and generate startup name ideas
      </p>

      {/* Input */}
      <div className="flex flex-col md:flex-row gap-4 mb-8">

        <input
          type="text"
          placeholder="e.g AI, Fitness, Marketing"
          value={niche}
          onChange={(e) => setNiche(e.target.value)}
          className="flex-1 p-4 rounded-xl bg-slate-800 text-white outline-none border border-slate-700"
        />

        <button
          onClick={generateNames}
          className="bg-cyan-500 hover:bg-cyan-600 transition px-6 py-4 rounded-xl text-white font-semibold"
        >
          Generate
        </button>

      </div>

      {/* Results */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">

        {names.map((name, index) => (
          <div
            key={index}
            className="bg-slate-800 border border-slate-700 p-4 rounded-xl text-white hover:scale-105 transition"
          >
            {name}
          </div>
        ))}

      </div>

    </div>
  );
}