import "./Home.css";

function Home() {
  return (
    <div className="home">
      <section className="hero">
        <div className="hero-text">
          <h1>Smart Agriculture Management System</h1>
          <p>
            We help farmers with modern farming solutions like crop monitoring,
            soil testing, and weather updates.
          </p>
          <button className="hero-btn">Explore Services</button>
        </div>

        <div className="hero-img">
          <img
            src="https://images.unsplash.com/photo-1501004318641-b39e6451bec6"
            alt="Agriculture"
          />
        </div>
      </section>

      <section className="services">
        <h2>Our Services</h2>

        <div className="cards">
          <div className="card">
            <h3>Crop Monitoring</h3>
            <p>Track crop health using smart agriculture technology.</p>
          </div>

          <div className="card">
            <h3>Soil Testing</h3>
            <p>Know soil quality and improve farming production.</p>
          </div>

          <div className="card">
            <h3>Weather Updates</h3>
            <p>Get accurate weather forecast for farming decisions.</p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default Home;