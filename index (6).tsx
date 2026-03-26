import { useState } from 'react';
import PageTransition from '../../components/PageTransition';
import './CarouselDashboard.css';

interface OpsCard {
  id: string;
  codeName: string;
  status: 'active' | 'pending' | 'completed' | 'on-hold';
  type: string;
  commander: string;
  progress: number;
  aircraft: number;
  personnel: number;
  startTime: string;
  eta: string;
  priority: 'critical' | 'high' | 'medium' | 'low';
  location: string;
  commsChannel: string;
  lastUpdate: string;
  objectives: { name: string; complete: boolean }[];
}

const CarouselDashboard = () => {
  const [selectedCard, setSelectedCard] = useState<string | null>(null);

  const opsCards: OpsCard[] = [
    {
      id: 'op1',
      codeName: 'THUNDERSTRIKE',
      status: 'active',
      type: 'Strike',
      commander: 'Col. Mitchell',
      progress: 67,
      aircraft: 4,
      personnel: 12,
      startTime: '0600Z',
      eta: '1200Z',
      priority: 'critical',
      location: 'Sector 7-A',
      commsChannel: 'FREQ 243.5',
      lastUpdate: '2 min ago',
      objectives: [
        { name: 'Reach target zone', complete: true },
        { name: 'Neutralize primary target', complete: false },
        { name: 'Extract & RTB', complete: false },
      ]
    },
    {
      id: 'op2',
      codeName: 'SHADOW WATCH',
      status: 'active',
      type: 'Recon',
      commander: 'Lt. Col. Chen',
      progress: 45,
      aircraft: 2,
      personnel: 6,
      startTime: '0400Z',
      eta: '0400Z+1',
      priority: 'high',
      location: 'Coastal Delta',
      commsChannel: 'FREQ 251.0',
      lastUpdate: '5 min ago',
      objectives: [
        { name: 'Establish surveillance', complete: true },
        { name: 'Track naval movements', complete: false },
        { name: 'Signal intercept', complete: false },
      ]
    },
    {
      id: 'op3',
      codeName: 'IRON SHIELD',
      status: 'pending',
      type: 'Patrol',
      commander: 'Maj. Hayes',
      progress: 0,
      aircraft: 6,
      personnel: 18,
      startTime: '0800Z',
      eta: '1600Z',
      priority: 'medium',
      location: 'Northern Border',
      commsChannel: 'FREQ 265.0',
      lastUpdate: 'Scheduled',
      objectives: [
        { name: 'Maintain CAP', complete: false },
        { name: 'Identify contacts', complete: false },
        { name: 'Coordinate with GCI', complete: false },
      ]
    },
    {
      id: 'op4',
      codeName: 'GUARDIAN ANGEL',
      status: 'completed',
      type: 'Escort',
      commander: 'Capt. Brooks',
      progress: 100,
      aircraft: 5,
      personnel: 15,
      startTime: '1000Z',
      eta: '1400Z',
      priority: 'high',
      location: 'Corridor Bravo',
      commsChannel: 'FREQ 259.0',
      lastUpdate: '1 hr ago',
      objectives: [
        { name: 'Escort VIP transport', complete: true },
        { name: 'Threat neutralization', complete: true },
        { name: 'Safe delivery', complete: true },
      ]
    },
    {
      id: 'op5',
      codeName: 'STEEL TALON',
      status: 'on-hold',
      type: 'Training',
      commander: 'Lt. Col. Stone',
      progress: 25,
      aircraft: 8,
      personnel: 24,
      startTime: 'TBD',
      eta: 'TBD',
      priority: 'low',
      location: 'Training Range',
      commsChannel: 'FREQ 270.0',
      lastUpdate: 'On hold - weather',
      objectives: [
        { name: 'BFM training', complete: true },
        { name: 'Formation flying', complete: false },
        { name: 'Pilot evaluation', complete: false },
      ]
    },
    {
      id: 'op6',
      codeName: 'NIGHT HAWK',
      status: 'pending',
      type: 'Strike',
      commander: 'Maj. Wilson',
      progress: 0,
      aircraft: 3,
      personnel: 9,
      startTime: '2200Z',
      eta: '0400Z+1',
      priority: 'critical',
      location: 'Target Zone Echo',
      commsChannel: 'FREQ 248.0',
      lastUpdate: 'Briefing @ 2000Z',
      objectives: [
        { name: 'Night infiltration', complete: false },
        { name: 'Target destruction', complete: false },
        { name: 'Exfiltration', complete: false },
      ]
    },
  ];

  const activeOps = opsCards.filter(op => op.status === 'active');
  const pendingOps = opsCards.filter(op => op.status === 'pending');

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'active': return 'var(--success)';
      case 'pending': return 'var(--accent)';
      case 'completed': return 'var(--muted)';
      case 'on-hold': return 'var(--warning)';
      default: return 'var(--muted)';
    }
  };

  const getPriorityIcon = (priority: string) => {
    switch (priority) {
      case 'critical':
        return <span className="ops-card__priority ops-card__priority--critical">CRITICAL</span>;
      case 'high':
        return <span className="ops-card__priority ops-card__priority--high">HIGH</span>;
      case 'medium':
        return <span className="ops-card__priority ops-card__priority--medium">MED</span>;
      case 'low':
        return <span className="ops-card__priority ops-card__priority--low">LOW</span>;
      default:
        return null;
    }
  };

  return (
    <PageTransition>
      <div className="ops-cards">
        <header className="ops-cards__header">
          <div>
            <h1 className="ops-cards__title">OPS CARDS</h1>
            <p className="ops-cards__subtitle">Active Operations Overview</p>
          </div>
          <div className="ops-cards__summary">
            <div className="ops-cards__summary-item ops-cards__summary-item--active">
              <span className="ops-cards__summary-value">{activeOps.length}</span>
              <span className="ops-cards__summary-label">Active</span>
            </div>
            <div className="ops-cards__summary-item">
              <span className="ops-cards__summary-value">{pendingOps.length}</span>
              <span className="ops-cards__summary-label">Pending</span>
            </div>
            <div className="ops-cards__summary-item">
              <span className="ops-cards__summary-value">{opsCards.reduce((acc, op) => acc + op.aircraft, 0)}</span>
              <span className="ops-cards__summary-label">Aircraft</span>
            </div>
            <div className="ops-cards__summary-item">
              <span className="ops-cards__summary-value">{opsCards.reduce((acc, op) => acc + op.personnel, 0)}</span>
              <span className="ops-cards__summary-label">Personnel</span>
            </div>
          </div>
        </header>

        <div className="ops-cards__grid">
          {opsCards.map(op => (
            <div
              key={op.id}
              className={`ops-card ops-card--${op.status} ${selectedCard === op.id ? 'ops-card--selected' : ''}`}
              onClick={() => setSelectedCard(selectedCard === op.id ? null : op.id)}
            >
              {/* Card Header */}
              <div className="ops-card__header">
                <div className="ops-card__status-indicator" style={{ background: getStatusColor(op.status) }}></div>
                <div className="ops-card__title-area">
                  <h3 className="ops-card__codename">{op.codeName}</h3>
                  <span className="ops-card__type">{op.type}</span>
                </div>
                {getPriorityIcon(op.priority)}
              </div>

              {/* Progress Bar */}
              <div className="ops-card__progress">
                <div className="ops-card__progress-bar">
                  <div
                    className="ops-card__progress-fill"
                    style={{ width: `${op.progress}%`, background: getStatusColor(op.status) }}
                  ></div>
                </div>
                <span className="ops-card__progress-text">{op.progress}%</span>
              </div>

              {/* Quick Stats */}
              <div className="ops-card__stats">
                <div className="ops-card__stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
                  </svg>
                  <span>{op.aircraft}</span>
                </div>
                <div className="ops-card__stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
                    <circle cx="9" cy="7" r="4" />
                  </svg>
                  <span>{op.personnel}</span>
                </div>
                <div className="ops-card__stat">
                  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                    <circle cx="12" cy="12" r="10" />
                    <polyline points="12 6 12 12 16 14" />
                  </svg>
                  <span>{op.startTime}</span>
                </div>
              </div>

              {/* Commander & Location */}
              <div className="ops-card__meta">
                <div className="ops-card__meta-item">
                  <span className="ops-card__meta-label">Commander</span>
                  <span className="ops-card__meta-value">{op.commander}</span>
                </div>
                <div className="ops-card__meta-item">
                  <span className="ops-card__meta-label">Location</span>
                  <span className="ops-card__meta-value">{op.location}</span>
                </div>
              </div>

              {/* Expanded Content */}
              {selectedCard === op.id && (
                <div className="ops-card__expanded">
                  <div className="ops-card__objectives">
                    <h4 className="ops-card__objectives-title">Objectives</h4>
                    {op.objectives.map((obj, idx) => (
                      <div key={idx} className={`ops-card__objective ${obj.complete ? 'ops-card__objective--complete' : ''}`}>
                        <span className="ops-card__objective-check">
                          {obj.complete ? '✓' : '○'}
                        </span>
                        <span>{obj.name}</span>
                      </div>
                    ))}
                  </div>
                  <div className="ops-card__comms">
                    <span className="ops-card__comms-label">Comms:</span>
                    <span className="ops-card__comms-value">{op.commsChannel}</span>
                  </div>
                  <div className="ops-card__update">
                    Last update: {op.lastUpdate}
                  </div>
                </div>
              )}

              {/* Status Footer */}
              <div className="ops-card__footer">
                <span className={`ops-card__status-badge ops-card__status-badge--${op.status}`}>
                  {op.status.toUpperCase()}
                </span>
                <span className="ops-card__eta">ETA: {op.eta}</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </PageTransition>
  );
};

export default CarouselDashboard;
