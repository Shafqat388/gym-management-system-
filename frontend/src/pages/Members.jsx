import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import api from "../api/axios";

const statusBadge = (status) => {
  const map = { active: "success", inactive: "secondary", expired: "danger" };
  return `badge bg-${map[status] || "secondary"}`;
};

const Members = () => {
  const [members, setMembers] = useState([]);
  const [search, setSearch] = useState("");
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(true);

  const fetchMembers = async (q = "") => {
    setLoading(true);
    try {
      const { data } = await api.get("/members", { params: q ? { search: q } : {} });
      setMembers(data);
    } catch (err) {
      setError(err.response?.data?.message || "Failed to load members");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchMembers();
  }, []);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchMembers(search);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Are you sure you want to delete this member?")) return;
    try {
      await api.delete(`/members/${id}`);
      setMembers(members.filter((m) => m._id !== id));
    } catch (err) {
      alert(err.response?.data?.message || "Failed to delete member");
    }
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Members</h3>
        <Link to="/members/new" className="btn btn-dark">
          <i className="bi bi-plus-lg me-1"></i> Add Member
        </Link>
      </div>

      <form className="d-flex mb-3" onSubmit={handleSearch}>
        <input
          className="form-control me-2"
          placeholder="Search by name, email or phone..."
          value={search}
          onChange={(e) => setSearch(e.target.value)}
        />
        <button className="btn btn-outline-dark" type="submit">
          <i className="bi bi-search"></i>
        </button>
      </form>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card stat-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Name</th>
                <th>Email</th>
                <th>Phone</th>
                <th>Plan</th>
                <th>Status</th>
                <th>Membership Ends</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {loading ? (
                <tr>
                  <td colSpan="7" className="text-center py-4">
                    Loading...
                  </td>
                </tr>
              ) : members.length === 0 ? (
                <tr>
                  <td colSpan="7" className="text-center py-4 text-muted">
                    No members found.
                  </td>
                </tr>
              ) : (
                members.map((m) => (
                  <tr key={m._id}>
                    <td>{m.name}</td>
                    <td>{m.email}</td>
                    <td>{m.phone}</td>
                    <td>{m.plan?.name || "-"}</td>
                    <td>
                      <span className={statusBadge(m.status)}>{m.status}</span>
                    </td>
                    <td>{m.membershipEndDate ? new Date(m.membershipEndDate).toLocaleDateString() : "-"}</td>
                    <td className="text-end">
                      <Link to={`/members/${m._id}/edit`} className="btn btn-sm btn-outline-primary me-2">
                        <i className="bi bi-pencil"></i>
                      </Link>
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(m._id)}>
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

export default Members;
