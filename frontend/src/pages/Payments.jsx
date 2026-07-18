import { useEffect, useState } from "react";
import api from "../api/axios";

const emptyForm = { member: "", plan: "", amount: "", paymentMethod: "cash", status: "paid", nextDueDate: "" };

const Payments = () => {
  const [payments, setPayments] = useState([]);
  const [members, setMembers] = useState([]);
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchAll = async () => {
    const [p, m, pl] = await Promise.all([api.get("/payments"), api.get("/members"), api.get("/plans")]);
    setPayments(p.data);
    setMembers(m.data);
    setPlans(pl.data);
  };

  useEffect(() => {
    fetchAll();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    try {
      await api.post("/payments", { ...form, amount: Number(form.amount) });
      setForm(emptyForm);
      setShowForm(false);
      fetchAll();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to record payment");
    }
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this payment record?")) return;
    await api.delete(`/payments/${id}`);
    fetchAll();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Payments</h3>
        <button className="btn btn-dark" onClick={() => setShowForm(!showForm)}>
          <i className="bi bi-plus-lg me-1"></i> {showForm ? "Close" : "Record Payment"}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="card stat-card p-4 mb-4">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Member</label>
                <select className="form-select" name="member" value={form.member} onChange={handleChange} required>
                  <option value="">Select member</option>
                  {members.map((m) => (
                    <option key={m._id} value={m._id}>
                      {m.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Plan</label>
                <select className="form-select" name="plan" value={form.plan} onChange={handleChange}>
                  <option value="">Select plan</option>
                  {plans.map((p) => (
                    <option key={p._id} value={p._id}>
                      {p.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Amount (Rs.)</label>
                <input
                  type="number"
                  className="form-control"
                  name="amount"
                  value={form.amount}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Payment Method</label>
                <select className="form-select" name="paymentMethod" value={form.paymentMethod} onChange={handleChange}>
                  <option value="cash">Cash</option>
                  <option value="card">Card</option>
                  <option value="bank_transfer">Bank Transfer</option>
                  <option value="online">Online</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Status</label>
                <select className="form-select" name="status" value={form.status} onChange={handleChange}>
                  <option value="paid">Paid</option>
                  <option value="pending">Pending</option>
                  <option value="failed">Failed</option>
                </select>
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Next Due Date</label>
                <input
                  type="date"
                  className="form-control"
                  name="nextDueDate"
                  value={form.nextDueDate}
                  onChange={handleChange}
                />
              </div>
            </div>
            <button type="submit" className="btn btn-dark">
              Save Payment
            </button>
          </form>
        </div>
      )}

      <div className="card stat-card">
        <div className="table-responsive">
          <table className="table table-hover align-middle mb-0">
            <thead>
              <tr>
                <th>Member</th>
                <th>Plan</th>
                <th>Amount</th>
                <th>Method</th>
                <th>Status</th>
                <th>Date</th>
                <th>Next Due</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {payments.length === 0 ? (
                <tr>
                  <td colSpan="8" className="text-center py-4 text-muted">
                    No payments recorded yet.
                  </td>
                </tr>
              ) : (
                payments.map((p) => (
                  <tr key={p._id}>
                    <td>{p.member?.name || "-"}</td>
                    <td>{p.plan?.name || "-"}</td>
                    <td>Rs. {p.amount}</td>
                    <td className="text-capitalize">{p.paymentMethod.replace("_", " ")}</td>
                    <td>
                      <span
                        className={`badge bg-${
                          p.status === "paid" ? "success" : p.status === "pending" ? "warning" : "danger"
                        }`}
                      >
                        {p.status}
                      </span>
                    </td>
                    <td>{new Date(p.paymentDate).toLocaleDateString()}</td>
                    <td>{p.nextDueDate ? new Date(p.nextDueDate).toLocaleDateString() : "-"}</td>
                    <td className="text-end">
                      <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(p._id)}>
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

export default Payments;
