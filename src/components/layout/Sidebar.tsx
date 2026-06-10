import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowRightLeft,
  PieChart,
  Wallet,
  Tags,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Inicio' },
  { to: '/movements', icon: ArrowRightLeft, label: 'Movimientos' },
  { to: '/charts', icon: PieChart, label: 'Gráficas' },
  { to: '/budgets', icon: Wallet, label: 'Presupuestos' },
  { to: '/categories', icon: Tags, label: 'Categorías' },
];

export function Sidebar() {
  return (
    <aside className="hidden lg:flex flex-col w-64 bg-white border-r border-graphite-100 min-h-[calc(100vh-73px)]">
      <nav className="flex-1 p-4">
        <ul className="space-y-2">
          {navItems.map((item) => (
            <li key={item.to}>
              <NavLink
                to={item.to}
                className={({ isActive }) =>
                  `flex items-center gap-3 px-4 py-3 rounded-lg transition-colors ${
                    isActive
                      ? 'bg-green-50 text-green-600'
                      : 'text-graphite-600 hover:bg-graphite-50 hover:text-graphite-900'
                  }`
                }
              >
                <item.icon size={20} />
                <span className="font-medium">{item.label}</span>
              </NavLink>
            </li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
