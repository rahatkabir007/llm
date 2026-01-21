import { ChevronDown, LayoutDashboard, Mail } from 'lucide-react';
import { NavLink, useNavigate } from 'react-router-dom';

import { useAuth } from '../../modules/auth/AuthProvider';
import { cn } from '../lib/cn';
import { ActionButton } from './controls';

const navItems = [
  { to: '/', label: 'Inbox', icon: Mail },
  { to: '/admin', label: 'Admin', icon: LayoutDashboard },
];

export function TopNav() {
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  return (
    <header className="w-full bg-white">
      <div className="flex items-center justify-between px-4 lg:px-8 py-3 border-b border-neutral-100">
        <div className="flex items-center gap-3">
          <div className="text-lg font-display text-ink">LLM-Assisted Inbox</div>
          <nav className="flex items-center gap-2">
            {navItems.map((item) => {
              const Icon = item.icon;
              return (
                <NavLink
                  key={item.to}
                  to={item.to}
                  className={({ isActive }) =>
                    cn(
                      'inline-flex items-center gap-2 rounded-full px-4 py-2 text-sm transition-colors',
                      isActive
                        ? 'bg-black text-white shadow-sm'
                        : 'bg-neutral-100 text-ink hover:bg-neutral-200',
                    )
                  }
                >
                  <Icon size={16} />
                  {item.label}
                </NavLink>
              );
            })}
          </nav>
        </div>

        <div className="flex items-center gap-3">
          {user && (
            <div className="flex items-center gap-2 bg-white border border-neutral-200 rounded-full px-3 py-1">
              <div
                className="w-8 h-8 rounded-full flex items-center justify-center text-white font-semibold"
                style={{ backgroundColor: user.avatarColor }}
              >
                {user.initials}
              </div>
              <div className="hidden sm:block">
                <p className="text-sm font-semibold leading-tight">{user.name}</p>
                <p className="text-xs text-neutral-500 leading-tight">{user.email}</p>
              </div>
              <ChevronDown size={16} className="text-neutral-500" />
            </div>
          )}
          <ActionButton
            tone="ghost"
            onClick={() => {
              logout().then(() => navigate('/login'));
            }}
          >
            Logout
          </ActionButton>
        </div>
      </div>
    </header>
  );
}

export default TopNav;
