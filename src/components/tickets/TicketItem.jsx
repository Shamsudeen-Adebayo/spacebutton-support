const STATUS_LABELS = {
  urgent: 'Urgent',
  open: 'Open',
  pending: 'Pending',
  resolved: 'Resolved',
};

export default function TicketItem({ ticket, isSelected, onClick }) {
  const { user, subject, preview, status, time } = ticket;

  return (
    <button
      className={`ticket-item ${isSelected ? 'selected' : ''}`}
      onClick={onClick}
      aria-pressed={isSelected}
    >
      <div className={`avatar av-${user.color}`}>{user.initials}</div>

      <div className="ticket-info">
        <div className="ticket-name">{user.name}</div>
        <div className="ticket-preview">{preview}</div>
      </div>

      <div className="ticket-meta">
        <div className="ticket-time">{time}</div>
        <span className={`pill pill-${status}`}>{STATUS_LABELS[status]}</span>
      </div>
    </button>
  );
}
