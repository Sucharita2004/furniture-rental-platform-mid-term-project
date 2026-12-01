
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
    <div className="min-h-screen bg-[#F5F6F9] px-5 py-8 md:px-8">

      {/* Page Header */}
      <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
        <div>
          <p className="mb-2 text-xs font-bold uppercase tracking-[3px] text-[#B58B39]">
            Account Settings
          </p>

          <h1 className="text-3xl font-extrabold text-[#17243D]">
            My Profile
          </h1>

          <p className="mt-2 text-sm text-gray-500">
            Manage your personal details and business information.
          </p>
        </div>

        <button className="flex items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-3 text-sm font-semibold text-white shadow-md transition hover:bg-[#263958]">
          <FiEdit2 size={16} />
          Edit Profile
        </button>
      </div>

      {/* Profile Overview */}
      <div className="mb-7 overflow-hidden rounded-2xl border border-[#ECEBE5] bg-white shadow-sm">

        <div className="h-32 bg-gradient-to-r from-[#17243D] via-[#263958] to-[#B58B39]" />

        <div className="px-6 pb-7 md:px-8">
          <div className="-mt-12 flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">

            <div className="flex flex-col gap-4 sm:flex-row sm:items-end">
              <div className="flex h-24 w-24 items-center justify-center rounded-2xl border-4 border-white bg-[#17243D] text-3xl font-bold text-[#DDBE70] shadow-lg">
                A
              </div>

              <div className="pb-1">
                <h2 className="text-2xl font-bold text-[#17243D]">
                  Alex Morgan
                </h2>

                <p className="mt-1 text-sm text-gray-500">
                  Premium Vendor
                </p>
              </div>
            </div>

            <div className="flex items-center gap-2 self-start rounded-full bg-emerald-50 px-4 py-2 text-xs font-bold text-emerald-600 sm:self-end">
              <FiCheckCircle size={15} />
              Verified Account
            </div>
          </div>

          <div className="mt-7 grid grid-cols-1 gap-4 border-t border-gray-100 pt-6 sm:grid-cols-3">

            <div>
              <p className="text-xs text-gray-400">Vendor ID</p>
              <p className="mt-1 font-semibold text-[#17243D]">
                VEN-2025-001
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Account Type</p>
              <p className="mt-1 font-semibold text-[#17243D]">
                Premium Vendor
              </p>
            </div>

            <div>
              <p className="text-xs text-gray-400">Account Status</p>
              <p className="mt-1 font-semibold text-emerald-600">
                Active
              </p>
            </div>

          </div>
        </div>
      </div>

      {/* Information Sections */}
      <div className="grid grid-cols-1 gap-6 xl:grid-cols-2">

        {/* Personal Information */}
        <div className="rounded-2xl border border-[#ECEBE5] bg-white p-6 shadow-sm md:p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#17243D]">
                Personal Information
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Your personal contact details
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39]">
              <FiUser size={19} />
            </div>
          </div>

          <div className="space-y-5">
            {personalInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F6F9] text-[#B58B39]">
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400">
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-[#17243D]">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Business Information */}
        <div className="rounded-2xl border border-[#ECEBE5] bg-white p-6 shadow-sm md:p-7">

          <div className="mb-6 flex items-center justify-between">
            <div>
              <h3 className="text-lg font-bold text-[#17243D]">
                Business Information
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Your registered business details
              </p>
            </div>

            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39]">
              <FiBriefcase size={19} />
            </div>
          </div>

          <div className="space-y-5">
            {businessInfo.map((item, index) => (
              <div
                key={index}
                className="flex items-start gap-4 border-b border-gray-100 pb-4 last:border-0 last:pb-0"
              >
                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F5F6F9] text-[#B58B39]">
                  {item.icon}
                </div>

                <div className="min-w-0">
                  <p className="text-xs text-gray-400">
                    {item.label}
                  </p>
                  <p className="mt-1 break-words text-sm font-semibold text-[#17243D]">
                    {item.value}
                  </p>
                </div>
              </div>
            ))}
          </div>
        </div>

      </div>

      {/* Account Security */}
      <div className="mt-6 rounded-2xl border border-[#ECEBE5] bg-white p-6 shadow-sm md:p-7">

        <div className="flex flex-col gap-4 sm:flex-row sm:items-center sm:justify-between">

          <div className="flex items-center gap-4">
            <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl bg-[#F8F3E7] text-[#B58B39]">
              <FiShield size={22} />
            </div>

            <div>
              <h3 className="font-bold text-[#17243D]">
                Account Security
              </h3>
              <p className="mt-1 text-xs text-gray-400">
                Keep your account information safe and secure.
              </p>
            </div>
          </div>

          <button className="rounded-xl border border-[#17243D] px-5 py-3 text-sm font-semibold text-[#17243D] transition hover:bg-[#17243D] hover:text-white">
            Change Password
          </button>

        </div>
      </div>

    </div>
  );
};

export default VendorProfile;
