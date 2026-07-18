import { useEffect, useState } from "react";
import api from "../api/axios";

const Attendance = () => {
  const [records, setRecords] = useState([]);
  const [members, setMembers] = useState([]);
  const [selectedMember, setSelectedMember] = useState("");
  const [date, setDate] = useState(new Date().toISOString().slice(0, 10));
  const [error, setError] = useState("");

  const fetchData = async (d) => {
    const [r, m] = await Promise.all([api.get("/attendance", { params: { date: d } }), api.get("/members")]);
    setRecords(r.data);
    setMembers(m.data);
  };

  useEffect(() => {
    fetchData(date);
  }, [date]);

  const handleCheckIn = async (e) => {
    e.preventDefault();
    if (!selectedMember) return;
    setError("");
    try {
      await api.post("/attendance", { member: selectedMember });
      setSelectedMember("");
      fetchData(date);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to check in member");
    }
  };

  const handleCheckOut = async (id) => {
    await api.put(`/attendance/${id}/checkout`);
    fetchData(date);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this attendance record?")) return;
    await api.delete(`/attendance/${id}`);
    fetchData(date);
  };

  return (
    <div>
      <h3 className="mb-4">Attendance</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card stat-card p-4 mb-4">
        <form className="row g-2 align-items-end" onSubmit={handleCheckIn}>
          <div className="col-md-5">
            <label className="form-label">Check In Member</label>
            <select className="form-select" value={selectedMember} onChange={(e) => setSelectedMember(e.target.value)}>
              <option value="">Select member</option>
              {members.map((m) => (
                <option key={m._id} value={m._id}>
                  {m.name}
                </option>
              ))}
            </select>
          </div>
          <div className="col-md-3">
            <button type="submit" className="btn btn-dark w-100">
              <i className="bi bi-box-arrow-in-right me-1"></i> Check In
            </button>
          </div>
          <div className="col-md-4">
            <label className="form-label">Viewing Date</label>
            <input type="date" className="form-control" value={date} onChange={(e) => setDate(e.target.value)} />
          </div>
        </form>
      </div>

      <div className="card stat-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Member</th>
                <th>Check In</th>
                <th>Check Out</th>
                <th>Status</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {records.length === 0 ? (
                <tr>
                  <td colSpan="5" className="text-center py-4 text-muted">
                    No attendance records for this date.
                  </td>
                </tr>
              ) : (
                records.map((r) => (
                  <tr key={r._id}>
                    <td>{r.member?.name || "-"}</td>
                    <td>{new Date(r.checkInTime).toLocaleTimeString()}</td>
                    <td>{r.checkOutTime ? new Date(r.checkOutTime).toLocaleTimeString() : "-"}</td>
                    <td>
                      <span className="badge bg-success">{r.status}</span>
                    </td>
                    <td className="text-end">
                      {!r.checkOutTime && (
                        <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleCheckOut(r._id)}>
                          Check Out
                        </button>
                      )}
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(r._id)}>
                        <i className="bi bi-trash"></i>
                      </button>
                    </td>
                  </tr>
                ))
              )}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
};

export default Attendance;
