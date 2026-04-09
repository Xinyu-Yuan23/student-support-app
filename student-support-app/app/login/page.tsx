import Link from "next/link";

export default function LoginPage() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-[#f4ede4] px-4">
      <div className="w-full max-w-md rounded-3xl border border-[#d8cec2] bg-white p-8 shadow-sm">
        <h1 className="text-4xl font-semibold">Welcome back</h1>
        <p className="mt-3 text-[#6d655c]">Sign in to Student Support App</p>

        <div className="mt-8 space-y-4">
          <input
            type="email"
            placeholder="Email"
            className="w-full rounded-2xl border border-[#c9beb1] px-4 py-3 outline-none"
          />
          <input
            type="password"
            placeholder="Password"
            className="w-full rounded-2xl border border-[#c9beb1] px-4 py-3 outline-none"
          />
          <Link
            href="/dashboard"
            className="block rounded-2xl bg-[#3f362e] px-5 py-3 text-center text-white"
          >
            Sign in
          </Link>
        </div>
      </div>
    </main>
  );
}