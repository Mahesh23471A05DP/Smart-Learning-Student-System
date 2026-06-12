import Navbar from "../components/Navbar";
import {
  FaUserGraduate,
  FaBook,
  FaClipboardList,
  FaBriefcase,
  FaChartLine
} from "react-icons/fa";

function Dashboard() {
  return (
    <>
      <Navbar />

      <div className="dashboard-container">

        {/* Hero Section */}
        <div className="hero-section">

          <div className="hero-overlay">

            <h1>
              Smart Student Learning &
              Placement Management System
            </h1>

            <p>
              Learn • Practice • Track Progress • Get Placed
            </p>

            <button className="explore-btn">
              Explore Courses
            </button>

          </div>

        </div>

        {/* Statistics */}

        <div className="stats-grid">

          <div className="glass-card">
            <FaUserGraduate />
            <h2>120</h2>
            <p>Students</p>
          </div>

          <div className="glass-card">
            <FaBook />
            <h2>25</h2>
            <p>Courses</p>
          </div>

          <div className="glass-card">
            <FaClipboardList />
            <h2>15</h2>
            <p>Assignments</p>
          </div>

          <div className="glass-card">
            <FaBriefcase />
            <h2>80</h2>
            <p>Placements</p>
          </div>

        </div>

        {/* Analytics */}

        <div className="dashboard-row">

          <div className="activity-card">

            <h2>
              <FaChartLine />
              Recent Activities
            </h2>

            <ul>
              <li>Completed React Assignment</li>
              <li>Applied for TCS Internship</li>
              <li>Enrolled in MERN Course</li>
              <li>Scored 90% in Assessment</li>
            </ul>

          </div>

          <div className="activity-card">

            <h2>Upcoming Tasks</h2>

            <ul>
              <li>Node.js Assignment - June 15</li>
              <li>Mock Interview - June 18</li>
              <li>Placement Drive - June 20</li>
            </ul>

          </div>

        </div>

      </div>
    </>
  );
}

export default Dashboard;