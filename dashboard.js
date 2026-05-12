export default Dashboard;
function Dashboard({ events, participants }) {
  const upcoming = events.filter(e => e.status === "Upcoming").length;
  const completed = events.filter(e => e.status === "Completed").length;

  return (
    <div className="dashboard">
      <h1>DASHBOARD</h1>

      <div className="cards">
        <div className="card">Total Events: {events.length}</div>
        <div className="card">Upcoming Events: {upcoming}</div>
        <div className="card">Completed Events: {completed}</div>
        <div className="card">Total Participants: {participants.length}</div>
      </div>
    </div>
  );
}