export default function Layout({ children }) {
  return (
    <div className="min-h-screen bg-slate-100">
      <header className="border-b border-gray-200 bg-white shadow-sm">
        <div className="mx-auto max-w-7xl px-4 py-4">
          <h1 className="text-xl font-bold text-gray-900">Economy Dashboard</h1>
          <p className="text-sm text-gray-500">Macro economic indicators & financial markets</p>
        </div>
      </header>
      <main className="mx-auto max-w-7xl px-4 py-6">
        {children}
      </main>
    </div>
  );
}
