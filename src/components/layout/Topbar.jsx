import { useState, useEffect, useRef } from 'react';
import { Search, Bell, Settings, Sun, Moon, ChevronDown } from 'lucide-react';

export default function Topbar({ 
  title, 
  theme, 
  onToggleTheme, 
  onNav, 
  currentAgent, 
  onAgentChange, 
  agents,
  latestAlert
}) {
  const [showDropdown, setShowDropdown] = useState(false);
  const dropdownRef = useRef(null);

  // Close dropdown if clicked outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target)) {
        setShowDropdown(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  // Map page IDs to user-friendly titles
  const getDisplayTitle = (id) => {
    switch (id) {
      case 'overview':
      case 'dashboard':
        return 'Dashboard';
      case 'users':
        return 'Users';
      case 'verifications':
        return 'Verifications';
      case 'listings':
        return 'Listings';
      case 'messages':
        return 'Messages';
      case 'transactions':
        return 'Transactions';
      case 'reviews':
        return 'Reviews';
      case 'notifications':
        return 'Notifications';
      case 'reports':
        return 'User Reports';
      case 'settings':
        return 'Settings';
      default:
        return 'Dashboard';
    }
  };

  return (
    <header className="topbar">
      <div className="topbar-left">
        <h1 className="page-title">{getDisplayTitle(title)}</h1>
      </div>

      <div className="topbar-right">
        <div className="search-wrapper">
          <Search size={15} className="search-icon" />
          <input type="text" placeholder="Search..." className="search-input" />
        </div>

        <button 
          className="icon-btn theme-toggle" 
          onClick={onToggleTheme}
          title={theme === 'dark' ? 'Switch to Light Mode' : 'Switch to Dark Mode'}
          aria-label="Toggle theme"
        >
          {theme === 'dark' ? <Sun size={17} /> : <Moon size={17} />}
        </button>

        {latestAlert && (
          <div className="rolling-alert-strip">
            <span className="alert-ticker-dot" />
            <span className="alert-ticker-text">{latestAlert}</span>
          </div>
        )}

        <button 
          className="icon-btn notifications-btn" 
          onClick={() => onNav?.('notifications')}
          title="View notifications"
          aria-label="View notifications"
        >
          <Bell size={17} />
          <span className="notification-dot" />
        </button>

        <button 
          className="icon-btn settings-btn" 
          onClick={() => onNav?.('settings')}
          title="Open settings"
          aria-label="Open settings"
        >
          <Settings size={17} />
        </button>

        {/* Static Agent Profile Badge */}
        <div className="admin-profile-badge-wrapper">
          <div className="admin-profile-badge" title="Active agent">
            <div className={`avatar av-${currentAgent?.color || 'purple'} admin-avatar`}>
              {currentAgent?.initials || 'AO'}
            </div>
            <div className="admin-info">
              <span className="admin-name">{currentAgent?.name || 'Agent Ola'}</span>
              <span className="admin-role-label">Support Agent</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  );
}
