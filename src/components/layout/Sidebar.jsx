import {
  LayoutDashboard,
  Users,
  UserCheck,
  Building,
  MessageSquare,
  CreditCard,
  Star,
  Bell,
  AlertTriangle,
  Settings,
  LogOut
} from 'lucide-react';
import logoIcon from '../../image/icon.png';


const navItems = [
  { icon: LayoutDashboard, label: 'Dashboard', id: 'dashboard' },
  { icon: Users, label: 'Users', id: 'users' },
  { icon: UserCheck, label: 'Verifications', id: 'verifications', badge: 2, badgeColor: 'green' },
  { icon: Building, label: 'Listings', id: 'listings' },
  { icon: MessageSquare, label: 'Messages', id: 'messages', badge: 3, badgeColor: 'red' },
  { icon: CreditCard, label: 'Transactions', id: 'transactions' },
  { icon: Star, label: 'Reviews', id: 'reviews' },
  { icon: Bell, label: 'Notifications', id: 'notifications' },
  { icon: AlertTriangle, label: 'User Reports', id: 'reports' },
  { icon: Settings, label: 'Settings', id: 'settings' },
];

export default function Sidebar({ active, onNav, currentAgent }) {
  return (
    <aside className="sidebar">
      <div className="sidebar-logo">
        <img src={logoIcon} alt="SpaceButton Logo" className="logo-image" />
        <div className="logo-text-group">
          <span className="logo-title">SpaceButton</span>
          <span className="logo-subtitle">Customer Support System</span>
        </div>
      </div>

      <nav className="sidebar-nav">
        {navItems.map(({ icon: Icon, label, id, badge, badgeColor }) => (
          <button
            key={id}
            className={`nav-item ${active === id ? 'active' : ''}`}
            onClick={() => onNav(id)}
            aria-current={active === id ? 'page' : undefined}
          >
            <Icon size={16} aria-hidden="true" />
            <span>{label}</span>
            {badge && (
              <span className={`badge ${badgeColor === 'green' ? 'badge-green' : 'badge-red'}`}>
                {badge}
              </span>
            )}
          </button>
        ))}
      </nav>

      <button
        className="nav-item sidebar-logout"
        onClick={() => onNav('logout')}
        aria-label="Logout"
      >
        <LogOut size={16} />
        <span>Logout</span>
      </button>

      <div className="agent-profile">
        <div className={`avatar av-${currentAgent?.color || 'purple'}`}>{currentAgent?.initials || 'AO'}</div>
        <div className="agent-profile-details">
          <div className="agent-name">{currentAgent?.name || 'Agent Ola'}</div>
          <div className="agent-status">
            <span className="online-dot" style={{ backgroundColor: currentAgent?.status === 'online' ? 'var(--trend-up)' : '#94a3b8' }} />
            {currentAgent?.status === 'online' ? 'Online' : 'Offline'}
          </div>
        </div>
      </div>
    </aside>
  );
}
