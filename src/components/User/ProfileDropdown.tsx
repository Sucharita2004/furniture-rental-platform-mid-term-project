
import { useState } from "react";
import { NavLink } from "react-router-dom";
import { toast } from "sonner";

import {
  FiUser,
  FiPackage,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiLogOut,
  FiArrowUpRight,
  FiChevronDown,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { logoutUserThunk } from "../../store/slice/auth.slice";

const menuItems = [
  { name: "My Profile", path: "/profile", icon: FiUser },
  { name: "My Orders", path: "/orders", icon: FiPackage },
  { name: "My Cart", path: "/cart", icon: FiShoppingCart },
  { name: "Checkout", path: "/checkout", icon: FiCreditCard },
  { name: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const ProfileDropdown = () => {
  const dispatch = useAppDispatch();
  const { isLoading } = useAppSelector((state) => state.auth);

  const [isOpen, setIsOpen] = useState(false);

  const logout = async () => {
    try {
      const response = await dispatch(logoutUserThunk()).unwrap();

      if (response?.success) {
        toast.success("User Logout Successfully");
        setIsOpen(false);
      } else {
        toast.error(response?.message || "Logout Failed");
      }
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Logout Failed",
      );
    }
  };

  return (
    <div className="group relative shrink-0">
      {/* Profile Button */}
      <button
        type="button"
        aria-haspopup="true"
        aria-expanded={isOpen}
        onClick={() => setIsOpen((prev) => !prev)}
        className="flex shrink-0 items-center gap-1.5 rounded-full border border-[#DDBE70]/50 bg-[#DDBE70]/10 px-2.5 py-2 text-[11px] font-semibold text-[#DDBE70] shadow-sm transition-all duration-300 hover:border-[#DDBE70] hover:bg-[#DDBE70] hover:text-[#17243D] sm:gap-2.5 sm:px-5 sm:py-2.5 sm:text-sm"
      >
        <FiUser size={15} className="shrink-0 sm:h-[17px] sm:w-[17px]" />

        <span className="whitespace-nowrap">My Account</span>

        <FiChevronDown
          size={13}
          className={`shrink-0 transition-transform duration-300 sm:h-[15px] sm:w-[15px] ${
            isOpen ? "rotate-180" : "group-hover:rotate-180"
          }`}
        />
      </button>

      {/* Profile Dropdown */}
      <div
        className={`invisible absolute right-0 top-full z-[60] mt-3 w-[min(270px,calc(100vw-24px))] translate-y-2 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100 ${
          isOpen
            ? "visible translate-y-0 opacity-100"
            : "pointer-events-none"
        }`}
      >
        <div className="overflow-hidden rounded-2xl border border-[#DDBE70]/30 bg-[#17243D] shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
          {/* Profile Header */}
          <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#263956] to-[#17243D] px-4 py-4 sm:px-5 sm:py-5">
            <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full border border-[#DDBE70]/20" />
            <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full border border-[#DDBE70]/20" />

            <div className="relative flex items-center gap-3">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#DDBE70]/50 bg-[#DDBE70]/15 text-[#DDBE70] shadow-lg sm:h-12 sm:w-12">
                <FiUser size={22} />
              </div>

              <div>
                <p className="text-sm font-bold tracking-wide text-white">
                  My Account
                </p>
                <p className="mt-1 text-[10px] tracking-wider text-[#DDBE70] sm:text-[11px]">
                  WELCOME TO FURNIRENT
                </p>
              </div>
            </div>
          </div>

          {/* Menu Items */}
          <div className="space-y-1 p-2.5 sm:p-3">
            {menuItems.map((item) => {
              const Icon = item.icon;

              return (
                <NavLink
                  key={item.path}
                  to={item.path}
                  onClick={() => setIsOpen(false)}
                  className={({ isActive }) =>
                    `group/item flex items-center justify-between rounded-xl px-3 py-3 transition-all duration-200 ${
                      isActive
                        ? "bg-[#DDBE70] text-[#17243D] shadow-md"
                        : "text-white/75 hover:bg-white/10 hover:text-[#DDBE70]"
                    }`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <div className="flex items-center gap-3">
                        <Icon
                          size={18}
                          className={
                            isActive
                              ? "text-[#17243D]"
                              : "text-[#DDBE70]"
                          }
                        />

                        <span className="text-[13px] font-semibold">
                          {item.name}
                        </span>
                      </div>

                      <FiArrowUpRight
                        size={15}
                        className={`transition-transform duration-200 group-hover/item:-translate-y-0.5 group-hover/item:translate-x-0.5 ${
                          isActive
                            ? "opacity-100"
                            : "opacity-0 group-hover/item:opacity-100"
                        }`}
                      />
                    </>
                  )}
                </NavLink>
              );
            })}
          </div>

          {/* Logout */}
          <div className="border-t border-white/10 bg-[#111D33] p-3">
            <button
              type="button"
              onClick={logout}
              disabled={isLoading}
              className="flex w-full items-center justify-between rounded-xl px-3 py-3 text-red-400 transition-all duration-200 hover:bg-red-500/10 hover:text-red-300 disabled:cursor-not-allowed disabled:opacity-50"
            >
              <div className="flex items-center gap-3">
                <FiLogOut size={18} />
                <span className="text-[13px] font-semibold">
                  {isLoading ? "Logging out..." : "Logout"}
                </span>
              </div>

              <FiArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default ProfileDropdown;
