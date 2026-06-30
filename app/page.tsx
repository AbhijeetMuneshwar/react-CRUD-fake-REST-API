import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen items-center justify-center bg-slate-950 px-6 py-16 text-slate-100">
      <div className="w-full max-w-xl rounded-3xl border border-white/10 bg-white/10 p-8 shadow-2xl shadow-black/30 backdrop-blur sm:p-10">
        <h1 className="mt-3 text-3xl font-semibold sm:text-4xl">
          Welcome to your dashboard experience.
        </h1>
        <Link
          href="/login"
          className="mt-8 inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-400"
        >
          Go to login
        </Link>
      </div>
    </main>
  );
}
