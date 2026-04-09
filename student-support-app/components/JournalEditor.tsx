"use client";

import { useEffect, useState } from "react";

type JournalEntry = {
  id?: number;
  title?: string;
  content: string;
};

export default function JournalEditor() {
  const [text, setText] = useState("");
  const [status, setStatus] = useState("");
  const [entries, setEntries] = useState<JournalEntry[]>([]);

  useEffect(() => {
    async function loadEntries() {
      try {
        const res = await fetch("/api/journal");
        const data = await res.json();
        setEntries(data.entries || []);
      } catch (error) {
        setStatus("Failed to load journal entries.");
      }
    }

    loadEntries();
  }, []);

  async function handleSave() {
    if (!text.trim()) return;

    setStatus("Saving...");

    try {
      const newEntry = {
        title: "New entry",
        content: text,
      };

      const res = await fetch("/api/journal", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(newEntry),
      });

      const data = await res.json();

      if (data.success) {
        setStatus("Entry saved successfully.");
        setEntries((prev) => [...prev, data.entry]);
        setText("");
      } else {
        setStatus("Failed to save entry.");
      }
    } catch (error) {
      setStatus("Something went wrong.");
    }
  }

  return (
    <div className="rounded-3xl border border-[#c9beb1] bg-white p-6">
      <h2 className="text-2xl font-semibold">Journal</h2>

      <textarea
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Write how your day went..."
        className="mt-4 h-64 w-full rounded-2xl border border-[#c9beb1] p-4 outline-none"
      />

      <button
        onClick={handleSave}
        className="mt-4 rounded-2xl bg-[#3f362e] px-5 py-3 text-white"
      >
        Save entry
      </button>

      <p className="mt-4 text-base text-[#8a7f74]">{status}</p>

      <div className="mt-8">
        <h3 className="text-xl font-semibold">Previous Entries</h3>

        <div className="mt-4 space-y-3">
          {entries.map((entry, index) => (
            <div
              key={index}
              className="rounded-2xl border border-[#e2d8cb] bg-[#faf7f2] p-4"
            >
              <p className="font-medium">{entry.title || "Untitled"}</p>
              <p className="mt-2 text-[#5f564e]">{entry.content}</p>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}