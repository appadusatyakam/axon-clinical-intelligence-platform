const patients = [
  { id: 1, name: 'Maria Chen', room: '3A-12', acuity: 'High', status: 'Monitoring' },
  { id: 2, name: 'James Walker', room: '2B-03', acuity: 'Medium', status: 'Stable' },
  { id: 3, name: 'Elena Rivera', room: 'ICU-07', acuity: 'Critical', status: 'Alert' }
];

export const listPatients = () => patients;
