
import { NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
} from "react-icons/fi";

import { useAppSelector } from "../../../hooks/useRedux";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const CheckoutSidebar = () => {
  const user = useAppSelector((state) => state.auth.user);

  const name = user?.name ?? "";
  const email = user?.email ?? "";

  return (
    <aside className="h-fit overflow-hidden rounded-[24px] border border-[#EAE3D7] bg-white shadow-[0_8px_35px_rgba(23,36,61,0.035)]">
      <div className="bg-[#F1EBDD] px-5 py-6">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#17243D] text-[#DDBE70]">
            <FiUser size={22} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17C37]">
              My Account
            </p>

            <h2 className="mt-1 truncate text-sm font-bold text-[#17243D]">
              {name}
            </h2>

            <p className="truncate text-xs text-slate-500">
              {email}
            </p>
          </div>
        </div>
      </div>

      <div className="p-3">
        <p className="mb-3 px-3 pt-2 text-[10px] font-bold uppercase tracking-[0.18em] text-slate-400">
          Account Navigation
        </p>

        <nav className="space-y-1">
          {menuItems.map(({ label, path, icon: Icon }) => (
            <NavLink
              key={path}
              to={path}
              className={({ isActive }) =>
                `group flex items-center justify-between rounded-xl px-3.5 py-3 text-sm transition-all duration-200 ${
                  isActive
                    ? "bg-[#17243D] font-semibold text-white shadow-md shadow-[#17243D]/15"
                    : "text-slate-600 hover:bg-[#F8F5EF] hover:text-[#17243D]"
                }`
              }
            >
              {({ isActive }) => (
                <>
                  <span className="flex items-center gap-3">
                    <span
                      className={`flex h-8 w-8 items-center justify-center rounded-lg ${
                        isActive
                          ? "bg-white/10 text-[#DDBE70]"
                          : "bg-[#F6F3ED] text-[#A17C37] group-hover:bg-[#F0E8D8]"
                      }`}
                    >
                      <Icon size={17} />
                    </span>

                    {label}
                  </span>

                  {isActive && (
                    <span className="h-1.5 w-1.5 rounded-full bg-[#DDBE70]" />
                  )}
                </>
              )}
            </NavLink>
          ))}
        </nav>
      </div>
    </aside>
  );
};

export default CheckoutSidebar;
