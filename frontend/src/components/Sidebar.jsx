import { NavLink } from "react-router-dom";
import { useAuth } from "../context/AuthContext.jsx";

const links = [
  { to: "/", label: "Dashboard", icon: "bi-speedometer2" },
  { to: "/members", label: "Members", icon: "bi-people" },
  { to: "/plans", label: "Membership Plans", icon: "bi-card-checklist" },
  { to: "/payments", label: "Payments", icon: "bi-cash-coin" },
  { to: "/attendance", label: "Attendance", icon: "bi-calendar-check" },
];

const Sidebar = () => {
  const { user, logout } = useAuth();

  return (
    <div className="sidebar p-3 d-flex flex-column">
      <h4 className="brand-title mb-4">
        <i className="bi bi-heart-pulse-fill me-2"></i>GymAdmin
      </h4>
      <div className="flex-grow-1">
        {links.map((link) => (
          <NavLink
            key={link.to}
            to={link.to}
            end={link.to === "/"}
            className={({ isActive }) => (isActive ? "active" : "")}
          >
            <i className={`bi ${link.icon} me-2`}></i>
            {link.label}
          </NavLink>
        ))}
      </div>
      <div className="border-top border-secondary pt-3">
        <div className="small text-white-50 mb-2">
          Signed in as <br />
          <strong className="text-white">{user?.name}</strong>
        </div>
        <button className="btn btn-outline-light btn-sm w-100" onClick={logout}>
          <i className="bi bi-box-arrow-right me-1"></i> Logout
        </button>
      </div>
    </div>
  );
};

export default Sidebar;
