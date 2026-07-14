/**
 * Header Component
 * Top navigation bar with search, user avatar, and sidebar toggle
 */
import { useSelector, useDispatch } from "react-redux";
import { toggleSidebar } from "../../redux/slices/uiSlice";
import { getInitials } from "../../utils/helpers";
import { HiOutlineBars3, HiOutlineBell, HiOutlineMagnifyingGlass } from "react-icons/hi2";

const Header = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();

  return (
    <header className="bg-white border-b border-gray-100 px-6 py-3 flex items-center justify-between">
      {/* Left side: Menu toggle + Search */}
      <div className="flex items-center gap-4">
        <button
          onClick={() => dispatch(toggleSidebar())}
          className="p-2 rounded-xl hover:bg-gray-100 transition-colors lg:hidden"
        >
          <HiOutlineBars3 className="w-5 h-5 text-gray-600" />
        </button>
        <div className="hidden md:flex items-center bg-gray-50 rounded-xl px-4 py-2 w-80">
          <HiOutlineMagnifyingGlass className="w-4 h-4 text-gray-400 mr-2" />
          <input
            type="text"
            placeholder="Search doctors, interactions..."
            className="bg-transparent border-none outline-none text-sm w-full text-gray-600 placeholder-gray-400"
          />
        </div>
      </div>

      {/* Right side: Notifications + User */}
      <div className="flex items-center gap-4">
        <button className="relative p-2 rounded-xl hover:bg-gray-100 transition-colors">
          <HiOutlineBell className="w-5 h-5 text-gray-600" />
          <span className="absolute top-1 right-1 w-2 h-2 bg-red-500 rounded-full" />
        </button>
        <div className="flex items-center gap-3">
          <div className="w-9 h-9 bg-gradient-to-br from-primary-500 to-healthcare-accent rounded-full flex items-center justify-center">
            <span className="text-white text-sm font-semibold">
              {getInitials(user?.name || "User")}
            </span>
          </div>
          <div className="hidden sm:block">
            <p className="text-sm font-medium text-gray-700">{user?.name || "User"}</p>
            <p className="text-xs text-gray-400">{user?.role || "Field Rep"}</p>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Header;
