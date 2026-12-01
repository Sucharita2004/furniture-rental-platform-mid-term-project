
import { useState } from "react";
import { Outlet } from "react-router-dom";
import { FiX } from "react-icons/fi";
import VendorSidebar from "./VendorSidebar";
import VendorNavbar from "./VendorNavbar";

const VendorWrapper = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F5F5F1]">
      <VendorSidebar />

      {mobileMenuOpen && (
        <div className="fixed inset-0 z-50 lg:hidden">
          <button
            type="button"
            aria-label="Close menu"
            onClick={() => setMobileMenuOpen(false)}
            className="absolute inset-0 bg-[#101C2D]/60 backdrop-blur-sm"
          />
          <div className="absolute left-0 top-0 h-full w-[280px]">
            <button
              type="button"
              onClick={() => setMobileMenuOpen(false)}
              className="absolute right-3 top-4 z-[60] flex h-9 w-9 items-center justify-center rounded-lg bg-white/10 text-white"
            >
              <FiX size={18} />
            </button>
            <VendorSidebar />
          </div>
        </div>
      )}

      <div className="min-h-screen lg:ml-[265px]">
        <VendorNavbar onMenuClick={() => setMobileMenuOpen(true)} />
        <main className="px-4 py-6 sm:px-7 sm:py-8 lg:px-9">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default VendorWrapper;
