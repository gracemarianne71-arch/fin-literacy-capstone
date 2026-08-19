import Link from "next/link";

export default function HomePage() {
  return (
    <div className="space-y-6">
      <div className="p-8 bg-green-50 border border-green-100 rounded-2xl">
        <h1 className="text-3xl font-extrabold text-green-900 tracking-tight">
          Empowering Your Financial Future
        </h1>
        <p className="mt-2 text-slate-700 max-w-2xl">
          Learn the principles of investing, understand modern market dynamics, and consult our AI advisor for customized literacy insights.
        </p>
        <div className="mt-6 flex gap-4">
          <Link href="/learn" className="px-5 py-2.5 bg-green-600 text-white font-medium rounded-lg hover:bg-green-700 transition">
            Explore Modules
          </Link>
          <Link href="/advisor" className="px-5 py-2.5 bg-white border border-slate-300 text-slate-700 font-medium rounded-lg hover:bg-slate-50 transition">
            Chat with AI!
          </Link>
        </div>
      </div>
    </div>
  );
}