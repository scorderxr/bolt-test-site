import { useState } from 'react';
import HUDPanel from '../../components/HUDPanel';
import PageTransition from '../../components/PageTransition';
import './FlightPlan.css';

interface Waypoint {
  id: string;
  name: string;
  type: 'departure' | 'waypoint' | 'target' | 'refuel' | 'landing';
  coordinates: string;
  altitude: string;
  speed: string;
  eta: string;
  distance: string;
}

interface FlightPlanData {
  id: string;
  name: string;
  callsign: string;
  aircraft: string;
  status: 'active' | 'planned' | 'completed';
  departure: string;
  arrival: string;
  totalDistance: string;
  estimatedTime: string;
  fuelRequired: string;
  waypoints: Waypoint[];
}

const FlightPlan = () => {
  const [selectedPlan, setSelectedPlan] = useState<string>('fp1');

  const flightPlans: FlightPlanData[] = [
    {
      id: 'fp1',
      name: 'Operation Thunderstrike',
      callsign: 'VIPER-1',
      aircraft: 'F-22 Raptor',
      status: 'active',
      departure: 'BASE ALPHA',
      arrival: 'BASE ALPHA',
      totalDistance: '847 NM',
      estimatedTime: '2h 45m',
      fuelRequired: '12,400 lbs',
      waypoints: [
        { id: 'w1', name: 'BASE ALPHA', type: 'departure', coordinates: '33°56\'N 118°24\'W', altitude: '0 ft', speed: '-', eta: '0600Z', distance: '0 NM' },
        { id: 'w2', name: 'WP CHARLIE', type: 'waypoint', coordinates: '34°12\'N 117°45\'W', altitude: 'FL350', speed: 'M 0.85', eta: '0615Z', distance: '124 NM' },
        { id: 'w3', name: 'WP DELTA', type: 'waypoint', coordinates: '34°45\'N 116°30\'W', altitude: 'FL380', speed: 'M 0.90', eta: '0635Z', distance: '287 NM' },
        { id: 'w4', name: 'TARGET ZONE', type: 'target', coordinates: '35°10\'N 115°20\'W', altitude: 'FL250', speed: 'M 0.75', eta: '0700Z', distance: '412 NM' },
        { id: 'w5', name: 'WP ECHO', type: 'waypoint', coordinates: '34°50\'N 116°00\'W', altitude: 'FL320', speed: 'M 0.85', eta: '0730Z', distance: '556 NM' },
        { id: 'w6', name: 'REFUEL POINT', type: 'refuel', coordinates: '34°20\'N 117°10\'W', altitude: 'FL280', speed: 'M 0.70', eta: '0800Z', distance: '689 NM' },
        { id: 'w7', name: 'BASE ALPHA', type: 'landing', coordinates: '33°56\'N 118°24\'W', altitude: '0 ft', speed: '-', eta: '0845Z', distance: '847 NM' },
      ]
    },
    {
      id: 'fp2',
      name: 'Recon Mission Delta',
      callsign: 'SHADOW-2',
      aircraft: 'MQ-9 Reaper',
      status: 'planned',
      departure: 'BASE BRAVO',
      arrival: 'BASE BRAVO',
      totalDistance: '1,240 NM',
      estimatedTime: '8h 30m',
      fuelRequired: '3,200 lbs',
      waypoints: [
        { id: 'w1', name: 'BASE BRAVO', type: 'departure', coordinates: '32°45\'N 117°10\'W', altitude: '0 ft', speed: '-', eta: '0400Z', distance: '0 NM' },
        { id: 'w2', name: 'RECON AREA 1', type: 'target', coordinates: '33°30\'N 115°45\'W', altitude: 'FL250', speed: '180 kts', eta: '0530Z', distance: '320 NM' },
        { id: 'w3', name: 'RECON AREA 2', type: 'target', coordinates: '34°15\'N 114°30\'W', altitude: 'FL250', speed: '180 kts', eta: '0730Z', distance: '620 NM' },
        { id: 'w4', name: 'BASE BRAVO', type: 'landing', coordinates: '32°45\'N 117°10\'W', altitude: '0 ft', speed: '-', eta: '1230Z', distance: '1,240 NM' },
      ]
    },
    {
      id: 'fp3',
      name: 'Training Flight 7A',
      callsign: 'EAGLE-3',
      aircraft: 'T-38 Talon',
      status: 'completed',
      departure: 'BASE CHARLIE',
      arrival: 'BASE CHARLIE',
      totalDistance: '380 NM',
      estimatedTime: '1h 15m',
      fuelRequired: '4,800 lbs',
      waypoints: [
        { id: 'w1', name: 'BASE CHARLIE', type: 'departure', coordinates: '35°20\'N 119°05\'W', altitude: '0 ft', speed: '-', eta: '1000Z', distance: '0 NM' },
        { id: 'w2', name: 'PRACTICE AREA', type: 'waypoint', coordinates: '35°45\'N 118°30\'W', altitude: 'FL200', speed: '350 kts', eta: '1020Z', distance: '95 NM' },
        { id: 'w3', name: 'BASE CHARLIE', type: 'landing', coordinates: '35°20\'N 119°05\'W', altitude: '0 ft', speed: '-', eta: '1115Z', distance: '380 NM' },
      ]
    },
  ];

  const currentPlan = flightPlans.find(p => p.id === selectedPlan) || flightPlans[0];

  const getWaypointIcon = (type: string) => {
    switch (type) {
      case 'departure':
      case 'landing':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M21 16v-2l-8-5V3.5a1.5 1.5 0 00-3 0V9l-8 5v2l8-2.5V19l-2 1.5V22l3.5-1 3.5 1v-1.5L13 19v-5.5l8 2.5z" />
          </svg>
        );
      case 'target':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="10" />
            <circle cx="12" cy="12" r="6" />
            <circle cx="12" cy="12" r="2" />
          </svg>
        );
      case 'refuel':
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M3 22h12a2 2 0 0 0 2-2V7.5L14 2H5a2 2 0 0 0-2 2v18z" />
            <path d="M14 2v6h6" />
            <path d="M9 18v-6" />
            <path d="M12 18v-1" />
            <path d="M6 18v-3" />
          </svg>
        );
      default:
        return (
          <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="12" cy="12" r="3" />
            <path d="M12 2v4" />
            <path d="M12 18v4" />
            <path d="M2 12h4" />
            <path d="M18 12h4" />
          </svg>
        );
    }
  };

  return (
    <PageTransition>
      <div className="flight-plan">
        <header className="flight-plan__header">
          <div>
            <h1 className="flight-plan__title">FLIGHT PLAN</h1>
            <p className="flight-plan__subtitle">Route Navigation & Waypoint Management</p>
          </div>
        </header>

        <div className="flight-plan__content">
          {/* Plan Selector */}
          <div className="flight-plan__selector">
            <HUDPanel title="Flight Plans">
              <div className="flight-plan__list">
                {flightPlans.map(plan => (
                  <div
                    key={plan.id}
                    className={`flight-plan__list-item ${selectedPlan === plan.id ? 'flight-plan__list-item--active' : ''}`}
                    onClick={() => setSelectedPlan(plan.id)}
                  >
                    <div className="flight-plan__list-info">
                      <h4 className="flight-plan__list-name">{plan.name}</h4>
                      <span className="flight-plan__list-callsign">{plan.callsign}</span>
                    </div>
                    <span className={`flight-plan__list-status flight-plan__list-status--${plan.status}`}>
                      {plan.status}
                    </span>
                  </div>
                ))}
              </div>
            </HUDPanel>
          </div>

          {/* Main Content */}
          <div className="flight-plan__main">
            {/* Plan Overview */}
            <HUDPanel title={currentPlan.name}>
              <div className="flight-plan__overview">
                <div className="flight-plan__overview-grid">
                  <div className="flight-plan__overview-item">
                    <span className="flight-plan__overview-label">Callsign</span>
                    <span className="flight-plan__overview-value">{currentPlan.callsign}</span>
                  </div>
                  <div className="flight-plan__overview-item">
                    <span className="flight-plan__overview-label">Aircraft</span>
                    <span className="flight-plan__overview-value">{currentPlan.aircraft}</span>
                  </div>
                  <div className="flight-plan__overview-item">
                    <span className="flight-plan__overview-label">Departure</span>
                    <span className="flight-plan__overview-value">{currentPlan.departure}</span>
                  </div>
                  <div className="flight-plan__overview-item">
                    <span className="flight-plan__overview-label">Arrival</span>
                    <span className="flight-plan__overview-value">{currentPlan.arrival}</span>
                  </div>
                  <div className="flight-plan__overview-item flight-plan__overview-item--highlight">
                    <span className="flight-plan__overview-label">Total Distance</span>
                    <span className="flight-plan__overview-value">{currentPlan.totalDistance}</span>
                  </div>
                  <div className="flight-plan__overview-item flight-plan__overview-item--highlight">
                    <span className="flight-plan__overview-label">Est. Flight Time</span>
                    <span className="flight-plan__overview-value">{currentPlan.estimatedTime}</span>
                  </div>
                  <div className="flight-plan__overview-item flight-plan__overview-item--highlight">
                    <span className="flight-plan__overview-label">Fuel Required</span>
                    <span className="flight-plan__overview-value">{currentPlan.fuelRequired}</span>
                  </div>
                  <div className="flight-plan__overview-item">
                    <span className="flight-plan__overview-label">Status</span>
                    <span className={`flight-plan__overview-status flight-plan__overview-status--${currentPlan.status}`}>
                      {currentPlan.status.toUpperCase()}
                    </span>
                  </div>
                </div>
              </div>
            </HUDPanel>

            {/* Route Visualization */}
            <HUDPanel title="Route Map">
              <div className="flight-plan__map">
                <div className="flight-plan__map-grid"></div>
                <svg className="flight-plan__route-line" viewBox="0 0 100 100" preserveAspectRatio="none">
                  <defs>
                    <linearGradient id="routeGradient" x1="0%" y1="0%" x2="100%" y2="0%">
                      <stop offset="0%" stopColor="var(--accent)" stopOpacity="0.3" />
                      <stop offset="50%" stopColor="var(--accent)" stopOpacity="1" />
                      <stop offset="100%" stopColor="var(--accent)" stopOpacity="0.3" />
                    </linearGradient>
                  </defs>
                  <polyline
                    points="10,80 25,60 45,45 60,30 75,45 85,55 90,80"
                    fill="none"
                    stroke="url(#routeGradient)"
                    strokeWidth="0.5"
                    strokeDasharray="2,1"
                  />
                </svg>
                {currentPlan.waypoints.map((wp, wpIndex) => {
                  const positions = [
                    { x: 10, y: 80 },
                    { x: 25, y: 60 },
                    { x: 45, y: 45 },
                    { x: 60, y: 30 },
                    { x: 75, y: 45 },
                    { x: 85, y: 55 },
                    { x: 90, y: 80 },
                  ];
                  const pos = positions[wpIndex] || { x: 50, y: 50 };
                  return (
                    <div
                      key={wp.id}
                      className={`flight-plan__map-point flight-plan__map-point--${wp.type}`}
                      style={{ left: `${pos.x}%`, top: `${pos.y}%` }}
                      title={wp.name}
                    >
                      <span className="flight-plan__map-point-label">{wp.name}</span>
                    </div>
                  );
                })}
              </div>
            </HUDPanel>

            {/* Waypoints Table */}
            <HUDPanel title="Waypoint Sequence">
              <div className="flight-plan__waypoints">
                <div className="flight-plan__waypoints-header">
                  <span>Waypoint</span>
                  <span>Coordinates</span>
                  <span>Altitude</span>
                  <span>Speed</span>
                  <span>ETA</span>
                  <span>Distance</span>
                </div>
                {currentPlan.waypoints.map((wp) => (
                  <div key={wp.id} className={`flight-plan__waypoint flight-plan__waypoint--${wp.type}`}>
                    <div className="flight-plan__waypoint-name">
                      <span className="flight-plan__waypoint-icon">
                        {getWaypointIcon(wp.type)}
                      </span>
                      <div>
                        <span className="flight-plan__waypoint-label">{wp.name}</span>
                        <span className="flight-plan__waypoint-type">{wp.type}</span>
                      </div>
                    </div>
                    <span className="flight-plan__waypoint-coord">{wp.coordinates}</span>
                    <span className="flight-plan__waypoint-alt">{wp.altitude}</span>
                    <span className="flight-plan__waypoint-speed">{wp.speed}</span>
                    <span className="flight-plan__waypoint-eta">{wp.eta}</span>
                    <span className="flight-plan__waypoint-dist">{wp.distance}</span>
                  </div>
                ))}
              </div>
            </HUDPanel>
          </div>
        </div>
      </div>
    </PageTransition>
  );
};

export default FlightPlan;
