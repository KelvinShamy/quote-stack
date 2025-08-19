import Image from "next/image";
import Link from "next/link";
import QuotesBoard from "./components/QuotesBoard";

export default function Home() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-slate-50 to-white dark:from-slate-900 dark:to-slate-950">
      <div className="mx-auto max-w-3xl px-4 py-6">
        <header className="mb-8 flex flex-col items-center">
          <Image
            className="dark:invert mb-2"
            src="/next.svg"
            alt="Next.js logo"
            width={180}
            height={40}
          />
          <h1 className="text-5xl font-bold tracking-tight text-slate-900 dark:text-slate-100">
            Quote Stack
          </h1>
          <p className="mt-2 text-slate-600 dark:text-slate-300">
            Minimalist Next.js app (TS, App Router) with a small quotes API.
          </p>
        </header>
        <section className="rounded-xl border border-slate-200 bg-white/70 p-5 shadow-sm backdrop-blur dark:border-slate-800 dark:bg-slate-900/60">
          <QuotesBoard />
        </section>
        <div className="mt-8">
          <Link
            href="/status/time"
            className="inline-flex items-center gap-1 rounded-lg border border-slate-300 px-3 py-2 text-sm font-medium text-slate-700 transition hover:border-slate-400 hover:bg-slate-100 dark:border-slate-700 dark:text-slate-200 dark:hover:bg-slate-800"
          >
            See Server-rendered time →
          </Link>
        </div>
      </div>
    </main>
  );
};
