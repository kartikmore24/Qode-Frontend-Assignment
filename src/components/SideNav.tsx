import { NavLink } from "react-router-dom";

const Sidebar = () => {
  return (
    <div className="w-64 h-screen bg-white shadow-lg fixed left-0 top-0">
      <h2 className="text-2xl font-bold mb-4 p-4">Portfolio App</h2>
      <nav className="flex flex-col gap-2">
        <NavLink
          to="/"
          className={({ isActive }) =>
            `flex gap-2 items-center px-3 py-2 rounded ${
              isActive ? "bg-gray-200" : "hover:bg-gray-100"
            }`
          }
        >
          <img src="/home.png" alt="home" className="w-4 h-4" /> Home
        </NavLink>

        <NavLink
          to="/portfolio"
          className={({ isActive }) =>
            `flex gap-2 items-center px-3 py-2 rounded ${
              isActive ? "bg-gray-200" : "hover:bg-gray-100"
            }`
          }
        >
          <img src="/portfolio.png" alt="portfolio" className="w-4 h-4" /> Portfolio
        </NavLink>
      </nav>
    </div>
  );
};

export default Sidebar;
