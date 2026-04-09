import Sidebar from "@/components/Sidebar";

const resources = [
  { id: 1, title: "Managing Stress", type: "Guide" },
  { id: 2, title: "Breathing Exercise", type: "Activity" },
  { id: 3, title: "Sleep Hygiene", type: "Video" },
];

export default function ResourcesPage() {
  return (
    <main className="min-h-screen bg-[#f4ede4]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 px-10 py-10">
          <h1 className="text-5xl font-semibold">Resources</h1>

          <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
            {resources.map((resource) => (
              <div
                key={resource.id}
                className="rounded-3xl border border-[#c9beb1] bg-white p-6"
              >
                <h2 className="text-2xl font-semibold">{resource.title}</h2>
                <p className="mt-3 text-[#6d655c]">Type: {resource.type}</p>
                <button className="mt-5 rounded-2xl bg-[#3f362e] px-4 py-2 text-white">
                  Open
                </button>
              </div>
            ))}
          </div>
        </section>
      </div>
    </main>
  );
}