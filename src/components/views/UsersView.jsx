import { useState } from 'react';
import { Search, UserMinus, UserCheck, ShieldAlert } from 'lucide-react';

export default function UsersView({ users: initialUsers, onUpdateUserStatus }) {
  const [users, setUsers] = useState(initialUsers);
  const [search, setSearch] = useState('');
  const [selectedUser, setSelectedUser] = useState(null);

  const handleToggleStatus = (id, currentStatus) => {
    const newStatus = currentStatus === 'suspended' ? 'active' : 'suspended';
    setUsers((prev) =>
      prev.map((u) => (u.id === id ? { ...u, status: newStatus } : u))
    );
    if (onUpdateUserStatus) {
      onUpdateUserStatus(id, newStatus);
    }
  };

  const filteredUsers = users.filter(
    (u) =>
      u.name.toLowerCase().includes(search.toLowerCase()) ||
      u.email.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="view-container list-view">
      <div className="view-header-row">
        <div className="search-wrapper">
          <Search size={15} className="search-icon" />
          <input
            type="text"
            placeholder="Search users by name or email..."
            className="search-input"
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />
        </div>
      </div>

      <div className="table-card">
        <table className="data-table">
          <thead>
            <tr>
              <th>User</th>
              <th>Email</th>
              <th>Role</th>
              <th>Joined</th>
              <th>OS</th>
              <th>Status</th>
              <th style={{ textAlign: 'right' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {filteredUsers.length === 0 ? (
              <tr>
                <td colSpan="7" className="table-empty-row">
                  No users found matching your search.
                </td>
              </tr>
            ) : (
              filteredUsers.map((user) => (
                <tr key={user.id} onClick={() => setSelectedUser(user)} style={{ cursor: 'pointer' }} className="user-row-hover">
                  <td>
                    <div className="table-user-cell">
                      <div className={`avatar av-${user.color} table-avatar`}>
                        {user.initials}
                      </div>
                      <span className="user-name-strong">{user.name}</span>
                    </div>
                  </td>
                  <td>{user.email}</td>
                  <td>{user.role}</td>
                  <td>{user.joined}</td>
                  <td>{user.os || 'Unknown'}</td>
                  <td>
                    <span className={`status-badge status-${user.status}`}>
                      {user.status === 'pending_verification'
                        ? 'Pending Verification'
                        : user.status.charAt(0).toUpperCase() + user.status.slice(1)}
                    </span>
                  </td>
                  <td style={{ textAlign: 'right' }}>
                    <button
                      className={`btn btn-small ${
                        user.status === 'suspended' ? 'btn-activate' : 'btn-suspend'
                      }`}
                      onClick={(e) => { e.stopPropagation(); handleToggleStatus(user.id, user.status); }}
                      title={user.status === 'suspended' ? 'Activate Account' : 'Suspend Account'}
                    >
                      {user.status === 'suspended' ? (
                        <>
                          <UserCheck size={12} /> Activate
                        </>
                      ) : (
                        <>
                          <UserMinus size={12} /> Suspend
                        </>
                      )}
                    </button>
                  </td>
                </tr>
              ))
            )}
          </tbody>
        </table>
      </div>

      {/* User Profile Modal */}
      {selectedUser && (
        <div className="lightbox-overlay" onClick={() => setSelectedUser(null)}>
          <div className="lightbox-content user-profile-modal" onClick={(e) => e.stopPropagation()}>
            <button className="btn btn-close-lightbox" onClick={() => setSelectedUser(null)}>Close</button>
            <div className="profile-header" style={{ padding: '24px', backgroundColor: 'var(--bg-card)', borderRadius: '12px', minWidth: '400px' }}>
              <div className={`avatar av-${selectedUser.color}`} style={{ width: '64px', height: '64px', fontSize: '24px', marginBottom: '16px' }}>{selectedUser.initials}</div>
              <h2 style={{ marginBottom: '4px' }}>{selectedUser.name}</h2>
              <p style={{ color: 'var(--text-muted)', marginBottom: '16px' }}>{selectedUser.email}</p>
              
              <div style={{ display: 'flex', gap: '12px', marginBottom: '24px' }}>
                <span className={`status-badge status-${selectedUser.status}`}>{selectedUser.status.toUpperCase()}</span>
                <span className="status-badge" style={{ backgroundColor: 'var(--hover-bg)', color: 'var(--text-primary)' }}>ROLE: {selectedUser.role.toUpperCase()}</span>
              </div>
              
              <div style={{ borderTop: '1px solid var(--border-primary)', paddingTop: '16px' }}>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px' }}><strong>Joined:</strong> {selectedUser.joined}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '8px' }}><strong>User ID:</strong> {selectedUser.id}</p>
                <p style={{ color: 'var(--text-muted)', fontSize: '13px', marginTop: '8px' }}><strong>Device OS:</strong> {selectedUser.os || 'Unknown'}</p>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
