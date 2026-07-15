import { useState, useEffect } from 'react';
import Sidebar from './components/layout/Sidebar';
import Topbar from './components/layout/Topbar';

// Core tickets hook
import { useTickets } from './hooks/useTickets';

// Import Views
import DashboardView from './components/views/DashboardView';
import UsersView from './components/views/UsersView';
import VerificationsView from './components/views/VerificationsView';
import ListingsView from './components/views/ListingsView';
import SettingsView from './components/views/SettingsView';
import GenericListView from './components/views/GenericListView';

// Import Mock Data
import { 
  users as initialUsers, 
  verifications as initialVerifications, 
  listings as initialListings,
  transactions,
  reviews,
  userReports,
  agents
} from './data/mockData';

// Reusable ticket list component
import TicketList from './components/tickets/TicketList';
import ChatPanel from './components/chat/ChatPanel';

import './index.css';
import './chat.css';

export default function App() {
  const [activeTab, setActiveTab] = useState('dashboard');
  const [theme, setTheme] = useState('dark'); // Default to dark mode to match screenshots

  // Interactive local states for views
  const [usersState, setUsersState] = useState(initialUsers);
  const [verificationsState, setVerificationsState] = useState(initialVerifications);
  const [currentAgent, setCurrentAgent] = useState(agents[0]);
  const [latestAlert, setLatestAlert] = useState('');

  const handleNewNotification = (message) => {
    setLatestAlert(message);
    setTimeout(() => {
      setLatestAlert((curr) => (curr === message ? '' : curr));
    }, 4000);
  };

  // Load ticket management custom hook
  const { 
    tickets, 
    selectedTicket, 
    selectedId, 
    setSelectedId, 
    sendMessage, 
    sendAdminMessage, 
    escalateTicket, 
    resolveTicket 
  } = useTickets(handleNewNotification);

  // Sync theme attribute to HTML document element
  useEffect(() => {
    document.documentElement.setAttribute('data-theme', theme);
  }, [theme]);

  const handleToggleTheme = () => {
    setTheme((prev) => (prev === 'dark' ? 'light' : 'dark'));
  };

  const handleUpdateUserStatus = (userId, newStatus) => {
    setUsersState((prev) =>
      prev.map((u) => (u.id === userId ? { ...u, status: newStatus } : u))
    );
  };

  // Sync approvals and rejections across lists
  const handleApproveVerification = (verificationId) => {
    const request = verificationsState.find((v) => v.id === verificationId);
    if (request) {
      handleUpdateUserStatus(request.user.id, 'active');
      setVerificationsState((prev) =>
        prev.map((v) => (v.id === verificationId ? { ...v, status: 'approved' } : v))
      );
    }
  };

  const handleRejectVerification = (verificationId, reason) => {
    const request = verificationsState.find((v) => v.id === verificationId);
    if (request) {
      handleUpdateUserStatus(request.user.id, 'pending_verification'); // keep in verification or update status
      setVerificationsState((prev) =>
        prev.map((v) => (v.id === verificationId ? { ...v, status: 'rejected', reason } : v))
      );
    }
  };

  // Calculate numbers dynamically for stats cards
  const computeStats = () => {
    const activeListingsCount = initialListings.filter(l => l.status === 'active').length;
    const pendingVerificationsCount = verificationsState.filter(v => v.status === 'pending').length;
    const suspendedCount = usersState.filter(u => u.status === 'suspended').length;
    return {
      usersCount: usersState.length,
      listingsCount: activeListingsCount,
      pendingVerificationsCount,
      suspendedCount
    };
  };

  // Render view depending on navigation
  const renderActiveView = () => {
    switch (activeTab) {
      case 'dashboard':
        return <DashboardView onNav={setActiveTab} stats={computeStats()} />;
      
      case 'users':
        return (
          <UsersView 
            users={usersState} 
            onUpdateUserStatus={handleUpdateUserStatus} 
          />
        );
      
      case 'verifications':
        return (
          <VerificationsView 
            verifications={verificationsState} 
            onApprove={handleApproveVerification}
            onReject={handleRejectVerification}
          />
        );
      
      case 'listings':
        return <ListingsView listings={initialListings} />;
      
      case 'messages':
        return (
          <div className="messages-layout-grid">
            <TicketList 
              tickets={tickets} 
              selectedId={selectedId} 
              onSelect={setSelectedId} 
            />
            <ChatPanel 
              ticket={selectedTicket} 
              onSend={sendMessage} 
              onResolve={resolveTicket} 
              onSendAdminMessage={sendAdminMessage}
              onEscalate={escalateTicket}
            />
          </div>
        );
      
      case 'transactions':
        return <GenericListView type="transactions" data={transactions} />;
      
      case 'reviews':
        return <GenericListView type="reviews" data={reviews} />;
      
      case 'notifications':
        return <GenericListView type="notifications" data={[]} />;
      
      case 'reports':
        return <GenericListView type="reports" data={userReports} />;
      
      case 'settings':
        return <SettingsView />;
      
      case 'logout':
        return (
          <div className="view-container log-out-dialog">
            <div className="dialog-box-card">
              <h3>Reset Session?</h3>
              <p>Would you like to reset all mock databases and return to the home dashboard?</p>
              <div className="dialog-actions-row">
                <button 
                  className="btn btn-primary"
                  onClick={() => {
                    setUsersState(initialUsers);
                    setVerificationsState(initialVerifications);
                    setActiveTab('dashboard');
                  }}
                >
                  Confirm Reset
                </button>
                <button 
                  className="btn"
                  onClick={() => setActiveTab('dashboard')}
                >
                  Cancel
                </button>
              </div>
            </div>
          </div>
        );
      
      default:
        return <DashboardView onNav={setActiveTab} stats={computeStats()} />;
    }
  };

  return (
    <div className="dashboard-container-layout">
      <Sidebar active={activeTab} onNav={setActiveTab} currentAgent={currentAgent} />
      
      <main className="content-area-wrapper">
        <Topbar 
          title={activeTab} 
          theme={theme} 
          onToggleTheme={handleToggleTheme} 
          onNav={setActiveTab}
          currentAgent={currentAgent}
          latestAlert={latestAlert}
        />
        
        <div className="content-body-pane">
          {renderActiveView()}
        </div>
      </main>
    </div>
  );
}
