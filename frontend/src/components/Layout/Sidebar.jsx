/**
 * Sidebar Component
 * Navigation sidebar with links to Dashboard, Log Interaction, HCPs
 * Collapsible on desktop, drawer on mobile
 */
import { NavLink, useNavigate } from "react-router-dom";
import { useSelector, useDispatch } from "react-redux";
import { setSidebarOpen } from "../../redux/slices/uiSlice";
import { logout } from "../../redux/slices/authSlice";
import {
  HiOutlineHome,
  HiOutlineDocumentText,
  HiOutlineUsers,
  HiOutlineArrowRightOnRectangle,
  HiOutlineChevronLeft,
  HiOutlineSparkles,
} from "react-icons/hi2";

const Sidebar = () => {
  const { sidebarOpen, sidebarCollapsed } = useSelector((state) => state.ui);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const navItems = [
    { to: "/", icon: HiOutlineHome, label: "Dashboard" },
    { to: "/log-interaction", icon: HiOutlineDocumentText, label: "Log Interaction" },
    { to: "/hcps", icon: HiOutlineUsers, label: "HCP Directory" },
  ];

  const handleLogout = () => {
    dispatch(logout());
    navigate("/login");
  };

  return (
    <aside
      className={`
        fixed lg:relative z-30 h-full bg-white border-r border-gray-100
        transition-all duration-300 ease-in-out
        ${sidebarOpen ? "translate-x-0" : "-translate-x-full lg:translate-x-0"}
        ${sidebarCollapsed ? "w-20" : "w-64"}
      `}
    >
      <div className="flex flex-col h-full">
        {/* Logo */}
        <div className="flex items-center justify-between p-4 border-b border-gray-100">
          {!sidebarCollapsed && (
            <div className="flex items-center gap-2">
              <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-healthcare-dark rounded-xl flex items-center justify-center">
                <HiOutlineSparkles className="text-white text-lg" />
              </div>
              <div>
                <h1 className="text-lg font-bold text-gray-800">HealthCRM</h1>
                <p className="text-[10px] text-gray-400 -mt-0.5">AI-Powered</p>
              </div>
            </div>
          )}
          <button
            onClick={() => dispatch(setSidebarOpen(false))}
            className="lg:hidden p-1 rounded-lg hover:bg-gray-100"
          >
            <HiOutlineChevronLeft className="w-5 h-5 text-gray-500" />
          </button>
        </div>

        {/* Navigation Links */}
        <nav className="flex-1 p-3 space-y-1">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              end={item.to === "/"}
              className={({ isActive }) =>
                isActive ? "sidebar-link-active" : "sidebar-link"
              }
            >
              <item.icon className="w-5 h-5 flex-shrink-0" />
              {!sidebarCollapsed && <span>{item.label}</span>}
            </NavLink>
          ))}
        </nav>

        {/* Logout */}
        <div className="p-3 border-t border-gray-100">
          <button
            onClick={handleLogout}
            className="sidebar-link w-full text-red-500 hover:bg-red-50 hover:text-red-600"
          >
            <HiOutlineArrowRightOnRectangle className="w-5 h-5 flex-shrink-0" />
            {!sidebarCollapsed && <span>Logout</span>}
          </button>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;
