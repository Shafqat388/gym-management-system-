import { useEffect, useState } from "react";
import api from "../api/axios";

const StatCard = ({ title, value, icon, color }) => (
  <div className="col-md-3 col-sm-6 mb-3">
    <div className="card stat-card p-3 h-100">
      <div className="d-flex align-items-center">
        <div
          className={`rounded-circle d-flex align-items-center justify-content-center me-3`}
          style={{ width: 50, height: 50, background: color + "22" }}
        >
          <i className={`bi ${icon} fs-4`} style={{ color }}></i>
        </div>
        <div>
          <div className="text-muted small">{title}</div>
          <div className="fs-4 fw-bold">{value}</div>
        </div>
      </div>
    </div>
  </div>
);

const Dashboard = () => {
  const [stats, setStats] = useState(null);
  const [error, setError] = useState("");

  useEffect(() => {
    const fetchStats = async () => {
      try {
        const { data } = await api.get("/dashboard/stats");
        setStats(data);
      } catch (err) {
        setError(err.response?.data?.message || "Failed to load dashboard");
      }
    };
    fetchStats();
  }, []);

  return (
    <div>
      <h3 className="mb-4">Dashboard</h3>
      {error && <div className="alert alert-danger">{error}</div>}

      {stats && (
        <>
          <div className="row">
            <StatCard title="Total Members" value={stats.totalMembers} icon="bi-people-fill" color="#4361ee" />
            <StatCard title="Active Members" value={stats.activeMembers} icon="bi-person-check-fill" color="#2ec4b6" />
            <StatCard
              title="Monthly Revenue"
              value={`Rs. ${stats.monthlyRevenue.toLocaleString()}`}
              icon="bi-cash-stack"
              color="#f77f00"
            />
            <StatCard title="Today's Check-ins" value={stats.todayAttendance} icon="bi-calendar-check-fill" color="#7209b7" />
          </div>

          <div className="card stat-card mt-3">
            <div className="card-body">
              <h5 className="card-title mb-3">
                <i className="bi bi-exclamation-triangle-fill text-warning me-2"></i>
                Memberships Expiring in 7 Days
              </h5>
              {stats.expiringSoon.length === 0 ? (
                <p className="text-muted mb-0">No memberships expiring soon.</p>
              ) : (
                <div className="table-responsive">
                  <table className="table table-hover align-middle mb-0">
                    <thead>
                      <tr>
                        <th>Name</th>
                        <th>Contact</th>
                        <th>Plan</th>
                        <th>Expires On</th>
                      </tr>
                    </thead>
                    <tbody>
                      {stats.expiringSoon.map((m) => (
                        <tr key={m._id}>
                          <td>{m.name}</td>
                          <td>{m.phone}</td>
                          <td>{m.plan?.name || "-"}</td>
                          <td>{new Date(m.membershipEndDate).toLocaleDateString()}</td>
                        </tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </div>
        </>
      )}
    </div>
  );
};

export default Dashboard;
