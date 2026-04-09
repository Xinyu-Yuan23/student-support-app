"use client";

import { useEffect, useState } from "react";
import Sidebar from "@/components/Sidebar";
import MetricCard from "@/components/MetricCard";
import SectionTitle from "@/components/SectionTitle";
import TopTabs from "@/components/TopTabs";

type MetricCardType = {
  title: string;
  value: string;
};

type MetricsResponse = {
  usageCards: MetricCardType[];
  severeCards: MetricCardType[];
  chatCards: MetricCardType[];
};

export default function DashboardPage() {
  const [activeTab, setActiveTab] = useState<"overview" | "insights">("overview");
  const [usageCards, setUsageCards] = useState<MetricCardType[]>([]);
  const [severeCards, setSevereCards] = useState<MetricCardType[]>([]);
  const [chatCards, setChatCards] = useState<MetricCardType[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    async function loadMetrics() {
      try {
        setLoading(true);
        setError("");

        const res = await fetch("/api/metrics");
        const data: MetricsResponse = await res.json();

        setUsageCards(data.usageCards || []);
        setSevereCards(data.severeCards || []);
        setChatCards(data.chatCards || []);
      } catch (error) {
        setError("Failed to load dashboard metrics.");
      } finally {
        setLoading(false);
      }
    }

    loadMetrics();
  }, []);

  return (
    <main className="min-h-screen bg-[#f4ede4] text-[#1e1b18]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 px-10 py-10">
          <div className="mx-auto max-w-[1450px]">
            <h1 className="text-5xl font-semibold tracking-tight">
              Alongside Demo School
            </h1>

            <TopTabs active={activeTab} onChange={setActiveTab} />

            <p className="mt-8 text-2xl text-[#6d655c]">Data refreshes every hour</p>

            {loading ? (
              <section className="mt-14 rounded-3xl border border-[#c9beb1] bg-white p-8">
                <p className="text-xl text-[#6d655c]">Loading dashboard data...</p>
              </section>
            ) : error ? (
              <section className="mt-14 rounded-3xl border border-[#c9beb1] bg-white p-8">
                <p className="text-xl text-red-600">{error}</p>
              </section>
            ) : activeTab === "overview" ? (
              <>
                <section className="mt-14">
                  <SectionTitle title="Alongside Usage" />
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {usageCards.map((card) => (
                      <MetricCard key={card.title} title={card.title} value={card.value} />
                    ))}
                  </div>
                </section>

                <section className="mt-14">
                  <SectionTitle title="Severe Issues Reported" />
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-4">
                    {severeCards.map((card) => (
                      <MetricCard key={card.title} title={card.title} value={card.value} />
                    ))}
                  </div>
                </section>

                <section className="mt-14">
                  <SectionTitle title="Chat metrics" />
                  <div className="mt-6 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
                    {chatCards.map((card) => (
                      <MetricCard key={card.title} title={card.title} value={card.value} />
                    ))}
                  </div>
                </section>
              </>
            ) : (
              <section className="mt-14 rounded-3xl border border-[#c9beb1] bg-white p-8">
                <h2 className="text-3xl font-semibold">Insights</h2>
                <p className="mt-4 text-xl text-[#6d655c]">
                  This area can show charts, trends, and weekly comparisons later.
                </p>
              </section>
            )}
          </div>
        </section>
      </div>
    </main>
  );
}