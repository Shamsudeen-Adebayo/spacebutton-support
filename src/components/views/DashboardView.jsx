import { Users, Building, CheckSquare, ShieldAlert, Settings, ArrowUpRight, TrendingUp } from 'lucide-react';
import MiniCharts from '../analytics/MiniCharts';

export default function DashboardView({ onNav, stats }) {
  // Compute numbers dynamically from current status or use defaults if not passed
  const totalUsers = stats?.usersCount ?? 7;
  const activeListings = stats?.listingsCount ?? 2;
  const pendingVerifications = stats?.pendingVerificationsCount ?? 2;
  const suspendedUsers = stats?.suspendedCount ?? 1;

  const cardData = [
    {
      title: 'Total Users',
      value: totalUsers,
      subtext: '+2 joined this week',
      trend: 'up',
      icon: Users,
      color: 'blue'
    },
    {
      title: 'Active Listings',
      value: activeListings,
      subtext: '1 pending approval',
      trend: 'up',
      icon: Building,
      color: 'indigo'
    },
    {
      title: 'Pending Verifications',
      value: pendingVerifications,
      subtext: '2 requests require audit',
      trend: 'urgent',
      icon: CheckSquare,
      color: 'green'
    },
    {
      title: 'Suspended Users',
      value: suspendedUsers,
      subtext: 'No change today',
      trend: 'none',
      icon: ShieldAlert,
      color: 'red'
    }
  ];

  const quickActions = [
    {
      title: 'Manage Users',
      desc: 'View users, verify roles, and suspend/activate accounts.',
      tab: 'users',
      icon: Users
    },
    {
      title: 'Manage Listings',
      desc: 'Verify details, approve, or flag real estate listings.',
      tab: 'listings',
      icon: Building
    },
    {
      title: 'Verifications',
      desc: 'Inspect submitted ID documentation and photo match requests.',
      tab: 'verifications',
      icon: CheckSquare
    },
    {
      title: 'Transactions',
      desc: 'Track user subscriptions, listings billing, and payments.',
      tab: 'transactions',
      icon: ArrowUpRight
    }
  ];

  return (
    <div className="view-container dashboard-view">
      {/* Welcome banner matching screenshot */}
      <div className="welcome-banner">
        <div className="welcome-text">
          <h2>Welcome back, Support Agent!</h2>
          <p>Here's what's happening with SpaceButton today.</p>
        </div>
        <div className="welcome-glow" />
      </div>

      {/* Metrics Grid */}
      <div className="metrics-grid dashboard-metrics">
        {cardData.map((card) => {
          const IconComponent = card.icon;
          return (
            <div key={card.title} className="metric-card">
              <div className="metric-card-header">
                <span className="metric-label">{card.title}</span>
                <div className={`metric-icon-wrapper theme-${card.color}`}>
                  <IconComponent size={16} />
                </div>
              </div>
              <div className="metric-value">{card.value}</div>
              <div className={`metric-sub ${card.trend === 'up' ? 'trend-up' : card.trend === 'urgent' ? 'trend-urgent' : 'trend-neutral'}`}>
                {card.trend === 'up' && <TrendingUp size={12} />}
                <span>{card.subtext}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick Actions */}
      <div className="dashboard-section">
        <h3 className="section-title">Quick Actions</h3>
        <div className="quick-actions-grid">
          {quickActions.map((action) => {
            const Icon = action.icon;
            return (
              <button
                key={action.title}
                className="quick-action-card"
                onClick={() => onNav(action.tab)}
              >
                <div className="quick-action-icon">
                  <Icon size={18} />
                </div>
                <div className="quick-action-content">
                  <h4>{action.title}</h4>
                  <p>{action.desc}</p>
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Charts Section */}
      <div className="dashboard-section charts-section">
        <h3 className="section-title font-semibold text-xs tracking-wider uppercase mb-3">System Trends</h3>
        <MiniCharts />
      </div>
    </div>
  );
}
