"use client";

import { useEffect, useState } from "react";

export default function MoodSelector() {
  const [moods, setMoods] = useState<string[]>([]);
  const [selected, setSelected] = useState("");
  const [status, setStatus] = useState("");

  useEffect(() => {
    async function loadMoods() {
      try {
        const res = await fetch("/api/mood");
        const data = await res.json();
        setMoods(data.moods || []);
      } catch (error) {
        setStatus("Failed to load moods.");
      }
    }

    loadMoods();
  }, []);

  async function handleSelectMood(mood: string) {
    setSelected(mood);
    setStatus("Saving...");

    try {
      const res = await fetch("/api/mood", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify({ mood }),
      });

      const data = await res.json();

      if (data.success) {
        setStatus(`Saved mood: ${data.savedMood}`);
      } else {
        setStatus("Failed to save mood.");
      }
    } catch (error) {
      setStatus("Something went wrong.");
    }
  }

  return (
    <div className="rounded-3xl border border-[#c9beb1] bg-white p-6">
      <h2 className="text-2xl font-semibold">How are you feeling today?</h2>

      <div className="mt-6 flex flex-wrap gap-3">
        {moods.map((mood) => (
          <button
            key={mood}
            onClick={() => handleSelectMood(mood)}
            className={`rounded-full px-5 py-3 ${
              selected === mood
                ? "bg-[#3f362e] text-white"
                : "border border-[#5f564e] text-[#3f362e]"
            }`}
          >
            {mood}
          </button>
        ))}
      </div>

      <p className="mt-6 text-lg text-[#6d655c]">
        Selected mood: {selected || "None"}
      </p>

      <p className="mt-2 text-base text-[#8a7f74]">{status}</p>
    </div>
  );
}