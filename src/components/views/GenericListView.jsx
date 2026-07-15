import { useState, useEffect } from 'react';
import { CreditCard, Star, AlertCircle, Bell, Search, Check, Ban } from 'lucide-react';

export default function GenericListView({ type, data: initialData }) {
  const [data, setData] = useState(initialData);
  const [search, setSearch] = useState('');

  useEffect(() => {
    setData(initialData);
    setSearch('');
  }, [type, initialData]);

  const handleAction = (id, actionType) => {
    setData((prev) =>
      prev.map((item) => {
        if (item.id === id) {
          if (actionType === 'resolve') return { ...item, status: 'resolved' };
          if (actionType === 'approve') return { ...item, status: 'approved' };
          if (actionType === 'flag') return { ...item, status: 'flagged' };
        }
        return item;
      })
    );
  };

  const getFilteredData = () => {
    if (!search.trim()) return data;
    const query = search.toLowerCase();
    
    if (type === 'transactions') {
      return data.filter(
        (t) =>
          t.user.toLowerCase().includes(query) ||
          t.type.toLowerCase().includes(query) ||
          t.id.toLowerCase().includes(query)
      );
    }
    if (type === 'reviews') {
      return data.filter(
        (r) =>
          r.user.toLowerCase().includes(query) ||
          r.target.toLowerCase().includes(query) ||
          r.text.toLowerCase().includes(query)
      );
    }
    if (type === 'reports') {
      return data.filter(
        (r) =>
          r.reportedUser.toLowerCase().includes(query) ||
          r.reporter.toLowerCase().includes(query) ||
          r.reason.toLowerCase().includes(query)
      );
    }
    return data;
  };

  const filtered = getFilteredData();

  if (type === 'transactions') {
    return (
      <div className="view-container list-view">
        <div className="view-header-row">
          <div className="search-wrapper">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search transactions..."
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
                <th>Transaction ID</th>
                <th>User</th>
                <th>OS</th>
                <th>Billing Type</th>
                <th>Status</th>
                <th>Date</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-empty-row">No transactions found.</td>
                </tr>
              ) : (
                filtered.map((tx) => (
                  <tr key={tx.id}>
                    <td><div className="tx-cell-id"><CreditCard size={12} /> <span>{tx.id}</span></div></td>
                    <td>{tx.user}</td>
                    <td>{tx.os || 'N/A'}</td>
                    <td>{tx.type}</td>
                    <td><span className={`status-badge status-${tx.status}`}>{tx.status.toUpperCase()}</span></td>
                    <td>{tx.date}</td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'reviews') {
    return (
      <div className="view-container list-view">
        <div className="view-header-row">
          <div className="search-wrapper">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search reviews..."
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
                <th>Reviewer</th>
                <th>Target</th>
                <th>Rating</th>
                <th>Review Text</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-empty-row">No reviews found.</td>
                </tr>
              ) : (
                filtered.map((rev) => (
                  <tr key={rev.id}>
                    <td><strong>{rev.user}</strong></td>
                    <td>{rev.target}</td>
                    <td>
                      <div className="rating-badge-inline">
                        <Star size={11} fill="currentColor" />
                        <span>{rev.rating}</span>
                      </div>
                    </td>
                    <td><span className="review-snippet" title={rev.text}>{rev.text}</span></td>
                    <td><span className={`status-badge status-${rev.status}`}>{rev.status.toUpperCase()}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      <div className="actions-button-group">
                        {rev.status === 'flagged' && (
                          <button
                            className="btn btn-small"
                            onClick={() => handleAction(rev.id, 'approve')}
                          >
                            <Check size={12} /> Approve
                          </button>
                        )}
                        {rev.status !== 'flagged' && (
                          <button
                            className="btn btn-small btn-flag"
                            onClick={() => handleAction(rev.id, 'flag')}
                          >
                            <Ban size={12} /> Flag
                          </button>
                        )}
                      </div>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  if (type === 'reports') {
    return (
      <div className="view-container list-view">
        <div className="view-header-row">
          <div className="search-wrapper">
            <Search size={15} className="search-icon" />
            <input
              type="text"
              placeholder="Search reports..."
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
                <th>Reported User</th>
                <th>Reporter</th>
                <th>Reason</th>
                <th>Date</th>
                <th>Status</th>
                <th style={{ textAlign: 'right' }}>Actions</th>
              </tr>
            </thead>
            <tbody>
              {filtered.length === 0 ? (
                <tr>
                  <td colSpan="6" className="table-empty-row">No user reports found.</td>
                </tr>
              ) : (
                filtered.map((rep) => (
                  <tr key={rep.id}>
                    <td><span style={{ color: 'var(--trend-down)', fontWeight: 505 }}>{rep.reportedUser}</span></td>
                    <td>{rep.reporter}</td>
                    <td><span className="report-reason-text" title={rep.reason}>{rep.reason}</span></td>
                    <td>{rep.date}</td>
                    <td><span className={`status-badge status-${rep.status}`}>{rep.status.toUpperCase()}</span></td>
                    <td style={{ textAlign: 'right' }}>
                      {rep.status === 'pending' && (
                        <button
                          className="btn btn-small"
                          onClick={() => handleAction(rep.id, 'resolve')}
                        >
                          <Check size={12} /> Mark Resolved
                        </button>
                      )}
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    );
  }

  // default to notifications log view
  return (
    <div className="view-container log-view">
      <h3 className="section-title">System Activity Log</h3>
      <div className="notifications-log-list">
        <div className="log-item">
          <div className="log-icon-wrapper"><Bell size={14} /></div>
          <div className="log-details">
            <h4>Database Clean Completed</h4>
            <p>System automatically pruned old expired verification files.</p>
            <span className="log-time">10 min ago</span>
          </div>
        </div>
        <div className="log-item">
          <div className="log-icon-wrapper"><CreditCard size={14} /></div>
          <div className="log-details">
            <h4>Payment Received (Kunle Adebayo)</h4>
            <p>Verification fee of ₦15,000 processed successfully.</p>
            <span className="log-time">1 hour ago</span>
          </div>
        </div>
        <div className="log-item">
          <div className="log-icon-wrapper"><AlertCircle size={14} /></div>
          <div className="log-details">
            <h4>Listing Flagged (Chidi Anozie)</h4>
            <p>Seun Okafor reported listing "4 Bedroom Terrace Duplex" for misleading content.</p>
            <span className="log-time">1 day ago</span>
          </div>
        </div>
      </div>
    </div>
  );
}
