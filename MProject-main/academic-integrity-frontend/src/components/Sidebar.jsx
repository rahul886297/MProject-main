import { Link } from "react-router-dom";

const Sidebar = () => {
  return (
    <div
      style={{
        width: "230px",
        height: "100vh",
        background: "#1f1f1f",
        color: "white",
        padding: "20px",
      }}
    >
      <h2 style={{ marginBottom: "30px" }}>Integrity</h2>

      <ul style={{ listStyle: "none", padding: 0 }}>
        <li style={{ marginBottom: "15px" }}>
          <Link
            to="/dashboard"
            style={{ color: "white", textDecoration: "none" }}
          >
            Dashboard
          </Link>
        </li>

        <li style={{ marginBottom: "15px" }}>
          <Link
            to="/courses"
            style={{ color: "white", textDecoration: "none" }}
          >
            Courses
          </Link>
        </li>

        <li style={{ marginBottom: "15px" }}>
          <Link
            to="/reports"
            style={{ color: "white", textDecoration: "none" }}
          >
            Reports
          </Link>
        </li>
      </ul>
    </div>
  );
};

export default Sidebar;