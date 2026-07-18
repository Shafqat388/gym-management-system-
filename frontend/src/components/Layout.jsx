import Sidebar from "./Sidebar.jsx";

const Layout = ({ children }) => {
  return (
    <div className="d-flex">
      <div style={{ width: "250px", flexShrink: 0 }}>
        <Sidebar />
      </div>
      <div className="flex-grow-1 p-4">{children}</div>
    </div>
  );
};

export default Layout;
