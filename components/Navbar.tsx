import Link from "next/link";

export default function Navbar() {
  return (
    <header className="border-b border-slate-200 bg-white sticky top-0 z-50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 h-16 flex items-center justify-between">
        <Link href="/" className="font-bold text-xl text-green-700 tracking-tight flex items-center gap-2">
          <span className="p-1.5 bg-green-50 rounded-lg text-green-600">📊</span>
          FinLiteracy AI
        </Link>
        <nav className="flex items-center space-x-6 text-sm font-medium text-slate-600">
          <Link href="/" className="hover:text-green-600 transition">Home</Link>
          <Link href="/learn" className="hover:text-green-600 transition">Learn</Link>
          <Link href="/markets" className="hover:text-green-600 transition">Markets</Link>
          <Link href="/advisor" className="hover:text-green-600 transition">AI Advisor</Link>
          <Link href="/health" className="px-3 py-1.5 rounded-full bg-slate-100 text-slate-700 hover:bg-green-50 hover:text-green-700 transition text-xs font-semibold">
            Status
          </Link>
        </nav>
      </div>
    </header>
  );
}