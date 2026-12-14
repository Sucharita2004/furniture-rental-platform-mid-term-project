
import { useState } from "react";

import {
  FiMenu,
  FiSearch,
  FiBell,
  FiChevronDown,
  FiUser,
  FiSettings,
  FiLogOut,
  FiX,
} from "react-icons/fi";

interface VendorNavbarProps {
  onMenuClick: () => void;
}

const VendorNavbar = ({ onMenuClick }: VendorNavbarProps) => {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationOpen, setNotificationOpen] = useState(false);

  const closeDropdowns = () => {
    setProfileOpen(false);
    setNotificationOpen(false);
  };

  return (
    <header className="sticky top-0 z-30 w-full border-b border-[#E9E8E2] bg-white shadow-sm">
      <div className="flex h-[64px] items-center justify-between gap-2 px-3 sm:h-[76px] sm:gap-3 sm:px-7 lg:px-9">

        {/* Left Section */}
        <div className="flex min-w-0 items-center gap-2 sm:gap-3">

          {/* Mobile Menu */}
          <button
            type="button"
            onClick={() => {
              closeDropdowns();
              onMenuClick();
            }}
            aria-label="Open sidebar"
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#E8E7E1] bg-white text-[#17243D] transition hover:bg-[#FFF8E9] lg:hidden"
          >
            <FiMenu size={20} />
          </button>

          {/* Desktop Welcome */}
          <div className="hidden sm:block">
            <p className="text-[10px] font-bold tracking-[2px] text-[#B58B39]">
              VENDOR WORKSPACE
            </p>

            <h2 className="mt-1 text-sm font-bold text-[#17243D]">
              Welcome back, Alex
            </h2>
          </div>

          {/* Mobile Welcome */}
          <div className="min-w-0 sm:hidden">
            <h2 className="text-sm font-extrabold text-[#17243D]">
              Vendor Studio
            </h2>

            <p className="text-[10px] text-[#929AAA]">
              Your business overview
            </p>
          </div>
        </div>

        {/* Desktop Search */}
        <div className="hidden w-full max-w-[330px] lg:block">
          <div className="flex h-11 items-center gap-3 rounded-xl border border-[#E9E8E2] bg-[#F8F8F5] px-4 transition focus-within:border-[#DDBE70]">
            <FiSearch className="text-[#A5A9B0]" size={17} />

            <input
              type="text"
              placeholder="Search anything..."
              readOnly
              className="w-full bg-transparent text-xs text-[#17243D] outline-none placeholder:text-[#A5A9B0]"
            />

            <span className="rounded-md border border-[#E5E5E0] bg-white px-2 py-1 text-[9px] text-[#A5A9B0]">
              ⌘ K
            </span>
          </div>
        </div>

        {/* Right Section */}
        <div className="flex shrink-0 items-center gap-1.5 sm:gap-4">

          {/* Notifications */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setNotificationOpen(!notificationOpen);
                setProfileOpen(false);
              }}
              aria-label="Notifications"
              className="relative flex h-9 w-9 items-center justify-center rounded-xl border border-[#ECEBE6] bg-white text-[#17243D] transition hover:bg-[#FFF8E9] sm:h-10 sm:w-10"
            >
              <FiBell size={18} />

              <span className="absolute right-2 top-2 h-2 w-2 rounded-full border-2 border-white bg-[#D95F50]" />
            </button>

            {notificationOpen && (
              <div className="absolute right-0 top-12 z-50 w-[min(270px,calc(100vw-24px))] rounded-2xl border border-[#ECEBE6] bg-white p-4 shadow-xl">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-bold text-[#17243D]">
                    Notifications
                  </p>

                  <button
                    type="button"
                    onClick={() => setNotificationOpen(false)}
                    className="text-[#929AAA]"
                  >
                    <FiX size={16} />
                  </button>
                </div>

                <div className="mt-4 space-y-3">
                  <div className="rounded-xl bg-[#FFF8E9] p-3">
                    <p className="text-xs font-bold text-[#17243D]">
                      New booking request
                    </p>

                    <p className="mt-1 text-[10px] text-[#929AAA]">
                      A customer requested a sofa rental.
                    </p>
                  </div>

                  <div className="rounded-xl bg-[#F5F7FA] p-3">
                    <p className="text-xs font-bold text-[#17243D]">
                      Payment received
                    </p>

                    <p className="mt-1 text-[10px] text-[#929AAA]">
                      Your latest payment has been recorded.
                    </p>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Profile */}
          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setProfileOpen(!profileOpen);
                setNotificationOpen(false);
              }}
              className="flex items-center gap-1.5 rounded-xl border border-[#ECEBE6] p-1 sm:gap-3 sm:p-1.5 sm:pr-3"
            >
              <div className="flex h-8 w-8 items-center justify-center rounded-xl bg-[#17243D] text-sm font-extrabold text-[#DDBE70] sm:h-9 sm:w-9">
                A
              </div>

              <div className="hidden text-left sm:block">
                <p className="text-xs font-bold text-[#17243D]">
                  Alex Morgan
                </p>

                <p className="mt-0.5 text-[9px] text-[#929AAA]">
                  Premium Vendor
                </p>
              </div>

              <FiChevronDown
                size={15}
                className="hidden text-[#929AAA] sm:block"
              />
            </button>

            {profileOpen && (
              <div className="absolute right-0 top-12 z-50 w-48 overflow-hidden rounded-xl border border-[#ECEBE6] bg-white p-2 shadow-xl sm:top-14">
                <div className="border-b border-[#F0EFEA] px-3 py-2">
                  <p className="text-xs font-bold text-[#17243D]">
                    Alex Morgan
                  </p>

                  <p className="break-all text-[10px] text-[#929AAA]">
                    vendor@example.com
                  </p>
                </div>

                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#526078] hover:bg-[#F8F8F5]"
                >
                  <FiUser size={15} />
                  My Profile
                </button>

                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#526078] hover:bg-[#F8F8F5]"
                >
                  <FiSettings size={15} />
                  Settings
                </button>

                <button
                  type="button"
                  className="flex w-full items-center gap-3 rounded-lg px-3 py-2.5 text-xs text-[#D95F50] hover:bg-red-50"
                >
                  <FiLogOut size={15} />
                  Logout
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </header>
  );
};

export default VendorNavbar;
