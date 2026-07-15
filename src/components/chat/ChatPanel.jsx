import { useState, useEffect, useRef } from 'react';
import { Send, CheckCircle, ShieldAlert, MessageCircle, Shield, Mic, MessageSquare } from 'lucide-react';

const CANNED_RESPONSES = [
  "Hello! How can I help you today?",
  "I'm looking into this right away.",
  "Could you please provide your transaction ID?",
  "I have escalated this issue to our Admin team.",
  "Your ticket has been fully resolved. Have a great day!"
];

export default function ChatPanel({ ticket, onSend, onResolve, onSendAdminMessage, onEscalate }) {
  const [activeTab, setActiveTab] = useState('user'); // 'user' or 'admin'
  const [input, setInput] = useState('');
  const [adminInput, setAdminInput] = useState('');
  const userChatBottomRef = useRef(null);
  const adminChatBottomRef = useRef(null);

  // Auto-scroll to bottom of active chat
  useEffect(() => {
    if (activeTab === 'user') {
      userChatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    } else {
      adminChatBottomRef.current?.scrollIntoView({ behavior: 'smooth' });
    }
  }, [ticket?.messages, ticket?.adminMessages, activeTab]);

  if (!ticket) {
    return (
      <div className="chat-panel chat-empty">
        <MessageCircle size={36} className="empty-chat-icon" />
        <p>Select a message thread to start support</p>
      </div>
    );
  }

  const handleSendUser = () => {
    const text = input.trim();
    if (!text) return;
    onSend(ticket.id, text);
    setInput('');
  };

  const handleSendAdmin = () => {
    const text = adminInput.trim();
    if (!text) return;
    onSendAdminMessage(ticket.id, text);
    setAdminInput('');
  };

  const handleKeyDownUser = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendUser();
    }
  };

  const handleKeyDownAdmin = (e) => {
    if (e.key === 'Enter' && !e.shiftKey) {
      e.preventDefault();
      handleSendAdmin();
    }
  };

  return (
    <div className="chat-panel">
      {/* Header containing metadata and state */}
      <div className="chat-header">
        <div className={`avatar av-${ticket.user.color}`} style={{ width: 34, height: 34, fontSize: 12 }}>
          {ticket.user.initials}
        </div>
        <div className="chat-header-info">
          <div className="chat-name">{ticket.user.name}</div>
          <div className="chat-sub">
            {ticket.id} · Category: <strong style={{ color: 'var(--text-accent)' }}>{ticket.category}</strong>
          </div>
        </div>
        
        <div className="chat-header-actions">
          {ticket.escalated && (
            <button 
              className="escalated-tag" 
              style={{ border: 'none', cursor: 'pointer', fontFamily: 'inherit' }}
              onClick={() => onEscalate && onEscalate(ticket.id)}
              title="Escalated to Admin"
            >
              <Shield size={11} /> Escalated
            </button>
          )}
          {ticket.status !== 'resolved' ? (
            <button
              className="btn btn-resolve"
              onClick={() => onResolve(ticket.id)}
              title="Mark as resolved"
            >
              <CheckCircle size={13} aria-hidden="true" /> Resolve
            </button>
          ) : (
            <button 
              className="resolved-tag" 
              style={{ border: 'none', background: 'rgba(34, 197, 94, 0.1)', cursor: 'pointer', fontFamily: 'inherit', display: 'flex', alignItems: 'center', gap: '6px', padding: '4px 8px', borderRadius: '4px' }}
              onClick={() => onResolve && onResolve(ticket.id)}
              title="Ticket Resolved"
            >
              <CheckCircle size={13} /> Resolved
            </button>
          )}
        </div>
      </div>

      {/* Tab Selector for User vs Admin Intermediary Chats */}
      <div className="chat-tab-bar">
        <button 
          className={`chat-tab ${activeTab === 'user' ? 'active' : ''}`}
          onClick={() => setActiveTab('user')}
        >
          <MessageCircle size={14} />
          <span>Chat with User</span>
        </button>
        <button 
          className={`chat-tab ${activeTab === 'admin' ? 'active' : ''}`}
          onClick={() => setActiveTab('admin')}
        >
          <ShieldAlert size={14} />
          <span>Admin Escalation</span>
          {ticket.escalated && <span className="tab-indicator-dot" />}
        </button>
      </div>

      {/* Main chat panes */}
      {activeTab === 'user' ? (
        <div className="chat-content-wrapper">
          <div className="chat-messages" role="log" aria-live="polite" aria-label="Conversation messages">
            {ticket.messages.map((msg) => (
              <div key={msg.id} className={`msg msg-${msg.from}`}>
                <div className="msg-bubble">{msg.text}</div>
                <div className="msg-time">{msg.time}</div>
              </div>
            ))}
            <div ref={userChatBottomRef} />
          </div>

          {ticket.status !== 'resolved' && (
            <div className="canned-responses-bar">
              {CANNED_RESPONSES.map((resp, i) => (
                <button 
                  key={i} 
                  className="canned-btn" 
                  onClick={() => setInput(resp)}
                  title="Use quick reply"
                >
                  <MessageSquare size={12} style={{ marginRight: 4, display: 'inline' }} />
                  {resp}
                </button>
              ))}
            </div>
          )}

          <div className="chat-input-area">
            <input
              className="chat-input"
              placeholder={ticket.status === 'resolved' ? "This ticket has been resolved" : "Type a reply to user..."}
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyDown={handleKeyDownUser}
              aria-label="Reply message"
              disabled={ticket.status === 'resolved'}
            />
            <button
              className="send-btn mic-btn"
              disabled={ticket.status === 'resolved'}
              title="Record Voice Message"
            >
              <Mic size={15} aria-hidden="true" />
            </button>
            <button
              className="send-btn"
              onClick={handleSendUser}
              disabled={!input.trim() || ticket.status === 'resolved'}
              aria-label="Send message"
              title="Send Text Message"
            >
              <Send size={15} aria-hidden="true" />
            </button>
          </div>
        </div>
      ) : (
        <div className="chat-content-wrapper admin-wrapper">
          {!ticket.escalated ? (
            <div className="admin-escalate-placeholder">
              <ShieldAlert size={40} className="escalate-icon" />
              <h3>Intermediary Admin Escalation</h3>
              <p>
                Need support team assistance or system-level permission to resolve this? 
                Escalate this ticket to the Admin. You will be able to leave internal notes and coordinate.
              </p>
              <button 
                className="btn btn-primary escalate-btn"
                onClick={() => onEscalate(ticket.id)}
              >
                <Shield size={14} /> Escalate Ticket to Admin
              </button>
            </div>
          ) : (
            <>
              <div className="admin-info-banner">
                <span>⚠️ Internal Admin Communication. This thread is invisible to the user.</span>
              </div>
              
              <div className="chat-messages admin-chat-messages" role="log" aria-live="polite">
                {ticket.adminMessages.map((msg) => (
                  <div key={msg.id} className={`msg msg-${msg.from === 'admin' ? 'user admin-msg' : 'agent'}`}>
                    <span className="msg-sender-label">
                      {msg.from === 'admin' ? 'System Admin' : 'You (Intermediary)'}
                    </span>
                    <div className="msg-bubble">{msg.text}</div>
                    <div className="msg-time">{msg.time}</div>
                  </div>
                ))}
                <div ref={adminChatBottomRef} />
              </div>

              <div className="chat-input-area">
                <input
                  className="chat-input admin-input"
                  placeholder="Send an internal note to Admin..."
                  value={adminInput}
                  onChange={(e) => setAdminInput(e.target.value)}
                  onKeyDown={handleKeyDownAdmin}
                  aria-label="Internal admin note"
                />
                <button
                  className="send-btn admin-send-btn"
                  onClick={handleSendAdmin}
                  disabled={!adminInput.trim()}
                  aria-label="Send internal note"
                >
                  <Send size={15} aria-hidden="true" />
                </button>
              </div>
            </>
          )}
        </div>
      )}
    </div>
  );
}
