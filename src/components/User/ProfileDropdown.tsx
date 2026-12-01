
import { useState } from "react";
import { Link } from "react-router-dom";
import { createPortal } from "react-dom";
import { account } from "../../lib/AppwriteClient";
import { toast } from "sonner";

import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiHeart,
  FiCreditCard,
  FiChevronDown,
  FiChevronRight,
  FiLogOut,
  FiX,
  FiCheckCircle,
  FiAlertCircle,
} from "react-icons/fi";

interface ProfileDropdownProps {
  onLogout?: () => void;
}

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const ProfileDropdown = ({ onLogout }: ProfileDropdownProps) => {
  const [isOpen, setIsOpen] = useState(false);
  const [isLogoutOpen, setIsLogoutOpen] = useState(false);
  const [isSuccessOpen, setIsSuccessOpen] = useState(false);
  const [isLoading, setIsLoading] = useState(false);

  const handleLogoutClick = () => {
    setIsLogoutOpen(true);
  };

  const handleCancelLogout = () => {
    setIsLogoutOpen(false);
  };


  const handleConfirmLogout = async () => {
    try {
      setIsLoading(true);

      await account.deleteSession({
        sessionId: "current",
      });

      setIsLogoutOpen(false);
      setIsOpen(false);
      setIsSuccessOpen(true);
    } catch (error) {
      console.error("Logout failed:", error);
      toast.error("Logout failed. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  const handleCloseSuccess = () => {
    setIsSuccessOpen(false);
    onLogout?.();
  };

  return (
    <div className="relative">
      {/* Profile Button */}
      <button
        type="button"
        onClick={() => setIsOpen((prev) => !prev)}
        aria-expanded={isOpen}
        aria-haspopup="menu"
        className="flex items-center gap-2 rounded-full border border-[#DDBE70] px-2 py-2 text-white transition hover:bg-[#DDBE70] hover:text-[#17243D] sm:px-4"
      >
        <span className="flex h-8 w-8 items-center justify-center rounded-full bg-[#DDBE70] text-[#17243D]">
          <FiUser size={18} />
        </span>

        <span className="hidden text-sm font-medium sm:inline">
          Profile
        </span>

        <FiChevronDown
          size={16}
          className={`hidden transition-transform duration-200 sm:block ${
            isOpen ? "rotate-180" : ""
          }`}
        />
      </button>

      {/* Profile Dropdown */}
      {isOpen && (
        <>
          <button
            type="button"
            aria-label="Close profile dropdown"
            onClick={() => setIsOpen(false)}
            className="fixed inset-0 z-40 cursor-default"
          />

          <div
            role="menu"
            className="absolute right-0 top-full z-50 mt-3 w-[270px] max-w-[calc(100vw-24px)] overflow-hidden rounded-2xl border border-[#E8E5DD] bg-white text-[#17243D] shadow-xl sm:w-[290px]"
          >
            {/* Dropdown Header */}
            <div className="flex items-center gap-3 bg-[#17243D] p-4 text-white">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-[#DDBE70] text-[#17243D]">
                <FiUser size={22} />
              </div>

              <div>
                <p className="font-semibold">My Account</p>
                <p className="text-xs text-[#DDBE70]">
                  Welcome to FurniRent
                </p>
              </div>
            </div>

            {/* Navigation Links */}
            <div className="p-2">
              {menuItems.map((item) => {
                const Icon = item.icon;

                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    role="menuitem"
                    onClick={() => setIsOpen(false)}
                    className="flex items-center gap-3 rounded-xl px-3 py-3 transition hover:bg-[#FFF9FA]"
                  >
                    <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-[#F5E9C9] text-[#17243D]">
                      <Icon size={18} />
                    </span>

                    <span className="flex-1 text-sm font-medium">
                      {item.label}
                    </span>

                    <FiChevronRight size={18} className="text-slate-400" />
                  </Link>
                );
              })}

              <div className="my-2 border-t border-[#ECE9E1]" />

              {/* Logout Button */}
              <button
                type="button"
                role="menuitem"
                onClick={handleLogoutClick}
                className="group flex w-full items-center gap-3 rounded-xl px-3 py-3 text-left transition hover:bg-red-50"
              >
                <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-lg bg-red-50 text-red-500 transition group-hover:bg-red-100">
                  <FiLogOut size={18} />
                </span>

                <span className="flex-1 text-sm font-semibold text-red-500">
                  Logout
                </span>

                <FiChevronRight size={18} className="text-red-300" />
              </button>
            </div>
          </div>
        </>
      )}

      {/* Logout Confirmation Popup */}
      {isLogoutOpen &&
        createPortal(
          <div className="fixed inset-0 z-[9999] flex items-center justify-center bg-[#101827]/60 px-4 py-6 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="logout-title"
              className="relative w-full max-w-[390px] rounded-3xl bg-white p-6 text-center shadow-2xl sm:p-8"
            >
              <button
                type="button"
                onClick={handleCancelLogout}
                aria-label="Close popup"
                className="absolute right-4 top-4 flex h-8 w-8 items-center justify-center rounded-full bg-gray-100 text-gray-500 transition hover:bg-gray-200"
              >
                <FiX size={17} />
              </button>

              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-red-50 text-red-500">
                <FiAlertCircle size={32} />
              </div>

              <h2
                id="logout-title"
                className="text-xl font-bold text-[#17243D]"
              >
                Confirm Logout
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                Are you sure you want to logout from your FurniRent account?
              </p>

              <div className="mt-7 flex gap-3">
                <button
                  type="button"
                  onClick={handleCancelLogout}
                  disabled={isLoading}
                  className="flex-1 rounded-xl border border-gray-200 px-4 py-3 text-sm font-semibold text-[#17243D] transition hover:bg-gray-50 disabled:opacity-50"
                >
                  Cancel
                </button>

                <button
                  type="button"
                  onClick={handleConfirmLogout}
                  disabled={isLoading}
                  className="flex-1 rounded-xl bg-red-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-red-200 transition hover:bg-red-600 disabled:cursor-not-allowed disabled:opacity-60"
                >
                  {isLoading ? "Logging out..." : "Yes, Logout"}
                </button>
              </div>
            </div>
          </div>,
          document.body
        )}

      {/* Logout Success Popup */}
      {isSuccessOpen &&
        createPortal(
          <div className="fixed inset-0 z-[10000] flex items-center justify-center bg-[#101827]/60 px-4 py-6 backdrop-blur-sm">
            <div
              role="dialog"
              aria-modal="true"
              aria-labelledby="success-title"
              className="w-full max-w-[360px] rounded-3xl bg-white p-7 text-center shadow-2xl"
            >
              <div className="mx-auto mb-5 flex h-16 w-16 items-center justify-center rounded-2xl bg-green-50 text-green-500">
                <FiCheckCircle size={34} />
              </div>

              <h2
                id="success-title"
                className="text-xl font-bold text-[#17243D]"
              >
                Logout Successful!
              </h2>

              <p className="mt-3 text-sm leading-6 text-gray-500">
                You have successfully logged out from your FurniRent account.
              </p>

              <button
                type="button"
                onClick={handleCloseSuccess}
                className="mt-7 w-full rounded-xl bg-[#17243D] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#263957]"
              >
                Done
              </button>
            </div>
          </div>,
          document.body
        )}
    </div>
  );
};

export default ProfileDropdown;
