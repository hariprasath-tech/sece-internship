import { NavLink, Outlet } from "react-router";
import Navbar from "../components/Navbar.jsx";

const AppLayout = () => {
  const navLinkClass = ({ isActive }) =>
    `rounded-lg px-4 py-3 text-sm font-semibold ${
      isActive
        ? "bg-[#4338ca] text-white"
        : "text-[#263b58] hover:bg-white"
    }`;

  return (
    <div className="min-h-[100dvh] bg-white">
      <Navbar />
      <div className="flex min-h-[calc(100dvh-84px)] max-md:flex-col">
        <aside className="w-[220px] shrink-0 border-r border-[#a5b4fc] bg-[#eef2ff] p-5 max-md:w-full max-md:border-b max-md:border-r-0 max-md:p-3">
          <nav
            aria-label="Main navigation"
            className="flex flex-col gap-3 max-md:flex-row"
          >
            <NavLink to="/" end className={navLinkClass}>
              Workspaces
            </NavLink>
            <NavLink to="/tasks" className={navLinkClass}>
              Tasks
            </NavLink>
            <NavLink to="/user" className={navLinkClass}>
              Users
            </NavLink>
          </nav>
        </aside>
        <div className="min-w-0 flex-1 overflow-x-hidden">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default AppLayout;
