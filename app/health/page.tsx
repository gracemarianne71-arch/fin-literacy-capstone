async function getHealthStatus() {
    // Simulating an external API / database health fetch
    const res = await fetch("https://jsonplaceholder.typicode.com/todos/1", {
      cache: "no-store", // Ensures dynamic server-side fetching on every request
    });
    
    if (!res.ok) {
      throw new Error("Failed to fetch system status");
    }
    
    return res.json();
  }
  
  export default async function HealthCheckPage() {
    const data = await getHealthStatus();
    const timestamp = new Date().toISOString();
    const environment = process.env.NEXT_PUBLIC_APP_ENV || "development";
  
    return (
      <div className="max-w-2xl mx-auto space-y-6">
        <div className="flex items-center justify-between">
          <h1 className="text-2xl font-bold text-slate-900">System Health Check</h1>
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-green-100 text-green-800">
            <span className="w-2 h-2 rounded-full bg-green-500 animate-pulse"></span>
            Operational
          </span>
        </div>
  
        <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm space-y-4">
          <div className="grid grid-cols-2 gap-4 text-sm">
            <div>
              <p className="text-slate-500">Environment</p>
              <p className="font-semibold text-slate-800 uppercase">{environment}</p>
            </div>
            <div>
              <p className="text-slate-500">Timestamp</p>
              <p className="font-mono text-xs text-slate-800 mt-1">{timestamp}</p>
            </div>
          </div>
  
          <hr className="border-slate-100" />
  
          <div>
            <p className="text-sm font-semibold text-slate-700 mb-2">Live Fetched API Payload:</p>
            <pre className="p-3 bg-slate-900 text-green-400 rounded-lg text-xs font-mono overflow-x-auto">
              {JSON.stringify(data, null, 2)}
            </pre>
          </div>
        </div>
      </div>
    );
  }