export default function LearnPage() {
    const topics = [
      { title: "Investing 101", desc: "Compound interest, risk tolerance, and asset classes." },
      { title: "Budgeting & Cashflow", desc: "Managing liquidity, emergency funds, and savings." },
      { title: "Market Instruments", desc: "Equities, bonds, mutual funds, and digital assets." },
    ];
  
    return (
      <div className="space-y-6">
        <h1 className="text-2xl font-bold text-slate-900">Financial Literacy Modules</h1>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {topics.map((t, idx) => (
            <div key={idx} className="p-6 bg-white border border-slate-200 rounded-xl shadow-sm">
              <h3 className="font-semibold text-lg text-slate-800">{t.title}</h3>
              <p className="mt-2 text-sm text-slate-600">{t.desc}</p>
            </div>
          ))}
        </div>
      </div>
    );
  }