import { TrendingUp, TrendingDown } from 'lucide-react';
import { metrics } from '../../data/mockData';

export default function MetricCards() {
  return (
    <div className="metrics-grid">
      {metrics.map((m) => (
        <div key={m.label} className="metric-card">
          <div className="metric-label">{m.label}</div>
          <div className="metric-value">{m.value}</div>
          <div className={`metric-sub ${m.trend === 'up' ? 'trend-up' : 'trend-down'}`}>
            {m.trend === 'up' ? <TrendingUp size={12} /> : <TrendingDown size={12} />}
            <span>{m.sub}</span>
          </div>
        </div>
      ))}
    </div>
  );
}
