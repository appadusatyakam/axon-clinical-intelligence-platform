const alerts = [
  { severity: 'Critical', message: 'ICU-07: Oxygen saturation dropped below threshold.' },
  { severity: 'Warning', message: '3A-12: Increased heart rate trend detected.' },
  { severity: 'Info', message: '2B-03: Medication administration due in 15 minutes.' }
];

export default function AlertsPanel() {
  return (
    <div className="card">
      <h3>Clinical Alerts</h3>
      <ul className="alerts-list">
        {alerts.map((alert) => (
          <li key={alert.message} className={`alert-${alert.severity.toLowerCase()}`}>
            <strong>{alert.severity}:</strong> {alert.message}
          </li>
        ))}
      </ul>
    </div>
  );
}
