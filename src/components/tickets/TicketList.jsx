import { Filter, Plus } from 'lucide-react';
import TicketItem from './TicketItem';
import MiniCharts from '../analytics/MiniCharts';

export default function TicketList({ tickets, selectedId, onSelect }) {
  return (
    <div className="main-panel">
      <div className="topbar">
        <h2>Live tickets</h2>
        <div className="topbar-actions">
          <button className="btn">
            <Filter size={13} aria-hidden="true" /> Filter
          </button>
          <button className="btn btn-primary">
            <Plus size={13} aria-hidden="true" /> New ticket
          </button>
        </div>
      </div>

      <div className="tickets-area">
        <div className="section-title">Active tickets</div>
        {tickets.map((ticket) => (
          <TicketItem
            key={ticket.id}
            ticket={ticket}
            isSelected={ticket.id === selectedId}
            onClick={() => onSelect(ticket.id)}
          />
        ))}
      </div>

      <MiniCharts />
    </div>
  );
}
