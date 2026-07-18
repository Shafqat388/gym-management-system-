import { useEffect, useState } from "react";
import api from "../api/axios";

const emptyForm = { name: "", price: "", durationMonths: 1, description: "", features: "" };

const Plans = () => {
  const [plans, setPlans] = useState([]);
  const [form, setForm] = useState(emptyForm);
  const [editingId, setEditingId] = useState(null);
  const [showForm, setShowForm] = useState(false);
  const [error, setError] = useState("");

  const fetchPlans = async () => {
    const { data } = await api.get("/plans");
    setPlans(data);
  };

  useEffect(() => {
    fetchPlans();
  }, []);

  const handleChange = (e) => setForm({ ...form, [e.target.name]: e.target.value });

  const resetForm = () => {
    setForm(emptyForm);
    setEditingId(null);
    setShowForm(false);
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");
    const payload = {
      ...form,
      price: Number(form.price),
      durationMonths: Number(form.durationMonths),
      features: form.features
        .split(",")
        .map((f) => f.trim())
        .filter(Boolean),
    };
    try {
      if (editingId) {
        await api.put(`/plans/${editingId}`, payload);
      } else {
        await api.post("/plans", payload);
      }
      resetForm();
      fetchPlans();
    } catch (err) {
      setError(err.response?.data?.message || "Failed to save plan");
    }
  };

  const handleEdit = (plan) => {
    setForm({
      name: plan.name,
      price: plan.price,
      durationMonths: plan.durationMonths,
      description: plan.description,
      features: plan.features.join(", "),
    });
    setEditingId(plan._id);
    setShowForm(true);
  };

  const handleDelete = async (id) => {
    if (!window.confirm("Delete this plan?")) return;
    await api.delete(`/plans/${id}`);
    fetchPlans();
  };

  return (
    <div>
      <div className="d-flex justify-content-between align-items-center mb-4">
        <h3 className="mb-0">Membership Plans</h3>
        <button className="btn btn-dark" onClick={() => setShowForm(!showForm)}>
          <i className="bi bi-plus-lg me-1"></i> {showForm ? "Close" : "Add Plan"}
        </button>
      </div>

      {error && <div className="alert alert-danger">{error}</div>}

      {showForm && (
        <div className="card stat-card p-4 mb-4">
          <form onSubmit={handleSubmit}>
            <div className="row">
              <div className="col-md-4 mb-3">
                <label className="form-label">Plan Name</label>
                <input className="form-control" name="name" value={form.name} onChange={handleChange} required />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Price (Rs.)</label>
                <input
                  type="number"
                  className="form-control"
                  name="price"
                  value={form.price}
                  onChange={handleChange}
                  required
                />
              </div>
              <div className="col-md-4 mb-3">
                <label className="form-label">Duration (months)</label>
                <input
                  type="number"
                  className="form-control"
                  name="durationMonths"
                  value={form.durationMonths}
                  onChange={handleChange}
                  min="1"
                  required
                />
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label">Description</label>
                <input className="form-control" name="description" value={form.description} onChange={handleChange} />
              </div>
              <div className="col-md-12 mb-3">
                <label className="form-label">Features (comma separated)</label>
                <input
                  className="form-control"
                  name="features"
                  value={form.features}
                  onChange={handleChange}
                  placeholder="Gym access, Personal trainer, Sauna"
                />
              </div>
            </div>
            <button type="submit" className="btn btn-dark">
              {editingId ? "Update Plan" : "Create Plan"}
            </button>
            <button type="button" className="btn btn-outline-secondary ms-2" onClick={resetForm}>
              Cancel
            </button>
          </form>
        </div>
      )}

      <div className="row">
        {plans.map((plan) => (
          <div className="col-md-4 mb-3" key={plan._id}>
            <div className="card stat-card h-100 p-3">
              <h5>{plan.name}</h5>
              <h3 className="mb-0">
                Rs. {plan.price} <small className="text-muted fs-6">/ {plan.durationMonths} mo</small>
              </h3>
              <p className="text-muted mt-2">{plan.description}</p>
              <ul className="list-unstyled">
                {plan.features.map((f, i) => (
                  <li key={i}>
                    <i className="bi bi-check-circle-fill text-success me-2"></i>
                    {f}
                  </li>
                ))}
              </ul>
              <div className="mt-auto">
                <button className="btn btn-sm btn-outline-primary me-2" onClick={() => handleEdit(plan)}>
                  <i className="bi bi-pencil"></i> Edit
                </button>
                <button className="btn btn-sm btn-outline-danger" onClick={() => handleDelete(plan._id)}>
                  <i className="bi bi-trash"></i> Delete
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};

export default Plans;
