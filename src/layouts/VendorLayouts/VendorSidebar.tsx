
import { NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";

import {
  FiGrid,
  FiBox,
  FiCalendar,
  FiDollarSign,
  FiUser,
  FiLogOut,
  FiChevronRight,
  FiX,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";

const menuItems = [
  { label: "Overview", path: "/vendor", icon: FiGrid, end: true },
  { label: "My Furniture", path: "/vendor/furniture", icon: FiBox },
  { label: "Bookings", path: "/vendor/bookings", icon: FiCalendar },
  { label: "Earnings", path: "/vendor/earnings", icon: FiDollarSign },
  { label: "My Profile", path: "/vendor/profile", icon: FiUser },
];

interface VendorSidebarProps {
  isOpen: boolean;
  onClose: () => void;
}

const VendorSidebar = ({ isOpen, onClose }: VendorSidebarProps) => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const { isLoading } = useAppSelector((state) => state.auth);

  const handleLogout = async () => {
    try {
      await dispatch(logoutUserThunk()).unwrap();

      toast.success("Vendor Logout Successfully");
      onClose();
      navigate("/", { replace: true });
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Logout Failed",
      );
    }
  };

  return (
    <>
      {/* Mobile Overlay */}
      {isOpen && (
        <button
          type="button"
          aria-label="Close sidebar"
          onClick={onClose}
          className="fixed inset-0 z-[55] bg-black/55 lg:hidden"
        />
      )}

      {/* Sidebar */}
      <aside
        className={`
          fixed inset-y-0 left-0 z-[60]
          flex h-dvh w-[min(85vw,265px)] shrink-0
          flex-col overflow-y-auto
          bg-[#142238] text-white
          shadow-2xl
          transition-transform duration-300 ease-in-out
          lg:z-40 lg:w-[265px] lg:translate-x-0 lg:shadow-none
          ${isOpen ? "translate-x-0" : "-translate-x-full"}
        `}
      >
        {/* Logo */}
        <div className="flex shrink-0 items-center justify-between border-b border-white/10 px-5 py-5 sm:px-7 sm:py-7">
          <NavLink
            to="/"
            onClick={onClose}
            className="flex min-w-0 items-center gap-3"
          >
            <img
              src="/furnirent-logo.png"
              alt="FurniRent Logo"
              className="h-12 w-auto object-contain sm:h-16"
            />
          </NavLink>

          {/* Mobile Close Button */}
          <button
            type="button"
            onClick={onClose}
            aria-label="Close sidebar"
            className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-white/10 text-white transition hover:bg-white/20 lg:hidden"
          >
            <FiX size={19} />
          </button>
        </div>

        {/* Navigation */}
        <div className="px-4 pt-6 sm:px-5 sm:pt-8">
          <p className="mb-4 px-3 text-[10px] font-bold tracking-[2px] text-white/35">
            WORKSPACE
          </p>

          <nav className="space-y-2">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  end={item.end}
                  onClick={onClose}
                  className={({ isActive }) =>
                    `group relative flex items-center gap-3 overflow-hidden rounded-xl px-4 py-3.5 text-[13px] font-semibold transition-all duration-300 ${
                      isActive
                        ? "bg-[#DDBE70] text-[#142238] shadow-lg shadow-black/10"
                        : "text-white/60 hover:bg-white/[0.07] hover:text-white"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <Icon size={18} className="shrink-0" />

                      <span className="flex-1">
                        {item.label}
                      </span>

                      {isActive ? (
                        <FiChevronRight size={17} />
                      ) : (
                        <span className="h-1.5 w-1.5 rounded-full bg-white/15 transition group-hover:bg-[#DDBE70]" />
                      )}
                    </>
                  )}
                </NavLink>
              );
            })}
          </nav>
        </div>

        {/* Bottom Section */}
        <div className="mt-auto px-4 pb-5 pt-8 sm:px-5 sm:pb-6">
          {/* Logout */}
          <button
            type="button"
            onClick={handleLogout}
            disabled={isLoading}
            className="group mb-5 mt-4 flex w-full items-center gap-3 rounded-xl border border-red-400/20 bg-red-500/10 px-4 py-4 text-[13px] font-semibold text-red-400 transition-all duration-300 hover:border-red-400 hover:bg-red-500 hover:text-white disabled:cursor-not-allowed disabled:opacity-50"
          >
            <FiLogOut
              size={18}
              className="shrink-0 transition-transform duration-300 group-hover:translate-x-1"
            />

            <span>
              {isLoading ? "Logging out..." : "Logout"}
            </span>
          </button>

          <div className="mb-4 h-px bg-white/10" />

          {/* Back to Website */}
          <NavLink
            to="/"
            onClick={onClose}
            className="flex items-center gap-3 rounded-xl px-4 py-3 text-xs font-semibold text-white/55 transition hover:bg-white/[0.07] hover:text-[#DDBE70]"
          >
            <FiLogOut size={17} />
            Back to Website
          </NavLink>

          <p className="mt-5 text-center text-[9px] tracking-wider text-white/25">
            FURNIRENT VENDOR PANEL · 2026
          </p>
        </div>
      </aside>
    </>
  );
};

export default VendorSidebar;
