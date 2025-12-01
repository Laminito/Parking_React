import React from 'react';
import { Outlet } from 'react-router-dom';
import { motion } from 'framer-motion';
import { Menu, Moon, Sun, Home, Car, BarChart3, Settings } from 'lucide-react';
import { useParkingStore } from '../store/parkingStore';
import clsx from 'clsx';

const navigationItems = [
  { name: 'Tableau de Bord', icon: Home, path: '/app' },
  { name: 'Parking', icon: Car, path: '/app/parking' },
  { name: 'Statistiques', icon: BarChart3, path: '/app/stats' },
  { name: 'Paramètres', icon: Settings, path: '/app/settings' },
];

export const MainLayout: React.FC = () => {
  const [sidebarOpen, setSidebarOpen] = React.useState(true);
  const { theme, toggleTheme } = useParkingStore();

  React.useEffect(() => {
    if (theme === 'dark') {
      document.documentElement.classList.add('dark');
    } else {
      document.documentElement.classList.remove('dark');
    }
  }, [theme]);

  return (
    <div className="min-h-screen bg-slate-50 dark:bg-slate-900">
      {/* Sidebar */}
      <motion.aside
        initial={false}
        animate={{ width: sidebarOpen ? 256 : 80 }}
        className={clsx(
          'fixed left-0 top-0 h-full bg-white dark:bg-slate-800',
          'border-r border-slate-200 dark:border-slate-700',
          'transition-all duration-300 z-50'
        )}
      >
        <div className="flex flex-col h-full">
          {/* Logo */}
          <div className="h-16 flex items-center justify-between px-4 border-b border-slate-200 dark:border-slate-700">
            {sidebarOpen && (
              <motion.h1
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-xl font-bold text-slate-900 dark:text-white"
              >
                ParkingApp
              </motion.h1>
            )}
            <button
              onClick={() => setSidebarOpen(!sidebarOpen)}
              className="p-2 rounded-lg hover:bg-slate-100 dark:hover:bg-slate-700 transition-colors"
            >
              <Menu className="w-5 h-5 text-slate-600 dark:text-slate-400" />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 p-4 space-y-2">
            {navigationItems.map((item) => (
              <motion.a
                key={item.path}
                href={item.path}
                whileHover={{ x: 5 }}
                className={clsx(
                  'flex items-center gap-3 px-4 py-3 rounded-lg',
                  'text-slate-700 dark:text-slate-300',
                  'hover:bg-primary-50 dark:hover:bg-slate-700',
                  'transition-all duration-200'
                )}
              >
                <item.icon className="w-5 h-5" />
                {sidebarOpen && (
                  <span className="font-medium">{item.name}</span>
                )}
              </motion.a>
            ))}
          </nav>

          {/* Theme Toggle */}
          <div className="p-4 border-t border-slate-200 dark:border-slate-700">
            <button
              onClick={toggleTheme}
              className={clsx(
                'w-full flex items-center gap-3 px-4 py-3 rounded-lg',
                'hover:bg-slate-100 dark:hover:bg-slate-700',
                'transition-colors'
              )}
            >
              {theme === 'dark' ? (
                <Sun className="w-5 h-5 text-yellow-500" />
              ) : (
                <Moon className="w-5 h-5 text-slate-600" />
              )}
              {sidebarOpen && (
                <span className="text-slate-700 dark:text-slate-300">
                  {theme === 'dark' ? 'Mode Clair' : 'Mode Sombre'}
                </span>
              )}
            </button>
          </div>
        </div>
      </motion.aside>

      {/* Main Content */}
      <main
        className={clsx(
          'transition-all duration-300',
          sidebarOpen ? 'ml-64' : 'ml-20'
        )}
      >
        <Outlet />
      </main>
    </div>
  );
};
