const patients = [
  { name: 'Maria Chen', room: '3A-12', acuity: 'High', nurse: 'A. Patel' },
  { name: 'James Walker', room: '2B-03', acuity: 'Medium', nurse: 'L. King' },
  { name: 'Elena Rivera', room: 'ICU-07', acuity: 'Critical', nurse: 'D. Morgan' }
];

export default function PatientTable() {
  return (
    <div className="card">
      <h3>Patient Monitoring</h3>
      <table>
        <thead>
          <tr>
            <th>Patient</th>
            <th>Room</th>
            <th>Acuity</th>
            <th>Assigned Nurse</th>
          </tr>
        </thead>
        <tbody>
          {patients.map((patient) => (
            <tr key={patient.name}>
              <td>{patient.name}</td>
              <td>{patient.room}</td>
              <td>{patient.acuity}</td>
              <td>{patient.nurse}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
