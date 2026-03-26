export interface PlannerEvent {
  id: string;
  title: string;
  type: 'Mission' | 'Briefing' | 'Maintenance' | 'Training' | 'Patrol' | 'Meeting';
  date: string;
  startTime: string;
  endTime: string;
  location: string;
  participants: string[];
  description: string;
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Cancelled';
}

export const plannerEvents: PlannerEvent[] = [
  {
    id: 'EVT-001',
    title: 'Morning Briefing',
    type: 'Briefing',
    date: '2024-01-15',
    startTime: '06:00',
    endTime: '06:45',
    location: 'Briefing Room A',
    participants: ['PLT-001', 'PLT-002', 'PLT-003'],
    description: 'Daily operations briefing and mission assignments.',
    priority: 'High',
    status: 'Completed'
  },
  {
    id: 'EVT-002',
    title: 'Northern Patrol',
    type: 'Patrol',
    date: '2024-01-15',
    startTime: '07:00',
    endTime: '11:00',
    location: 'Sector 7-Alpha',
    participants: ['PLT-001', 'PLT-002'],
    description: 'Routine patrol of northern airspace perimeter.',
    priority: 'High',
    status: 'In Progress'
  },
  {
    id: 'EVT-003',
    title: 'F-35 Systems Training',
    type: 'Training',
    date: '2024-01-15',
    startTime: '09:00',
    endTime: '12:00',
    location: 'Simulator Bay',
    participants: ['PLT-006', 'PLT-008'],
    description: 'Advanced avionics and weapons systems training.',
    priority: 'Medium',
    status: 'Scheduled'
  },
  {
    id: 'EVT-004',
    title: 'A-10 Engine Inspection',
    type: 'Maintenance',
    date: '2024-01-15',
    startTime: '08:00',
    endTime: '16:00',
    location: 'Maintenance Bay 2',
    participants: ['Maintenance Crew Alpha'],
    description: 'Complete engine inspection and oil change for AC-005.',
    priority: 'High',
    status: 'In Progress'
  },
  {
    id: 'EVT-005',
    title: 'Operations Planning Meeting',
    type: 'Meeting',
    date: '2024-01-15',
    startTime: '14:00',
    endTime: '15:30',
    location: 'Command Center',
    participants: ['PLT-001', 'PLT-003', 'PLT-007'],
    description: 'Weekly operations planning and resource allocation.',
    priority: 'Medium',
    status: 'Scheduled'
  },
  {
    id: 'EVT-006',
    title: 'Coastal Recon Mission',
    type: 'Mission',
    date: '2024-01-15',
    startTime: '14:00',
    endTime: '18:00',
    location: 'Coastal Zone Delta',
    participants: ['PLT-003'],
    description: 'Intelligence gathering mission over coastal installations.',
    priority: 'High',
    status: 'Scheduled'
  },
  {
    id: 'EVT-007',
    title: 'Night Ops Briefing',
    type: 'Briefing',
    date: '2024-01-15',
    startTime: '19:00',
    endTime: '19:45',
    location: 'Briefing Room B',
    participants: ['PLT-002', 'PLT-005'],
    description: 'Pre-mission briefing for night patrol operations.',
    priority: 'High',
    status: 'Scheduled'
  },
  {
    id: 'EVT-008',
    title: 'Formation Flight Training',
    type: 'Training',
    date: '2024-01-16',
    startTime: '09:00',
    endTime: '12:00',
    location: 'Training Area Bravo',
    participants: ['PLT-006', 'PLT-008'],
    description: 'Multi-ship formation flying exercises.',
    priority: 'Low',
    status: 'Scheduled'
  },
  {
    id: 'EVT-009',
    title: 'VIP Escort Mission',
    type: 'Mission',
    date: '2024-01-17',
    startTime: '08:00',
    endTime: '14:00',
    location: 'Route Alpha-Charlie',
    participants: ['PLT-001', 'PLT-004', 'PLT-005'],
    description: 'High-priority VIP transport escort.',
    priority: 'Critical',
    status: 'Scheduled'
  },
  {
    id: 'EVT-010',
    title: 'Squadron Assembly',
    type: 'Meeting',
    date: '2024-01-16',
    startTime: '07:00',
    endTime: '08:00',
    location: 'Main Hangar',
    participants: ['All Personnel'],
    description: 'Monthly squadron assembly and announcements.',
    priority: 'Medium',
    status: 'Scheduled'
  },
  {
    id: 'EVT-011',
    title: 'Eastern Patrol',
    type: 'Patrol',
    date: '2024-01-16',
    startTime: '10:00',
    endTime: '14:00',
    location: 'Sector 3-Echo',
    participants: ['PLT-005'],
    description: 'Standard patrol of eastern approach corridors.',
    priority: 'Medium',
    status: 'Scheduled'
  },
  {
    id: 'EVT-012',
    title: 'Radar Calibration',
    type: 'Maintenance',
    date: '2024-01-16',
    startTime: '02:00',
    endTime: '06:00',
    location: 'Radar Tower',
    participants: ['Tech Team Bravo'],
    description: 'Scheduled calibration of primary radar systems.',
    priority: 'Medium',
    status: 'Scheduled'
  }
];

export const getEventsByDate = (date: string): PlannerEvent[] => {
  return plannerEvents.filter(e => e.date === date);
};

export const getEventsByType = (type: PlannerEvent['type']): PlannerEvent[] => {
  return plannerEvents.filter(e => e.type === type);
};

export const getUpcomingEvents = (count: number = 5): PlannerEvent[] => {
  const now = new Date();
  return plannerEvents
    .filter(e => new Date(`${e.date}T${e.startTime}`) >= now)
    .sort((a, b) => new Date(`${a.date}T${a.startTime}`).getTime() - new Date(`${b.date}T${b.startTime}`).getTime())
    .slice(0, count);
};

// Generate calendar data for a month
export const generateCalendarData = (year: number, month: number) => {
  const firstDay = new Date(year, month, 1);
  const lastDay = new Date(year, month + 1, 0);
  const days = [];

  for (let d = 1; d <= lastDay.getDate(); d++) {
    const dateStr = `${year}-${String(month + 1).padStart(2, '0')}-${String(d).padStart(2, '0')}`;
    const events = getEventsByDate(dateStr);
    days.push({
      day: d,
      date: dateStr,
      events: events,
      hasEvents: events.length > 0
    });
  }

  return {
    year,
    month,
    firstDayOfWeek: firstDay.getDay(),
    days
  };
};

export const eventTemplates = {
  patrol: {
    type: 'Patrol' as const,
    duration: 4,
    priority: 'Medium' as const,
    description: 'Standard airspace patrol mission.'
  },
  briefing: {
    type: 'Briefing' as const,
    duration: 0.75,
    priority: 'High' as const,
    description: 'Pre-mission briefing session.'
  },
  maintenance: {
    type: 'Maintenance' as const,
    duration: 8,
    priority: 'Medium' as const,
    description: 'Scheduled maintenance operation.'
  },
  training: {
    type: 'Training' as const,
    duration: 3,
    priority: 'Low' as const,
    description: 'Pilot training exercise.'
  }
};
