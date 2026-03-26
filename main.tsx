export interface Alert {
  id: string;
  type: 'System' | 'Weather' | 'Security' | 'Maintenance' | 'Communication' | 'Tactical';
  severity: 'Low' | 'Medium' | 'High' | 'Critical';
  title: string;
  message: string;
  timestamp: string;
  source: string;
  acknowledged: boolean;
  actionRequired: boolean;
}

export const alerts: Alert[] = [
  {
    id: 'ALT-001',
    type: 'Security',
    severity: 'Critical',
    title: 'Unidentified Aircraft Detected',
    message: 'Radar contact bearing 045°, altitude 25,000ft, speed 450kts. No transponder signal.',
    timestamp: '2024-01-15T09:45:00',
    source: 'RADAR-ALPHA',
    acknowledged: false,
    actionRequired: true
  },
  {
    id: 'ALT-002',
    type: 'Weather',
    severity: 'High',
    title: 'Severe Weather Warning',
    message: 'Thunderstorm cell developing in Sector 4. Expected impact in 2 hours.',
    timestamp: '2024-01-15T09:30:00',
    source: 'MET-STATION',
    acknowledged: true,
    actionRequired: true
  },
  {
    id: 'ALT-003',
    type: 'Maintenance',
    severity: 'Medium',
    title: 'Scheduled Maintenance Due',
    message: 'Aircraft AC-003 requires 100-hour inspection. Due in 12 flight hours.',
    timestamp: '2024-01-15T08:00:00',
    source: 'MAINT-SYS',
    acknowledged: true,
    actionRequired: false
  },
  {
    id: 'ALT-004',
    type: 'System',
    severity: 'Low',
    title: 'Backup Generator Test',
    message: 'Scheduled backup power test completed successfully.',
    timestamp: '2024-01-15T07:30:00',
    source: 'PWR-MGMT',
    acknowledged: true,
    actionRequired: false
  },
  {
    id: 'ALT-005',
    type: 'Communication',
    severity: 'High',
    title: 'SATCOM Link Degradation',
    message: 'Satellite communication experiencing 15% signal degradation on Channel 7.',
    timestamp: '2024-01-15T09:15:00',
    source: 'COMM-CENTER',
    acknowledged: false,
    actionRequired: true
  },
  {
    id: 'ALT-006',
    type: 'Tactical',
    severity: 'Critical',
    title: 'Hostile Activity Reported',
    message: 'Ground assets report enemy movement near Grid 4521. Requesting air support.',
    timestamp: '2024-01-15T09:50:00',
    source: 'GROUND-OPS',
    acknowledged: false,
    actionRequired: true
  },
  {
    id: 'ALT-007',
    type: 'Maintenance',
    severity: 'High',
    title: 'Fuel Contamination Alert',
    message: 'Fuel sample from Tank 3 shows elevated particulate count. Investigation required.',
    timestamp: '2024-01-15T06:45:00',
    source: 'FUEL-MGMT',
    acknowledged: true,
    actionRequired: true
  },
  {
    id: 'ALT-008',
    type: 'System',
    severity: 'Medium',
    title: 'Radar Calibration Required',
    message: 'Primary radar showing 2° azimuth drift. Calibration recommended.',
    timestamp: '2024-01-15T05:30:00',
    source: 'RADAR-MAINT',
    acknowledged: true,
    actionRequired: false
  },
  {
    id: 'ALT-009',
    type: 'Weather',
    severity: 'Low',
    title: 'Visibility Update',
    message: 'Morning fog clearing. Visibility improving to 10+ miles.',
    timestamp: '2024-01-15T07:00:00',
    source: 'TOWER',
    acknowledged: true,
    actionRequired: false
  },
  {
    id: 'ALT-010',
    type: 'Security',
    severity: 'Medium',
    title: 'Perimeter Sensor Triggered',
    message: 'Motion detected in Sector 2 perimeter. Security team dispatched.',
    timestamp: '2024-01-15T04:15:00',
    source: 'SEC-SYS',
    acknowledged: true,
    actionRequired: false
  }
];

export const getAlertsBySeverity = (severity: Alert['severity']): Alert[] => {
  return alerts.filter(a => a.severity === severity);
};

export const getUnacknowledgedAlerts = (): Alert[] => {
  return alerts.filter(a => !a.acknowledged);
};

export const getAlertsByType = (type: Alert['type']): Alert[] => {
  return alerts.filter(a => a.type === type);
};

export const alertStats = {
  total: alerts.length,
  critical: alerts.filter(a => a.severity === 'Critical').length,
  high: alerts.filter(a => a.severity === 'High').length,
  medium: alerts.filter(a => a.severity === 'Medium').length,
  low: alerts.filter(a => a.severity === 'Low').length,
  unacknowledged: alerts.filter(a => !a.acknowledged).length
};
