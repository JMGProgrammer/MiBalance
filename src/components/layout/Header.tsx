import { Settings } from 'lucide-react';

export function Header() {
  return (
    <header className="bg-white border-b border-graphite-100 px-6 py-4">
      <div className="flex items-center justify-between">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-green-500 rounded-lg flex items-center justify-center">
            <span className="text-white font-bold text-xl">M</span>
          </div>
          <h1 className="text-xl font-bold text-graphite-900">MiBalance</h1>
        </div>

        <button className="p-2 text-graphite-500 hover:text-graphite-700 hover:bg-graphite-50 rounded-lg transition-colors">
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
