export interface Mission {
  id: string;
  name: string;
  codename: string;
  type: 'Patrol' | 'Reconnaissance' | 'Combat' | 'Training' | 'Escort' | 'SAR' | 'Transport';
  status: 'Scheduled' | 'In Progress' | 'Completed' | 'Aborted' | 'Delayed';
  priority: 'Low' | 'Medium' | 'High' | 'Critical';
  startTime: string;
  endTime: string;
  assignedPilots: string[];
  aircraftId: string;
  objectives: string[];
  location: string;
  briefing: string;
  weatherCondition: string;
}

export const missions: Mission[] = [
  {
    id: 'MSN-001',
    name: 'Northern Perimeter Patrol',
    codename: 'Operation Frostbite',
    type: 'Patrol',
    status: 'In Progress',
    priority: 'High',
    startTime: '2024-01-15T06:00:00',
    endTime: '2024-01-15T10:00:00',
    assignedPilots: ['PLT-001', 'PLT-002'],
    aircraftId: 'AC-001',
    objectives: ['Secure northern airspace', 'Report anomalies', 'Intercept unauthorized aircraft'],
    location: 'Sector 7-Alpha',
    briefing: 'Standard patrol route along the northern boundary. Expect light air traffic.',
    weatherCondition: 'Clear'
  },
  {
    id: 'MSN-002',
    name: 'Coastal Reconnaissance',
    codename: 'Operation Seascan',
    type: 'Reconnaissance',
    status: 'Scheduled',
    priority: 'Medium',
    startTime: '2024-01-15T14:00:00',
    endTime: '2024-01-15T18:00:00',
    assignedPilots: ['PLT-003'],
    aircraftId: 'AC-003',
    objectives: ['Survey coastal installations', 'Document vessel movements', 'Update maritime charts'],
    location: 'Coastal Zone Delta',
    briefing: 'Intelligence gathering mission. Maintain high altitude. Avoid detection.',
    weatherCondition: 'Partly Cloudy'
  },
  {
    id: 'MSN-003',
    name: 'Combat Air Patrol',
    codename: 'Operation Steel Shield',
    type: 'Combat',
    status: 'Completed',
    priority: 'Critical',
    startTime: '2024-01-14T20:00:00',
    endTime: '2024-01-15T02:00:00',
    assignedPilots: ['PLT-002', 'PLT-005'],
    aircraftId: 'AC-002',
    objectives: ['Establish air superiority', 'Protect ground assets', 'Neutralize hostile aircraft'],
    location: 'Forward Operating Zone',
    briefing: 'Night CAP mission. Rules of engagement: weapons free on confirmed hostiles.',
    weatherCondition: 'Night/Clear'
  },
  {
    id: 'MSN-004',
    name: 'Formation Training',
    codename: 'Exercise Eagle Eye',
    type: 'Training',
    status: 'Scheduled',
    priority: 'Low',
    startTime: '2024-01-16T09:00:00',
    endTime: '2024-01-16T12:00:00',
    assignedPilots: ['PLT-006', 'PLT-008'],
    aircraftId: 'AC-004',
    objectives: ['Practice formation flying', 'Emergency procedures', 'Communication protocols'],
    location: 'Training Area Bravo',
    briefing: 'Routine training exercise for junior pilots. Focus on coordination.',
    weatherCondition: 'Scattered Clouds'
  },
  {
    id: 'MSN-005',
    name: 'VIP Escort',
    codename: 'Operation Golden Eagle',
    type: 'Escort',
    status: 'Scheduled',
    priority: 'Critical',
    startTime: '2024-01-17T08:00:00',
    endTime: '2024-01-17T14:00:00',
    assignedPilots: ['PLT-001', 'PLT-004', 'PLT-005'],
    aircraftId: 'AC-001',
    objectives: ['Escort VIP transport', 'Maintain security perimeter', 'Coordinate with ground teams'],
    location: 'Route Alpha-Charlie',
    briefing: 'High-priority escort mission. Strict radio discipline. Multiple checkpoints.',
    weatherCondition: 'Clear'
  },
  {
    id: 'MSN-006',
    name: 'Search and Rescue',
    codename: 'Operation Lifeline',
    type: 'SAR',
    status: 'Aborted',
    priority: 'High',
    startTime: '2024-01-14T15:00:00',
    endTime: '2024-01-14T19:00:00',
    assignedPilots: ['PLT-007'],
    aircraftId: 'AC-006',
    objectives: ['Locate downed aircraft', 'Extract survivors', 'Secure crash site'],
    location: 'Grid Reference 4521',
    briefing: 'SAR mission aborted due to severe weather. Reschedule pending.',
    weatherCondition: 'Severe Storm'
  },
  {
    id: 'MSN-007',
    name: 'Supply Transport',
    codename: 'Operation Iron Bridge',
    type: 'Transport',
    status: 'Completed',
    priority: 'Medium',
    startTime: '2024-01-13T10:00:00',
    endTime: '2024-01-13T16:00:00',
    assignedPilots: ['PLT-007'],
    aircraftId: 'AC-006',
    objectives: ['Deliver critical supplies', 'Evacuate non-essential personnel'],
    location: 'Forward Base Echo',
    briefing: 'Resupply mission to forward operating base. Standard cargo manifest.',
    weatherCondition: 'Overcast'
  },
  {
    id: 'MSN-008',
    name: 'Night Reconnaissance',
    codename: 'Operation Dark Eye',
    type: 'Reconnaissance',
    status: 'Delayed',
    priority: 'High',
    startTime: '2024-01-16T22:00:00',
    endTime: '2024-01-17T04:00:00',
    assignedPilots: ['PLT-003', 'PLT-008'],
    aircraftId: 'AC-003',
    objectives: ['Night surveillance', 'Infrared imaging', 'Signal intelligence'],
    location: 'Sector 12-Bravo',
    briefing: 'Covert night operation. Strict EMCON. IR only.',
    weatherCondition: 'Clear/Moonlit'
  }
];

export const getMissionById = (id: string): Mission | undefined => {
  return missions.find(m => m.id === id);
};

export const getMissionsByStatus = (status: Mission['status']): Mission[] => {
  return missions.filter(m => m.status === status);
};

export const getMissionsByPriority = (priority: Mission['priority']): Mission[] => {
  return missions.filter(m => m.priority === priority);
};

export const getTodaysMissions = (): Mission[] => {
  const today = new Date().toDateString();
  return missions.filter(m => new Date(m.startTime).toDateString() === today);
};

export const missionStats = {
  todayCount: 4,
  inProgress: 1,
  completed: 2,
  scheduled: 3,
  successRate: 94.5
};
