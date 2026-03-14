import Layout from "../components/Layout";
import courses from "../data/courses";

import { useEffect, useState } from "react";
import api from "../api/axios";

const Dashboard = () => {
  const [userInfo, setUserInfo] = useState(null);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const res = await api.get("/dashboard");
        setUserInfo(res.data.user);
      } catch (err) {
        console.error("failed to fetch protected data", err);
      }
    };
    fetchData();
  }, []);

  const totalCourses = courses.length;

  const totalStudents = courses.reduce(
    (acc, course) => acc + course.students,
    0
  );

  const avgRisk =
    Math.round(
      courses.reduce((acc, course) => acc + course.risk, 0) / courses.length
    );

  const highestRiskCourse = courses.reduce((prev, current) =>
    prev.risk > current.risk ? prev : current
  );

  return (
    <Layout>
      <h1>Dashboard</h1>
      {userInfo && (
        <p>Welcome, {userInfo.name || userInfo.email}</p>
      )}
      <p>Academic Integrity Monitoring Dashboard</p>

      {/* KPI Boxes */}
      <div
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(4, 1fr)",
          gap: "20px",
          marginTop: "30px",
        }}
      >
        <div style={boxStyle}>
          <h3>Total Courses</h3>
          <p style={valueStyle}>{totalCourses}</p>
        </div>

        <div style={boxStyle}>
          <h3>Total Students</h3>
          <p style={valueStyle}>{totalStudents}</p>
        </div>

        <div style={boxStyle}>
          <h3>Average Risk</h3>
          <p style={valueStyle}>{avgRisk}%</p>
        </div>

        <div style={boxStyle}>
          <h3>Highest Risk Course</h3>
          <p style={valueStyle}>{highestRiskCourse.name}</p>
          <p>{highestRiskCourse.risk}% Risk</p>
        </div>
      </div>
    </Layout>
  );
};

const boxStyle = {
  background: "#1e1e1e",
  padding: "20px",
  borderRadius: "10px",
  color: "white",
};

const valueStyle = {
  fontSize: "32px",
  fontWeight: "bold",
};

export default Dashboard;