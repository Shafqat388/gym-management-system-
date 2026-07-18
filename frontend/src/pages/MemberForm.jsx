import { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import api from "../api/axios";

const initialState = {
  name: "",
  email: "",
  phone: "",
  gender: "male",
  dob: "",
  address: "",
  emergencyContact: "",
  plan: "",
  membershipStartDate: new Date().toISOString().slice(0, 10),
  status: "active",
  notes: "",
};

const MemberForm = () => {
  const [form, setForm] = useState(initialState);
  const [plans, setPlans] = useState([]);
  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);
  const { id } = useParams();
  const navigate = useNavigate();
  const isEdit = Boolean(id);

  useEffect(() => {
    const fetchPlans = async () => {
      const { data } = await api.get("/plans");
      setPlans(data);
    };
    fetchPlans();

    if (isEdit) {
      const fetchMember = async () => {
        const { data } = await api.get(`/members/${id}`);
        setForm({
          ...initialState,
          ...data,
          plan: data.plan?._id || "",
          dob: data.dob ? data.dob.slice(0, 10) : "",
          membershipStartDate: data.membershipStartDate
            ? data.membershipStartDate.slice(0, 10)
            : initialState.membershipStartDate,
        });
      };
      fetchMember();
    }
  }, [id, isEdit]);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);
    try {
      if (isEdit) {
        await api.put(`/members/${id}`, form);
      } else {
        await api.post("/members", form);
      }
      navigate("/members");
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save member");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div>
      <h3 className="mb-4">{isEdit ? "Edit Member" : "Add New Member"}</h3>

      {error && <div className="alert alert-danger">{error}</div>}

      <div className="card stat-card p-4">
        <form onSubmit={handleSubmit}>
          <div className="row">
            <div className="col-md-6 mb-3">
              <label className="form-label">Full Name</label>
              <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Email</label>
              <input
                type="email"
                className="form-control"
                name="email"
                value={form.email}
                onChange={handleChange}
                required
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Phone</label>
              <input className="form-control" name="phone" value={form.phone} onChange={handleChange} required />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Gender</label>
              <select className="form-select" name="gender" value={form.gender} onChange={handleChange}>
                <option value="male">Male</option>
                <option value="female">Female</option>
                <option value="other">Other</option>
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Date of Birth</label>
              <input type="date" className="form-control" name="dob" value={form.dob} onChange={handleChange} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Emergency Contact</label>
              <input
                className="form-control"
                name="emergencyContact"
                value={form.emergencyContact}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-12 mb-3">
              <label className="form-label">Address</label>
              <input className="form-control" name="address" value={form.address} onChange={handleChange} />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Membership Plan</label>
              <select className="form-select" name="plan" value={form.plan} onChange={handleChange}>
                <option value="">-- No Plan --</option>
                {plans.map((p) => (
                  <option key={p._id} value={p._id}>
                    {p.name} (Rs. {p.price} / {p.durationMonths} mo)
                  </option>
                ))}
              </select>
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Membership Start Date</label>
              <input
                type="date"
                className="form-control"
                name="membershipStartDate"
                value={form.membershipStartDate}
                onChange={handleChange}
              />
            </div>
            <div className="col-md-6 mb-3">
              <label className="form-label">Status</label>
              <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                <option value="active">Active</option>
                <option value="inactive">Inactive</option>
                <option value="expired">Expired</option>
              </select>
            </div>
            <div className="col-md-12 mb-3">
              <label className="form-label">Notes</label>
              <textarea className="form-control" name="notes" rows="3" value={form.notes} onChange={handleChange} />
            </div>
          </div>

          <button type="submit" className="btn btn-dark" disabled={loading}>
            {loading ? "Saving..." : isEdit ? "Update Member" : "Add Member"}
          </button>
          <button
            type="button"
            className="btn btn-outline-secondary ms-2"
            onClick={() => navigate("/members")}
          >
            Cancel
          </button>
        </form>
      </div>
    </div>
  );
};

export default MemberForm;
