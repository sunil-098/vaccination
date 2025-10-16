
import React from 'react';

type View = 'dashboard' | 'citizens' | 'vaccines' | 'records';

interface HeaderProps {
  activeView: View;
  setActiveView: (view: View) => void;
}

const Header: React.FC<HeaderProps> = ({ activeView, setActiveView }) => {
  const navItems: { id: View; label: string }[] = [
    { id: 'dashboard', label: 'Dashboard' },
    { id: 'citizens', label: 'Citizens' },
    { id: 'vaccines', label: 'Vaccines' },
    { id: 'records', label: 'Records' },
  ];

  const activeLinkClasses = "bg-blue-600 text-white";
  const inactiveLinkClasses = "text-slate-100 hover:bg-blue-800 hover:text-white";

  return (
    <header className="bg-blue-700 shadow-md">
      <nav className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          <div className="flex-shrink-0">
            <h1 className="text-2xl font-bold text-white">Vaccine System</h1>
          </div>
          <div className="hidden md:block">
            <div className="ml-10 flex items-baseline space-x-4">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => setActiveView(item.id)}
                  className={`px-3 py-2 rounded-md text-sm font-medium transition-colors duration-200 ${
                    activeView === item.id ? activeLinkClasses : inactiveLinkClasses
                  }`}
                >
                  {item.label}
                </button>
              ))}
            </div>
          </div>
        </div>
      </nav>
    </header>
  );
};

export default Header;
