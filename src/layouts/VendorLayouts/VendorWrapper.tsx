
import { useState } from "react";
import { Outlet } from "react-router-dom";

import VendorNavbar from "./VendorNavbar";
import VendorSidebar from "./VendorSidebar";

const VendorWrapper = () => {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const closeMobileMenu = () => {
    setMobileMenuOpen(false);
  };

  return (
    <div className="min-h-screen overflow-x-hidden bg-[#F5F5F1]">
      <VendorSidebar
        isOpen={mobileMenuOpen}
        onClose={closeMobileMenu}
      />

      <div className="min-h-screen min-w-0 lg:ml-[265px]">
        <VendorNavbar
          onMenuClick={() => setMobileMenuOpen(true)}
        />

        <main className="w-full min-w-0 px-3 py-5 sm:px-6 sm:py-7 lg:px-9 lg:py-8">
          <Outlet />
        </main>
      </div>
    </div>
  );
};

export default VendorWrapper;
