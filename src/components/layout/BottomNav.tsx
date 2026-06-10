import { NavLink } from 'react-router-dom';
import {
  LayoutDashboard,
  ArrowRightLeft,
  Plus,
  PieChart,
  Settings,
} from 'lucide-react';

const navItems = [
  { to: '/', icon: LayoutDashboard, label: 'Inicio' },
  { to: '/movements', icon: ArrowRightLeft, label: 'Movimientos' },
  { to: '/movements/new', icon: Plus, label: 'Agregar', isSpecial: true },
  { to: '/charts', icon: PieChart, label: 'Gráficas' },
  { to: '/settings', icon: Settings, label: 'Config' },
];

export function BottomNav() {
  return (
    <nav className="lg:hidden fixed bottom-0 left-0 right-0 bg-white border-t border-graphite-100 z-40">
      <ul className="flex items-center justify-around py-2">
        {navItems.map((item) => (
          <li key={item.to}>
            <NavLink
              to={item.to}
              className={({ isActive }) =>
                `flex flex-col items-center gap-1 px-3 py-2 rounded-lg transition-colors ${
                  item.isSpecial
                    ? 'bg-green-500 text-white -mt-4 px-4 py-3 rounded-full shadow-lg'
                    : isActive
                    ? 'text-green-600'
                    : 'text-graphite-500'
                }`
              }
            >
              <item.icon size={item.isSpecial ? 24 : 20} />
              {!item.isSpecial && (
                <span className="text-xs font-medium">{item.label}</span>
              )}
            </NavLink>
          </li>
        ))}
      </ul>
    </nav>
  );
}
