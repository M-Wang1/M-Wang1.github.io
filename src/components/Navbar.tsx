import { Link, useLocation } from 'react-router-dom';
import { Home, Video, Image, FileText, Settings, Menu, X } from 'lucide-react';
import { useState } from 'react';

const navItems = [
  { to: '/', label: '首页', icon: Home },
  { to: '/videos', label: '视频', icon: Video },
  { to: '/images', label: '图片', icon: Image },
  { to: '/documents', label: '文档', icon: FileText },
  { to: '/admin', label: '管理', icon: Settings },
];

export default function Navbar() {
  const location = useLocation();
  const [open, setOpen] = useState(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-40 bg-[#0d1117]/90 backdrop-blur-md border-b border-[#30363d]">
      <div className="container mx-auto px-4 h-16 flex items-center justify-between">
        {/* Logo */}
        <Link to="/" className="flex items-center gap-2 text-[#c9d1d9] hover:text-white transition-colors">
          <div className="w-8 h-8 rounded-lg bg-[#2ea44f]/20 border border-[#2ea44f]/50 flex items-center justify-center">
            <span className="font-mono text-sm text-[#2ea44f] font-bold">{'</>'}</span>
          </div>
          <span className="font-mono text-sm hidden sm:inline">
            <span className="text-[#8b949e]">~</span>
            <span className="text-[#2ea44f]">/</span>
            <span className="text-[#58a6ff]">knowledge-learning</span>
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden md:flex items-center gap-1">
          {navItems.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                className={`nav-link px-3 py-2 rounded-md text-sm flex items-center gap-1.5 transition-colors ${
                  isActive
                    ? 'text-[#2ea44f] active'
                    : 'text-[#8b949e] hover:text-[#c9d1d9] hover:bg-[#161b22]'
                }`}
              >
                <Icon size={16} />
                {label}
              </Link>
            );
          })}
        </div>

        {/* Mobile Toggle */}
        <button
          className="md:hidden p-2 text-[#8b949e] hover:text-white"
          onClick={() => setOpen(!open)}
        >
          {open ? <X size={22} /> : <Menu size={22} />}
        </button>
      </div>

      {/* Mobile Nav */}
      {open && (
        <div className="md:hidden border-t border-[#30363d] bg-[#0d1117]">
          {navItems.map(({ to, label, icon: Icon }) => {
            const isActive = location.pathname === to;
            return (
              <Link
                key={to}
                to={to}
                onClick={() => setOpen(false)}
                className={`flex items-center gap-3 px-4 py-3 text-sm border-b border-[#30363d]/50 ${
                  isActive
                    ? 'text-[#2ea44f] bg-[#2ea44f]/5'
                    : 'text-[#8b949e] hover:text-[#c9d1d9]'
                }`}
              >
                <Icon size={18} />
                {label}
              </Link>
            );
          })}
        </div>
      )}
    </nav>
  );
}
