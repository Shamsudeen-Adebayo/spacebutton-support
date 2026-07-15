import { useState } from 'react';
import { User, Shield, Bell, CheckCircle } from 'lucide-react';

export default function SettingsView() {
  const [activeSubTab, setActiveSubTab] = useState('security'); // 'profile', 'security', 'notifications'
  
  // Security Tab State
  const [passwords, setPasswords] = useState({ current: '', new: '', confirm: '' });
  const [securityMessage, setSecurityMessage] = useState('');

  // Notifications Tab State
  const [toggles, setToggles] = useState({
    registrations: true,
    listings: true,
    transactions: true,
    reviews: false,
    alerts: true,
    digest: false
  });
  const [notificationsMessage, setNotificationsMessage] = useState('');

  const handleUpdatePassword = (e) => {
    e.preventDefault();
    if (!passwords.current || !passwords.new || !passwords.confirm) return;
    if (passwords.new !== passwords.confirm) {
      setSecurityMessage('❌ New passwords do not match.');
      return;
    }
    setSecurityMessage('✅ Password updated successfully!');
    setPasswords({ current: '', new: '', confirm: '' });
    setTimeout(() => setSecurityMessage(''), 3000);
  };

  const handleSavePreferences = () => {
    setNotificationsMessage('✅ Notification preferences saved!');
    setTimeout(() => setNotificationsMessage(''), 3000);
  };

  const handleToggle = (key) => {
    setToggles((prev) => ({ ...prev, [key]: !prev[key] }));
  };

  return (
    <div className="view-container settings-view">
      {/* Settings Sub Tab bar */}
      <div className="settings-subbar">
        <button
          className={`settings-subtab ${activeSubTab === 'profile' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('profile')}
        >
          <User size={13} /> Profile
        </button>
        <button
          className={`settings-subtab ${activeSubTab === 'security' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('security')}
        >
          <Shield size={13} /> Security
        </button>
        <button
          className={`settings-subtab ${activeSubTab === 'notifications' ? 'active' : ''}`}
          onClick={() => setActiveSubTab('notifications')}
        >
          <Bell size={13} /> Notifications
        </button>
      </div>

      <div className="settings-content-card">
        {/* Profile Tab */}
        {activeSubTab === 'profile' && (
          <div className="settings-section">
            <h3>Support Agent Profile</h3>
            <p className="section-desc">Manage your customer support agent details.</p>
            
            <div className="profile-details-grid">
              <div className="profile-detail-item">
                <span className="profile-detail-label">Full Name</span>
                <span className="profile-detail-value">Agent Ola</span>
              </div>
              <div className="profile-detail-item">
                <span className="profile-detail-label">Email Address</span>
                <span className="profile-detail-value">ola.agent@spacebutton.com</span>
              </div>
              <div className="profile-detail-item">
                <span className="profile-detail-label">Account Role</span>
                <span className="profile-detail-value">Lead Customer Support Specialist</span>
              </div>
              <div className="profile-detail-item">
                <span className="profile-detail-label">Permissions Scope</span>
                <span className="profile-detail-value">Support & Verification Access</span>
              </div>
            </div>
          </div>
        )}

        {/* Security Tab */}
        {activeSubTab === 'security' && (
          <form className="settings-section" onSubmit={handleUpdatePassword}>
            <h3>Change Password</h3>
            <p className="section-desc">Regularly update your password to keep your account secure.</p>
            
            {securityMessage && <div className="settings-msg-banner">{securityMessage}</div>}

            <div className="form-group-item">
              <label htmlFor="curr-pass" className="settings-form-label">Current Password</label>
              <input
                id="curr-pass"
                type="password"
                className="settings-form-input"
                value={passwords.current}
                onChange={(e) => setPasswords({ ...passwords, current: e.target.value })}
                required
              />
            </div>

            <div className="form-group-item">
              <label htmlFor="new-pass" className="settings-form-label">New Password</label>
              <input
                id="new-pass"
                type="password"
                className="settings-form-input"
                value={passwords.new}
                onChange={(e) => setPasswords({ ...passwords, new: e.target.value })}
                required
              />
            </div>

            <div className="form-group-item">
              <label htmlFor="conf-pass" className="settings-form-label">Confirm New Password</label>
              <input
                id="conf-pass"
                type="password"
                className="settings-form-input"
                value={passwords.confirm}
                onChange={(e) => setPasswords({ ...passwords, confirm: e.target.value })}
                required
              />
            </div>

            <button type="submit" className="btn btn-primary settings-submit-btn">
              <CheckCircle size={14} /> Update Password
            </button>
          </form>
        )}

        {/* Notifications Tab */}
        {activeSubTab === 'notifications' && (
          <div className="settings-section">
            <h3>Notification Preferences</h3>
            <p className="section-desc">Select which alerts you want to receive.</p>

            {notificationsMessage && <div className="settings-msg-banner">{notificationsMessage}</div>}

            <div className="toggle-list-group">
              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>New User Registrations</h4>
                  <p>Get notified when a new user signs up.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.registrations ? 'active' : ''}`}
                  onClick={() => handleToggle('registrations')}
                  aria-label="Toggle user registrations"
                />
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>New Listings</h4>
                  <p>Get notified when a new property is listed.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.listings ? 'active' : ''}`}
                  onClick={() => handleToggle('listings')}
                  aria-label="Toggle listings notifications"
                />
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>Transactions</h4>
                  <p>Get notified about payment transactions.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.transactions ? 'active' : ''}`}
                  onClick={() => handleToggle('transactions')}
                  aria-label="Toggle transactions notifications"
                />
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>New Reviews</h4>
                  <p>Get notified about newly submitted reviews.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.reviews ? 'active' : ''}`}
                  onClick={() => handleToggle('reviews')}
                  aria-label="Toggle reviews notifications"
                />
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>System Alerts</h4>
                  <p>Critical database and application system warnings.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.alerts ? 'active' : ''}`}
                  onClick={() => handleToggle('alerts')}
                  aria-label="Toggle system alerts"
                />
              </div>

              <div className="toggle-item-row">
                <div className="toggle-item-info">
                  <h4>Email Digest</h4>
                  <p>Receive a daily summary via email.</p>
                </div>
                <button
                  className={`toggle-switch-btn ${toggles.digest ? 'active' : ''}`}
                  onClick={() => handleToggle('digest')}
                  aria-label="Toggle email digest"
                />
              </div>
            </div>

            <button 
              className="btn btn-primary settings-submit-btn" 
              onClick={handleSavePreferences}
            >
              <CheckCircle size={14} /> Save Preferences
            </button>
          </div>
        )}
      </div>
    </div>
  );
}
