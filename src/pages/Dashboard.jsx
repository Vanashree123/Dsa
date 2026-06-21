import "./Dashboard.css";
import modules from "../data/modules";
import { Link } from "react-router-dom";

function Dashboard() {
  return (
    <div className="home">

      {/* Navbar */}
      <nav className="navbar">
        <a
          href="https://pavanxdcl.in"
          target="_blank"
          rel="noreferrer"
          className="logo-link"
        >
          <div className="logo">
            pavanxdcl.in
          </div>
        </a>

        <button className="nav-btn">
          DSA PRO
        </button>
      </nav>

      {/* Hero */}
      <section className="hero">
        <h1>Beginner + Rookie DSA Sheet</h1>

        <p>
          Learn Data Structures & Algorithms from Scratch.
          Complete Video Lectures, Notes, Practice Questions,
          Interview Preparation and Roadmaps.
        </p>
      </section>

      {/* Cards */}
      <section className="course-grid">
        {modules.map((module) => (
          <div className="course-card" key={module.id}>
            <h2>{module.title}</h2>

            <p>{module.description}</p>

            <Link to={`/course/${module.id}`}>
              <button>Start Learning</button>
            </Link>
          </div>
        ))}
      </section>

      {/* Footer */}
      <footer className="footer">
        Made with ❤️ by <span>pavanxdcl.in</span> · Share freely · Keep learning
      </footer>

    </div>
  );
}

export default Dashboard;