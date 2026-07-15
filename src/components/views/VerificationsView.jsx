import { useState } from 'react';
import { ShieldCheck, ShieldAlert, FileText, CheckCircle, XCircle } from 'lucide-react';

export default function VerificationsView({ verifications: initialVerifications, onApprove, onReject }) {
  const [requests, setRequests] = useState(initialVerifications);
  const [selectedId, setSelectedId] = useState(initialVerifications[0]?.id || null);
  const [rejectReason, setRejectReason] = useState('');
  const [showRejectForm, setShowRejectForm] = useState(false);
  const [expandedImage, setExpandedImage] = useState(null);

  const selectedRequest = requests.find((r) => r.id === selectedId);

  const handleApprove = (id) => {
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'approved' } : r))
    );
    if (onApprove) {
      onApprove(id);
    }
    setShowRejectForm(false);
  };

  const handleReject = (id) => {
    if (!rejectReason.trim()) return;
    setRequests((prev) =>
      prev.map((r) => (r.id === id ? { ...r, status: 'rejected', reason: rejectReason } : r))
    );
    if (onReject) {
      onReject(id, rejectReason);
    }
    setRejectReason('');
    setShowRejectForm(false);
  };

  return (
    <div className="view-container split-layout-view">
      {/* Left Pane: Requests List */}
      <div className="split-left-pane">
        <h3 className="section-title">Verification Queue</h3>
        <div className="request-list-wrapper">
          {requests.map((req) => (
            <button
              key={req.id}
              className={`request-list-item ${selectedId === req.id ? 'active' : ''}`}
              onClick={() => {
                setSelectedId(req.id);
                setShowRejectForm(false);
              }}
            >
              <div className={`avatar av-${req.user.color} request-avatar`}>
                {req.user.initials}
              </div>
              <div className="request-info-compact">
                <span className="request-name">{req.user.name}</span>
                <span className="request-meta-text">{req.docType}</span>
              </div>
              <span className={`status-badge status-${req.status}`}>
                {req.status.toUpperCase()}
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* Right Pane: Document Auditor */}
      <div className="split-right-pane">
        {selectedRequest ? (
          <div className="auditor-panel">
            <div className="auditor-header">
              <div className="auditor-title-group">
                <h3>Audit User details</h3>
                <p>Verify document legitimacy and matching selfie portrait.</p>
              </div>
              <span className={`status-badge status-${selectedRequest.status} badge-large`}>
                {selectedRequest.status.toUpperCase()}
              </span>
            </div>

            <div className="auditor-profile-card">
              <div className={`avatar av-${selectedRequest.user.color} auditor-avatar`}>
                {selectedRequest.user.initials}
              </div>
              <div className="auditor-profile-info">
                <h4>{selectedRequest.user.name}</h4>
                <p>{selectedRequest.user.email}</p>
                <div className="doc-meta-badge">
                  <FileText size={12} />
                  <span>{selectedRequest.docType}: <strong>{selectedRequest.docNumber}</strong></span>
                </div>
              </div>
            </div>

            {/* Document Preview Grid */}
            <div className="doc-preview-grid">
              <div className="preview-container-box">
                <span className="preview-label">Document Photo</span>
                <div className="preview-image-wrapper">
                  <img src={selectedRequest.docImage} alt="Document Preview" className="preview-img" style={{ cursor: 'zoom-in' }} onClick={() => setExpandedImage(selectedRequest.docImage)} />
                </div>
              </div>

              <div className="preview-container-box">
                <span className="preview-label">User Selfie Verification</span>
                <div className="preview-image-wrapper">
                  <img src={selectedRequest.selfieImage} alt="User Selfie Preview" className="preview-img" style={{ cursor: 'zoom-in' }} onClick={() => setExpandedImage(selectedRequest.selfieImage)} />
                </div>
              </div>
            </div>

            {selectedRequest.status === 'pending' ? (
              <div className="auditor-actions-area">
                {!showRejectForm ? (
                  <div className="auditor-action-buttons">
                    <button
                      className="btn btn-primary approve-btn"
                      onClick={() => handleApprove(selectedRequest.id)}
                    >
                      <ShieldCheck size={14} /> Approve Verification
                    </button>
                    <button
                      className="btn reject-btn"
                      onClick={() => setShowRejectForm(true)}
                    >
                      <ShieldAlert size={14} /> Reject Verification
                    </button>
                  </div>
                ) : (
                  <div className="reject-reason-form">
                    <label htmlFor="reject-textarea" className="form-label">
                      Rejection Reason (Visible to user)
                    </label>
                    <textarea
                      id="reject-textarea"
                      className="form-textarea"
                      placeholder="Please state why the verification was rejected (e.g. document photo is blurry, names do not match)..."
                      value={rejectReason}
                      onChange={(e) => setRejectReason(e.target.value)}
                    />
                    <div className="form-action-buttons">
                      <button
                        className="btn btn-primary confirm-reject-btn"
                        onClick={() => handleReject(selectedRequest.id)}
                        disabled={!rejectReason.trim()}
                      >
                        Submit Rejection
                      </button>
                      <button
                        className="btn cancel-btn"
                        onClick={() => {
                          setShowRejectForm(false);
                          setRejectReason('');
                        }}
                      >
                        Cancel
                      </button>
                    </div>
                  </div>
                )}
              </div>
            ) : (
              <div className="auditor-result-banner">
                {selectedRequest.status === 'approved' ? (
                  <div className="result-approved">
                    <CheckCircle size={16} />
                    <span>This user was approved successfully and their account has been verified.</span>
                  </div>
                ) : (
                  <div className="result-rejected">
                    <XCircle size={16} />
                    <span>
                      This request was rejected. Reason: <em>"{selectedRequest.reason}"</em>
                    </span>
                  </div>
                )}
              </div>
            )}
          </div>
        ) : (
          <div className="auditor-empty-state">
            <CheckCircle size={40} className="empty-auditor-icon" />
            <p>All verification requests have been audited!</p>
          </div>
        )}
      </div>

      {/* Lightbox for Document Expansion */}
      {expandedImage && (
        <div className="lightbox-overlay" onClick={() => setExpandedImage(null)}>
          <div className="lightbox-content" onClick={(e) => e.stopPropagation()}>
            <img src={expandedImage} alt="Expanded Preview" className="lightbox-img" />
            <button className="btn btn-close-lightbox" onClick={() => setExpandedImage(null)}>Close</button>
          </div>
        </div>
      )}
    </div>
  );
}
