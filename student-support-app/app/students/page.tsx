import Sidebar from "@/components/Sidebar";

const students = [
  { id: 1, name: "Emma Johnson", grade: "Year 10", status: "Active" },
  { id: 2, name: "Noah Smith", grade: "Year 9", status: "Needs Review" },
  { id: 3, name: "Olivia Brown", grade: "Year 11", status: "Active" },
];

export default function StudentsPage() {
  return (
    <main className="min-h-screen bg-[#f4ede4]">
      <div className="flex min-h-screen">
        <Sidebar />

        <section className="flex-1 px-10 py-10">
          <h1 className="text-5xl font-semibold">Students</h1>

          <div className="mt-8 rounded-3xl border border-[#c9beb1] bg-white p-6">
            <div className="grid grid-cols-3 gap-4 border-b border-[#e5ddd2] pb-4 text-lg font-semibold">
              <div>Name</div>
              <div>Grade</div>
              <div>Status</div>
            </div>

            <div className="mt-4 space-y-4">
              {students.map((student) => (
                <div
                  key={student.id}
                  className="grid grid-cols-3 gap-4 rounded-2xl bg-[#faf7f2] p-4"
                >
                  <div>{student.name}</div>
                  <div>{student.grade}</div>
                  <div>{student.status}</div>
                </div>
              ))}
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}