import "./Dashboard.css";

function Dashboard() {
  return (
    <div className="dashboard">
      <h1>Farmer Dashboard</h1>

      <div className="dashboard-cards">
        <div className="dash-card">
          <h2>Total Crops</h2>
          <p>12</p>
        </div>

        <div className="dash-card">
          <h2>Soil Status</h2>
          <p>Good</p>
        </div>

        <div className="dash-card">
          <h2>Weather</h2>
          <p>Sunny 32°C</p>
        </div>

        <div className="dash-card">
          <h2>Market Price</h2>
          <p>₹ 2500 / Quintal</p>
        </div>
      </div>
    </div>
  );
}

export default Dashboard;