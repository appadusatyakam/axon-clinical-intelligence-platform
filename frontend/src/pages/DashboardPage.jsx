import PatientTable from '../components/PatientTable.jsx';
import AlertsPanel from '../components/AlertsPanel.jsx';

export default function DashboardPage() {
  return (
    <section>
      <header className="page-header">
        <h1>AXON Clinical Dashboard</h1>
        <p>Real-time clinical operations overview for nursing teams.</p>
      </header>
      <div className="dashboard-grid">
        <PatientTable />
        <AlertsPanel />
      </div>
    </section>
  );
}
