import Link from "next/link";

const studentNav = [
  { href: "/student-app/chat", label: "Chat" },
  { href: "/student-app/mood", label: "Mood Check-in" },
  { href: "/student-app/journal", label: "Journal" },
];

export default function StudentSidebar() {
  return (
    <aside className="w-[220px] border-r border-[#d8cec2] bg-[#f1e8db] p-6">
      <h2 className="text-2xl font-semibold">Student App</h2>

      <div className="mt-6 space-y-3">
        {studentNav.map((item) => (
          <Link
            key={item.href}
            href={item.href}
            className="block rounded-2xl bg-white px-4 py-3 hover:bg-[#fff8ef]"
          >
            {item.label}
          </Link>
        ))}
      </div>
    </aside>
  );
}