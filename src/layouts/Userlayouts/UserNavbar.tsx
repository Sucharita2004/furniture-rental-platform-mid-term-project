
import { NavLink } from "react-router-dom";
import { Button } from "@mui/material";
import { FaSignInAlt } from "react-icons/fa";
import {
  FiShoppingCart,
  FiHeart,
  FiMenu,
  FiX,
  FiArrowUpRight,
} from "react-icons/fi";
import { toast } from "sonner";

import AuthDialog from "../../components/auth/AuthDialog";
import ProfileDropdown from "../../components/User/ProfileDropdown";
import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { handleOpenAuthDialog } from "../../store/slice/auth.slice";

const navLinks = [
  { name: "Home", path: "/" },
  { name: "About", path: "/about" },
  { name: "Furniture", path: "/furniture" },
  { name: "Contact", path: "/contact" },
];

const UserNavbar = () => {
  const dispatch = useAppDispatch();

  const { isAuthenticate, user } = useAppSelector(
    (state) => state.auth,
  );

  const userId = user?.$id ?? "";

  const cartCount = useAppSelector(
    (state) =>
      state.cart.cartByUser[userId]?.reduce(
        (total, item) => total + item.quantity,
        0,
      ) ?? 0,
  );

  const wishlistCount = useAppSelector(
    (state) =>
      state.wishlist.wishlistByUser[userId]?.length ?? 0,
  );

  const handleWishlistClick = () => {
    if (!isAuthenticate) {
      toast.info("Please login to view your wishlist.");
    }
  };

  const handleCartClick = () => {
    if (!isAuthenticate) {
      toast.info("Please login to view your cart.");
    }
  };

  return (
    <header className="fixed inset-x-0 top-2 z-50 w-full bg-transparent px-2 sm:px-6 lg:px-10">
      <nav className="relative mx-auto max-w-[1440px] rounded-2xl border border-[#DDBE70]/20 bg-[#17243D]/95 px-2.5 shadow-[0_18px_40px_-12px_rgba(11,18,32,0.55)] backdrop-blur-xl sm:px-7">

        {/* TOP BORDER */}
        <div className="pointer-events-none absolute inset-x-6 top-0 h-[1px] bg-gradient-to-r from-transparent via-[#DDBE70]/60 to-transparent sm:inset-x-10" />

        <div className="flex h-[68px] items-center justify-between gap-2 sm:h-[74px] sm:gap-4">

          {/* LOGO */}
          <NavLink
            to="/"
            className="group flex shrink-0 items-center transition-transform duration-300 hover:scale-[1.02]"
          >
            <img
              src="/furnirent-logo.png"
              alt="FurniRent"
              className="h-9 w-[108px] object-contain sm:h-12 sm:w-40 lg:w-44"
            />
          </NavLink>

          {/* DESKTOP NAVIGATION */}
          <div className="hidden items-center gap-1.5 rounded-full border border-white/10 bg-[#101A2E]/85 p-1.5 shadow-inner lg:flex">
            {navLinks.map((link) => (
              <NavLink
                key={link.name}
                to={link.path}
                end={link.path === "/"}
                className={({ isActive }) =>
                  `relative rounded-full px-5 py-2 text-[13.5px] font-semibold tracking-wide transition-all duration-300 ${
                    isActive
                      ? "bg-[#DDBE70] text-[#17243D] shadow-[0_4px_14px_rgba(221,190,112,0.35)]"
                      : "text-white/80 hover:bg-white/[0.06] hover:text-[#DDBE70]"
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
          </div>

          {/* RIGHT ACTION CLUSTER */}
          <div className="flex shrink-0 items-center gap-1.5 sm:gap-3.5">

            {/* DESKTOP WISHLIST & CART */}
            <div className="hidden items-center gap-2 sm:flex">

              {/* WISHLIST */}
              {isAuthenticate ? (
                <NavLink
                  to="/wishlist"
                  aria-label="Wishlist"
                  className={({ isActive }) =>
                    `relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isActive
                        ? "border-[#DDBE70] bg-[#DDBE70] text-[#17243D]"
                        : "border-white/10 bg-white/[0.04] text-white/85 hover:border-[#DDBE70]/50 hover:bg-[#DDBE70]/15 hover:text-[#DDBE70]"
                    }`
                  }
                >
                  <FiHeart size={17} />

                  {wishlistCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DDBE70] px-1 text-[10px] font-extrabold text-[#17243D]">
                      {wishlistCount}
                    </span>
                  )}
                </NavLink>
              ) : (
                <button
                  type="button"
                  onClick={handleWishlistClick}
                  aria-label="Wishlist"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85 transition-all duration-200 hover:border-[#DDBE70]/50 hover:bg-[#DDBE70]/15 hover:text-[#DDBE70]"
                >
                  <FiHeart size={17} />
                </button>
              )}

              {/* CART */}
              {isAuthenticate ? (
                <NavLink
                  to="/cart"
                  aria-label="Shopping Cart"
                  className={({ isActive }) =>
                    `relative flex h-10 w-10 items-center justify-center rounded-xl border transition-all duration-200 ${
                      isActive
                        ? "border-[#DDBE70] bg-[#DDBE70] text-[#17243D]"
                        : "border-white/10 bg-white/[0.04] text-white/85 hover:border-[#DDBE70]/50 hover:bg-[#DDBE70]/15 hover:text-[#DDBE70]"
                    }`
                  }
                >
                  <FiShoppingCart size={17} />

                  {cartCount > 0 && (
                    <span className="absolute -right-1.5 -top-1.5 flex h-4 min-w-4 items-center justify-center rounded-full bg-[#DDBE70] px-1 text-[10px] font-extrabold text-[#17243D]">
                      {cartCount}
                    </span>
                  )}
                </NavLink>
              ) : (
                <button
                  type="button"
                  onClick={handleCartClick}
                  aria-label="Shopping Cart"
                  className="flex h-10 w-10 items-center justify-center rounded-xl border border-white/10 bg-white/[0.04] text-white/85 transition-all duration-200 hover:border-[#DDBE70]/50 hover:bg-[#DDBE70]/15 hover:text-[#DDBE70]"
                >
                  <FiShoppingCart size={17} />
                </button>
              )}
            </div>

            <span className="hidden h-6 w-[1px] bg-white/10 sm:block" />

            {/* AUTH / PROFILE */}
            {isAuthenticate ? (
              <ProfileDropdown />
            ) : (
              <Button
                onClick={() =>
                  dispatch(handleOpenAuthDialog())
                }
                startIcon={<FaSignInAlt size={15} />}
                sx={{
                  borderRadius: "14px",
                  border: "1px solid rgba(221,190,112,0.55)",
                  backgroundColor: "rgba(221,190,112,0.08)",
                  color: "#DDBE70",
                  padding: {
                    xs: "7px 10px",
                    sm: "8px 18px",
                  },
                  fontSize: {
                    xs: "12px",
                    sm: "13.5px",
                  },
                  fontWeight: 600,
                  textTransform: "none",
                  minWidth: "auto",
                  whiteSpace: "nowrap",
                  transition: "all 0.25s ease",
                  "& .MuiButton-startIcon": {
                    marginRight: {
                      xs: "5px",
                      sm: "8px",
                    },
                    marginLeft: 0,
                  },
                  "&:hover": {
                    backgroundColor: "#DDBE70",
                    borderColor: "#DDBE70",
                    color: "#17243D",
                    boxShadow:
                      "0 8px 20px -4px rgba(221,190,112,0.4)",
                  },
                }}
              >
                Login
              </Button>
            )}

            {/* MOBILE MENU */}
            <div className="relative lg:hidden">

              <input
                type="checkbox"
                id="mobile-nav-toggle"
                className="peer hidden"
              />

              {/* OPEN MENU */}
              <label
                htmlFor="mobile-nav-toggle"
                aria-label="Toggle Menu"
                className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-white/15 bg-white/[0.05] text-[#DDBE70] transition hover:bg-[#DDBE70] hover:text-[#17243D] peer-checked:hidden sm:h-10 sm:w-10"
              >
                <FiMenu size={20} />
              </label>

              {/* CLOSE MENU */}
              <label
                htmlFor="mobile-nav-toggle"
                aria-label="Close Menu"
                className="hidden h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#DDBE70] bg-[#DDBE70] text-[#17243D] transition peer-checked:flex sm:h-10 sm:w-10"
              >
                <FiX size={20} />
              </label>

              {/* MOBILE DROPDOWN */}
              <div className="pointer-events-none absolute right-0 top-[calc(100%+18px)] z-50 w-[min(290px,calc(100vw-16px))] origin-top-right scale-95 rounded-2xl border border-[#DDBE70]/25 bg-[#17243D] p-3 opacity-0 shadow-2xl backdrop-blur-xl transition-all duration-200 peer-checked:pointer-events-auto peer-checked:scale-100 peer-checked:opacity-100 sm:w-[320px] sm:p-4">

                {/* NAVIGATION LINKS */}
                <div className="flex flex-col gap-1.5">
                  {navLinks.map((link) => (
                    <NavLink
                      key={link.name}
                      to={link.path}
                      end={link.path === "/"}
                      className={({ isActive }) =>
                        `flex items-center justify-between rounded-xl px-4 py-3 text-sm font-semibold transition ${
                          isActive
                            ? "bg-[#DDBE70] text-[#17243D]"
                            : "text-white/85 hover:bg-white/[0.06] hover:text-[#DDBE70]"
                        }`
                      }
                    >
                      <span>{link.name}</span>
                      <FiArrowUpRight size={15} />
                    </NavLink>
                  ))}
                </div>

                {/* MOBILE QUICK LINKS */}
                <div className="mt-3 grid grid-cols-2 gap-2 border-t border-white/10 pt-3 sm:hidden">

                  {/* MOBILE WISHLIST */}
                  {isAuthenticate ? (
                    <NavLink
                      to="/wishlist"
                      className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2.5 text-[11px] font-semibold text-white/90 transition hover:border-[#DDBE70]/50 hover:text-[#DDBE70]"
                    >
                      <FiHeart
                        size={14}
                        className="shrink-0 text-[#DDBE70]"
                      />
                      <span className="truncate">
                        Wishlist ({wishlistCount})
                      </span>
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={handleWishlistClick}
                      className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2.5 text-[11px] font-semibold text-white/90 transition hover:border-[#DDBE70]/50 hover:text-[#DDBE70]"
                    >
                      <FiHeart
                        size={14}
                        className="shrink-0 text-[#DDBE70]"
                      />
                      <span>Wishlist</span>
                    </button>
                  )}

                  {/* MOBILE CART */}
                  {isAuthenticate ? (
                    <NavLink
                      to="/cart"
                      className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2.5 text-[11px] font-semibold text-white/90 transition hover:border-[#DDBE70]/50 hover:text-[#DDBE70]"
                    >
                      <FiShoppingCart
                        size={14}
                        className="shrink-0 text-[#DDBE70]"
                      />
                      <span className="truncate">
                        Cart ({cartCount})
                      </span>
                    </NavLink>
                  ) : (
                    <button
                      type="button"
                      onClick={handleCartClick}
                      className="flex min-w-0 items-center justify-center gap-1.5 rounded-xl border border-white/10 bg-white/[0.04] px-1.5 py-2.5 text-[11px] font-semibold text-white/90 transition hover:border-[#DDBE70]/50 hover:text-[#DDBE70]"
                    >
                      <FiShoppingCart
                        size={14}
                        className="shrink-0 text-[#DDBE70]"
                      />
                      <span>Cart</span>
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>

        <AuthDialog />
      </nav>
    </header>
  );
};

export default UserNavbar;
