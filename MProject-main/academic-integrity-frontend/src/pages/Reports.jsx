import Layout from "../components/Layout";
import reports from "../data/reports";

const Reports = () => {
  return (
    <Layout>
      <h1>Reports</h1>
      <p>Academic Integrity Reports Overview</p>

      <table
        style={{
          width: "100%",
          marginTop: "20px",
          background: "#1e1e1e",
          color: "white",
          borderRadius: "10px",
          padding: "10px",
        }}
      >
        <thead>
          <tr style={{ borderBottom: "1px solid gray" }}>
            <th style={thStyle}>Student</th>
            <th style={thStyle}>Course</th>
            <th style={thStyle}>Risk %</th>
            <th style={thStyle}>Status</th>
          </tr>
        </thead>

        <tbody>
          {reports.map((r) => (
            <tr
              key={r.id}
              style={{
                borderBottom: "1px solid #333",
                textAlign: "center",
              }}
            >
              <td style={tdStyle}>{r.student}</td>
              <td style={tdStyle}>{r.course}</td>
              <td style={tdStyle}>{r.risk}%</td>
              <td style={statusStyle(r.status)}>{r.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </Layout>
  );
};

const thStyle = { padding: "10px", fontSize: "18px" };
const tdStyle = { padding: "15px" };

// Color-code risk status
const statusStyle = (status) => ({
  padding: "8px",
  borderRadius: "8px",
  fontWeight: "bold",
  background:
    status === "High Risk"
      ? "red"
      : status === "Flagged"
      ? "orange"
      : "green",
});

export default Reports;