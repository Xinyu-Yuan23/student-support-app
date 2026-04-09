import StudentSidebar from "@/components/StudentSidebar";

export default function StudentAppLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <main className="min-h-screen bg-[#f4ede4]">
      <div className="flex min-h-screen">
        <StudentSidebar />
        <section className="flex-1 px-10 py-10">{children}</section>
      </div>
    </main>
  );
}