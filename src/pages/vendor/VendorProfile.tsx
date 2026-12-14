import {
  FiUser,
  FiMail,
  FiPhone,
  FiMapPin,
  FiCalendar,
  FiEdit2,
  FiBriefcase,
  FiShield,
  FiCheckCircle,
  FiGlobe,
} from "react-icons/fi";

const VendorProfile = () => {
  const personalInfo = [
    {
      label: "Full Name",
      value: "Alex Morgan",
      icon: <FiUser />,
    },
    {
      label: "Email Address",
      value: "alex.morgan@example.com",
      icon: <FiMail />,
    },
    {
      label: "Phone Number",
      value: "+91 98765 43210",
      icon: <FiPhone />,
    },
    {
      label: "Location",
      value: "Kolkata, West Bengal, India",
      icon: <FiMapPin />,
    },
  ];

  const businessInfo = [
    {
      label: "Business Name",
      value: "Morgan Furniture House",
      icon: <FiBriefcase />,
    },
    {
      label: "Business Email",
      value: "business@example.com",
      icon: <FiMail />,
    },
    {
      label: "Website",
      value: "www.morganfurniture.com",
      icon: <FiGlobe />,
    },
    {
      label: "Member Since",
      value: "January 2025",
      icon: <FiCalendar />,
    },
  ];

  return (
    <div className="min-h-screen w-full min-w-0 bg-[#F5F6F9] px-3 py-5 sm:px-5 sm:py-8 md:px-8">
      {/* Page Header */}
      <div className="mb-7 flex flex-col justify-between gap-4 sm:flex-row sm:items-end sm:gap-5">
        <div className="min-w-0">
          <p className="mb-2 text-[10px] font-bold uppercase tracking-[2px] text-[#B58B39] sm:text-xs sm:tracking-[3px]">
            Account Settings
          </p>

          <h1 className="text-2xl font-extrabold text-[#17243D] sm:text-3xl">
            My Profile
          </h1>

          <p className="mt-2 max-w-xl text-xs leading-6 text-gray-500 sm:text-sm">
            Manage your personal details and business information.
          </p>
        </div>

        <button
          type="button"
          className="flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#263958] sm:w-fit"
        >
          <FiEdit2 size={16} />
          Edit Profile
        </button>
      </div>

      {/* Profile Overview */}
      <div className="mb-6 w-full min-w-0 overflow-hidden rounded-2xl border border-[#ECEBE5] bg-white shadow-sm sm:mb-7">
        <div className="h-24 bg-gradient-to-r from-[#17243D] via-[#263958] to-[#B58B39] sm:h-32" />

        <div className="px-4 pb-6 sm:px-6 sm:pb-7 md:px-8">
          <div className="-mt-10 flex flex-col gap-4 sm:-mt-12 sm:flex-row sm:items-end sm:justify-between sm:gap-5">
            <div className="flex min-w-0 flex-col gap-3 sm:flex-row sm:items-end sm:gap-4">
              <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl border-4 border-white bg-[#17243D] text-2xl font-bold text-[#DDBE70] shadow-lg sm:h-24 sm:w-24 sm:text-3xl">
                A
              </div>

              <div className="min-w-0 pb-1">
                <h2 className="break-words text-xl font-bold text-[#17243D] sm:text-2xl">
                  Alex Morgan
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Premium Vendor
                </p>
              </div>
            </div>

            <div className="flex w-fit items-center gap-2 self-start rounded-full bg-emerald-50 px-3 py-2 text-[10px] font-bold text-emerald-600 sm:self-end sm:px-4 sm:text-xs">
              <FiCheckCircle size={15} />
              Verified Account
            </div>
          </div>

          {/* Account Details */}
          <div className="mt-6 grid grid-cols-1 gap-4 border-t border-gray-100 pt-5 sm:mt-7 sm:grid-cols-3 sm:gap-5 sm:pt-6">
            <div className="min-w-0">
              <p className="text-xs text-gray-400">
                Vendor ID
              </p>

              <p className="mt-1 break-all text-sm font-semibold text-[#17243D]">
                VEN-2025-001
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-xs text-gray-400">
                Account Type
              </p>

              <p className="mt-1 text-sm font-semibold text-[#17243D]">
                Premium Vendor
              </p>
            </div>

            <div className="min-w-0">
              <p className="text-xs text-gray-400">
                Account Status
              </p>

              <p className="mt-1 text-sm font-semibold text-emerald-600">
                Active
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Information Sections */}
      <div className="grid grid-cols-1 gap-5 xl:grid-cols-2 xl:gap-6">
        {/* Personal Information */}
        <div className="min-w-0 rounded-2xl border border-[#ECEBE5] bg-white p-4 shadow-sm sm:p-6 md:p-7">
          <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
            <div className="min-w-0">
              <h3 className="text-base font-bold text-[#17243D] sm:text-lg">
                Personal Information
              </h3>

              <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                Your personal contact details
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39] sm:h-10 sm:w-10">
              <FiUser size={19} />
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {personalInfo.map((item, index) => (
              <div
                key={index}
                className="flex min-w-0 items-start gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0 sm:gap-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F6F9] text-[#B58B39] sm:h-10 sm:w-10">
                  {item.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-400">
                    {item.label}
                  </p>

                  <p className="mt-1 break-all text-xs font-semibold leading-5 text-[#17243D] sm:text-sm sm:break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Information */}
        <div className="min-w-0 rounded-2xl border border-[#ECEBE5] bg-white p-4 shadow-sm sm:p-6 md:p-7">
          <div className="mb-5 flex items-center justify-between gap-3 sm:mb-6">
            <div className="min-w-0">
              <h3 className="text-base font-bold text-[#17243D] sm:text-lg">
                Business Information
              </h3>

              <p className="mt-1 text-[10px] text-gray-400 sm:text-xs">
                Your registered business details
              </p>
            </div>

            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39] sm:h-10 sm:w-10">
              <FiBriefcase size={19} />
            </div>
          </div>

          <div className="space-y-4 sm:space-y-5">
            {businessInfo.map((item, index) => (
              <div
                key={index}
                className="flex min-w-0 items-start gap-3 border-b border-gray-100 pb-4 last:border-0 last:pb-0 sm:gap-4"
              >
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#F5F6F9] text-[#B58B39] sm:h-10 sm:w-10">
                  {item.icon}
                </div>

                <div className="min-w-0 flex-1">
                  <p className="text-xs text-gray-400">
                    {item.label}
                  </p>

                  <p className="mt-1 break-all text-xs font-semibold leading-5 text-[#17243D] sm:text-sm sm:break-words">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Account Security */}
      <div className="mt-5 w-full min-w-0 rounded-2xl border border-[#ECEBE5] bg-white p-4 shadow-sm sm:mt-6 sm:p-6 md:p-7">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between sm:gap-5">
          <div className="flex min-w-0 items-center gap-3 sm:gap-4">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39] sm:h-12 sm:w-12">
              <FiShield size={22} />
            </div>

            <div className="min-w-0">
              <h3 className="text-sm font-bold text-[#17243D] sm:text-base">
                Account Security
              </h3>

              <p className="mt-1 text-[10px] leading-5 text-gray-400 sm:text-xs">
                Keep your account information safe and secure.
              </p>
            </div>
          </div>

          <button
            type="button"
            className="w-full rounded-xl border border-[#17243D] px-5 py-3 text-xs font-semibold text-[#17243D] transition hover:bg-[#17243D] hover:text-white sm:w-fit sm:text-sm"
          >
            Change Password
          </button>
        </div>
      </div>
    </div>
  );
};

export default VendorProfile;