import { NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiChevronRight,
  FiShield,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

const menuItems = [
  {
    label: "My Profile",
    path: "/profile",
    icon: FiUser,
  },
  {
    label: "My Orders",
    path: "/orders",
    icon: FiShoppingBag,
  },
  {
    label: "My Cart",
    path: "/cart",
    icon: FiShoppingCart,
  },
  {
    label: "Checkout",
    path: "/checkout",
    icon: FiCreditCard,
  },
  {
    label: "Wishlist",
    path: "/wishlist",
    icon: FiHeart,
  },
];

const UserAccountSidebar = () => {
  const user = useAppSelector((state) => state.auth.user);

  const initials = user?.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : null;

  return (
    <aside className="h-fit w-full rounded-3xl border border-[#DCE3EE] bg-[#EEF2F7] p-4 shadow-[0_10px_30px_-10px_rgba(23,36,61,0.1)]">
      {/* Clean Navy & Gold Profile Card */}
      <div className="rounded-2xl bg-[#17243D] p-5 text-white">
        <div className="flex items-center gap-3.5">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#223354] text-base font-bold tracking-wider text-[#DDBE70] ring-1 ring-[#DDBE70]/40">
            {initials || <FiUser size={20} />}
          </div>

          <div className="min-w-0 flex-1">
            <span className="block text-[10px] font-semibold uppercase tracking-[2px] text-[#DDBE70]">
              FurniRent
            </span>

            <h2 className="mt-0.5 truncate text-base font-bold text-white">
              {user?.name || "Your Account"}
            </h2>

            <p className="truncate text-xs text-slate-300/80">
              {user?.email || "Manage your rentals"}
            </p>
          </div>
        </div>

        <div className="mt-4 flex items-center justify-between border-t border-white/10 pt-3 text-xs">
          <span className="text-slate-300">Member Dashboard</span>
          <span className="inline-flex items-center gap-1.5 font-medium text-[#E8CE8D]">
            <FiShield size={12} />
            Active
          </span>
        </div>
      </div>

      {/* Navigation Section */}
      <div className="mt-5">
        <p className="mb-2.5 px-3 text-[11px] font-semibold uppercase tracking-[1.6px] text-[#64748B]">
          Account Menu
        </p>

        <nav className="space-y-1.5">
          {menuItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-2xl px-3.5 py-3 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-[#17243D] font-semibold text-white shadow-sm"
                    : "bg-white/80 font-medium text-[#2D3B52] hover:bg-white hover:text-[#17243D]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-xl transition-colors ${
                        isActive
                          ? "bg-[#DDBE70] text-[#17243D]"
                          : "bg-[#E8EEF6] text-[#17243D]/75 group-hover:bg-[#F5E9C9] group-hover:text-[#17243D]"
                      }`}
                    >
                      <Icon size={16} />
                    </span>
                    <span>{label}</span>
                  </span>

                  <FiChevronRight
                    size={16}
                    className={`transition-transform duration-200 ${
                      isActive
                        ? "text-[#DDBE70]"
                        : "text-slate-400 group-hover:translate-x-0.5 group-hover:text-[#17243D]"
                    }`}
                  />
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>

      {/* Clean Cream Footer Note */}
      <div className="mt-5 rounded-2xl border border-[#E5D9B8] bg-[#FAF4E4] p-4">
        <div className="flex items-center gap-2">
          <FiHeart className="text-[#9E7B2F]" size={14} />
          <span className="text-xs font-bold text-[#17243D]">
            Love your space
          </span>
        </div>
        <p className="mt-1 text-[11px] leading-relaxed text-[#5A6577]">
          Make your home more beautiful with furniture that feels like you.
        </p>
      </div>
    </aside>
  );
};

export default UserAccountSidebar;