import { NavLink } from "react-router-dom";

import { toast } from "sonner";

import AuthDialog from "../../components/auth/AuthDialog";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { Button } from "@mui/material";
import {
  handleOpenAuthDialog,
  logoutUserThunk,
} from "../../store/slice/auth.slice";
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
import { FaSignInAlt } from "react-icons/fa";

const UserNavbar = () => {
  const dispatch = useAppDispatch();

  const { isAuthenticate, isLoading } = useAppSelector((state) => state.auth);

  const navLinks = [
    { name: "Home", path: "/" },
    { name: "About", path: "/about" },
    { name: "Furniture", path: "/furniture" },
    { name: "Contact", path: "/contact" },
  ];

  const logout = async () => {
    try {
      const response = await dispatch(logoutUserThunk()).unwrap();

      if (response?.success) {
        toast.success("User Logout Successfully");
      } else {
        toast.error(response?.message || "Logout Failed");
      }
    } catch (error) {
      toast.error(typeof error === "string" ? error : "Logout Failed");
    }
  };

  return (
    <>
      <nav className="fixed top-0 left-0 z-50 w-full border-b border-white/10 bg-[#17243D]/95 shadow-lg backdrop-blur-xl">
        <div className="mx-auto flex h-[82px] max-w-[1440px] items-center justify-between px-5 sm:px-8 lg:px-12">
          {/* LOGO */}
          <NavLink to="/" className="flex shrink-0 items-center">
            <img
              src="/furnirent-logo.png"
              alt="FurniRent"
              className="h-14 w-48 object-contain"
            />
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-9 lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `group relative py-2 text-[14px] font-medium tracking-wide transition-colors duration-300 ${
                    isActive
                      ? "text-[#DDBE70]"
                      : "text-white/80 hover:text-[#DDBE70]"
                  }`
                }
              >
                {link.name}

                <span className="absolute bottom-0 left-0 h-[2px] w-0 bg-[#DDBE70] transition-all duration-300 group-hover:w-full" />
              </NavLink>
            ))}
          </div>
          {isAuthenticate ? (
            <div className="group relative">
              {/* Profile Button */}
              <button className="group flex items-center gap-2.5 rounded-full border border-[#DDBE70]/50 bg-[#DDBE70]/10 px-5 py-2.5 text-sm font-semibold text-[#DDBE70] shadow-sm transition-all duration-300 hover:border-[#DDBE70] hover:bg-[#DDBE70] hover:text-[#17243D]">
                <FiUser size={17} />
                <span>My Account</span>
                <FiChevronDown
                  size={15}
                  className="transition-transform duration-300 group-hover:rotate-180"
                />
              </button>

              {/* Profile Dropdown */}
              <div className="invisible absolute right-0 top-full z-50 mt-3 w-[270px] translate-y-3 opacity-0 transition-all duration-300 group-hover:visible group-hover:translate-y-0 group-hover:opacity-100 group-focus-within:visible group-focus-within:translate-y-0 group-focus-within:opacity-100">
                <div className="overflow-hidden rounded-2xl border border-[#DDBE70]/30 bg-[#17243D] shadow-[0_15px_50px_rgba(0,0,0,0.35)]">
                  {/* Profile Header */}
                  <div className="relative overflow-hidden border-b border-white/10 bg-gradient-to-br from-[#263956] to-[#17243D] px-5 py-5">
                    <div className="absolute -right-8 -top-10 h-28 w-28 rounded-full border border-[#DDBE70]/20" />
                    <div className="absolute -right-3 -top-5 h-20 w-20 rounded-full border border-[#DDBE70]/20" />

                    <div className="relative flex items-center gap-3">
                      <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-[#DDBE70]/50 bg-[#DDBE70]/15 text-[#DDBE70] shadow-lg">
                        <FiUser size={23} />
                      </div>

                      <div>
                        <p className="text-sm font-bold tracking-wide text-white">
                          My Account
                        </p>
                        <p className="mt-1 text-[11px] tracking-wider text-[#DDBE70]">
                          WELCOME TO FURNIRENT
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Menu Items */}
                  <div className="space-y-1 p-3">
                    {[
                      {
                        name: "My Profile",
                        path: "/profile",
                        icon: FiUser,
                      },
                      {
                        name: "My Orders",
                        path: "/orders",
                        icon: FiPackage,
                      },
                      {
                        name: "My Cart",
                        path: "/cart",
                        icon: FiShoppingCart,
                      },
                      {
                        name: "Checkout",
                        path: "/checkout",
                        icon: FiCreditCard,
                      },
                      {
                        name: "Wishlist",
                        path: "/wishlist",
                        icon: FiHeart,
                      },
                    ].map((item) => {
                      const Icon = item.icon;

                      return (
                        <NavLink
                          key={item.path}
                          to={item.path}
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
          ) : (
            <Button
              onClick={() => dispatch(handleOpenAuthDialog())}
              startIcon={<FaSignInAlt size={17} />}
              sx={{
                borderRadius: "50px",
                border: "1px solid rgba(221,190,112,0.6)",
                color: "#DDBE70",
                padding: "10px 20px",
                textTransform: "none",
                "&:hover": {
                  backgroundColor: "#DDBE70",
                  color: "#17243D",
                },
              }}
            >
              Login
            </Button>
          )}

          <AuthDialog />
        </div>
      </nav>
    </>
  );
};

export default UserNavbar;
