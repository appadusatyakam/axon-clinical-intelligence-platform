const navItems = ['Dashboard', 'Patients', 'Nurse Assignments', 'Alerts', 'Analytics'];

export default function Sidebar() {
  return (
    <aside className="sidebar">
      <h2>AXON</h2>
      <nav>
        <ul>
          {navItems.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </nav>
    </aside>
  );
}
