"use client";

type TopTabsProps = {
  active: "overview" | "insights";
  onChange: (tab: "overview" | "insights") => void;
};

export default function TopTabs({ active, onChange }: TopTabsProps) {
  return (
    <div className="mt-8 flex items-center gap-4">
      <button
        onClick={() => onChange("overview")}
        className={`rounded-full px-6 py-3 text-xl font-medium ${
          active === "overview"
            ? "bg-[#3f362e] text-white"
            : "border border-[#5f564e] text-[#3f362e]"
        }`}
      >
        Overview
      </button>

      <button
        onClick={() => onChange("insights")}
        className={`rounded-full px-6 py-3 text-xl font-medium ${
          active === "insights"
            ? "bg-[#3f362e] text-white"
            : "border border-[#5f564e] text-[#3f362e]"
        }`}
      >
        Insights
      </button>
    </div>
  );
}