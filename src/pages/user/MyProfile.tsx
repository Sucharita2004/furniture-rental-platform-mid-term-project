
import { Link } from "react-router-dom";

import {
  FiUser,
  FiMail,
  FiShield,
  FiHash,
  FiCalendar,
  FiCheckCircle,
  FiAward,
} from "react-icons/fi";

import { useAppSelector } from "../../hooks/useRedux";
import UserAccountSidebar from "../../components/User/account/UserAccountSidebar";

const MyProfile = () => {
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticate = useAppSelector(
    (state) => state.auth.isAuthenticate
  );

  if (!isAuthenticate || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F6F8FB] px-4">
        <div className="w-full max-w-md rounded-3xl border border-[#DCE3EE] bg-white p-10 text-center shadow-[0_12px_32px_-10px_rgba(23,36,61,0.1)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#17243D] text-[#DDBE70]">
            <FiUser size={28} />
          </div>

          <h2 className="mt-5 text-xl font-bold text-[#17243D]">
            Please Login
          </h2>

          <p className="mt-2 text-sm text-slate-500">
            Login to view and manage your FurniRent profile details.
          </p>

          <Link
            to="/"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-[#17243D] px-6 py-2.5 text-sm font-semibold text-[#DDBE70] transition hover:bg-[#223354]"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  const initials = user.name
    ? user.name
        .split(" ")
        .map((n: string) => n[0])
        .slice(0, 2)
        .join("")
        .toUpperCase()
    : null;

  const memberSince = "Active Member";

  const accountStatus = "Active Account";

  const profileDetails = [
    {
      label: "Full Name",
      value: user.name,
      subtext: "Registered display name",
      icon: FiUser,
    },
    {
      label: "Email Address",
      value: user.email,
      subtext: "Primary contact & login ID",
      icon: FiMail,
    },
    {
      label: "Account Role",
      value: user.role || "Customer",
      subtext: "Standard rental privileges",
      icon: FiShield,
      capitalize: true,
    },
    {
      label: "Member Since",
      value: memberSince,
      subtext: "Account registration date",
      icon: FiCalendar,
    },
    {
      label: "Account Status",
      value: accountStatus,
      subtext: "Eligible for flexible rentals",
      icon: FiCheckCircle,
    },
    {
      label: "User ID",
      value: user.$id,
      subtext: "Unique FurniRent reference ID",
      icon: FiHash,
      mono: true,
    },
  ];

  return (
    <main className="min-h-screen bg-[#F6F8FB] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        {/* Page Header */}
        <div className="mb-8 flex flex-col justify-between gap-4 sm:flex-row sm:items-end">
          <div>
            <p className="mb-1.5 text-xs font-bold uppercase tracking-[2.2px] text-[#9E7B2F]">
              My Account
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#17243D] sm:text-4xl">
              My Profile
            </h1>

            <p className="mt-1.5 text-sm text-slate-500">
              View and manage your personal FurniRent account details.
            </p>
          </div>

          <div className="inline-flex w-fit items-center gap-2 rounded-full border border-[#E5D9B8] bg-[#FAF4E4] px-4 py-2 text-xs font-semibold text-[#17243D]">
            <FiAward className="text-[#9E7B2F]" size={15} />
            <span>FurniRent Priority Member</span>
          </div>
        </div>

        {/* Account Sidebar + Profile Content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[270px_minmax(0,1fr)]">
          <UserAccountSidebar />

          {/* Profile Content */}
          <section className="min-w-0 space-y-6">
            {/* Hero Profile Banner */}
            <div className="overflow-hidden rounded-3xl border border-[#243656] bg-[#17243D] text-white shadow-[0_14px_34px_-12px_rgba(23,36,61,0.3)]">
              <div className="h-1.5 w-full bg-gradient-to-r from-[#C8A452] via-[#EED492] to-[#C8A452]" />

              <div className="flex flex-col items-center gap-5 p-6 sm:flex-row sm:p-8">
                {/* Monogram Avatar */}
                <div className="flex h-20 w-20 shrink-0 items-center justify-center rounded-2xl bg-[#223354] text-2xl font-extrabold tracking-wider text-[#DDBE70] ring-2 ring-[#DDBE70]/50">
                  {initials || <FiUser size={34} />}
                </div>

                <div className="text-center sm:text-left">
                  <div className="inline-flex items-center gap-2 rounded-md bg-[#DDBE70]/15 px-2.5 py-0.5 text-[11px] font-semibold uppercase tracking-wider text-[#E8CE8D]">
                    Welcome to FurniRent
                  </div>

                  <h2 className="mt-2 text-2xl font-bold tracking-tight text-white">
                    {user.name}
                  </h2>

                  <p className="mt-0.5 text-sm text-slate-300">
                    {user.email}
                  </p>

                  <div className="mt-3 flex flex-wrap items-center justify-center gap-2 sm:justify-start">
                    <span className="rounded-lg bg-white/10 px-3 py-1 text-xs font-semibold capitalize text-[#E8CE8D]">
                      {user.role || "Member"}
                    </span>

                    <span className="rounded-lg bg-white/5 px-3 py-1 text-xs text-slate-300">
                      Joined {memberSince}
                    </span>
                  </div>
                </div>
              </div>
            </div>

            {/* Personal Information Grid */}
            <div className="rounded-3xl border border-[#DCE3EE] bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6 flex flex-col justify-between gap-2 border-b border-slate-100 pb-5 sm:flex-row sm:items-center">
                <div>
                  <h2 className="text-xl font-bold text-[#17243D]">
                    Personal Information
                  </h2>

                  <p className="mt-1 text-sm text-slate-500">
                    Your registered FurniRent account credentials and metadata.
                  </p>
                </div>

                <span className="w-fit rounded-lg bg-[#EEF2F7] px-3 py-1.5 text-xs font-semibold text-[#17243D]">
                  Read-Only Details
                </span>
              </div>

              <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                {profileDetails.map(
                  ({
                    label,
                    value,
                    subtext,
                    icon: Icon,
                    capitalize,
                    mono,
                  }) => (
                    <div
                      key={label}
                      className="rounded-2xl border border-[#E3E9F2] bg-[#F8FAFC] p-5 transition-colors hover:border-[#DDBE70]/80 hover:bg-[#FCFBF7]"
                    >
                      <div className="flex items-center gap-3">
                        <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#17243D] text-[#DDBE70]">
                          <Icon size={18} />
                        </div>

                        <div>
                          <p className="text-xs font-semibold uppercase tracking-wider text-slate-400">
                            {label}
                          </p>

                          <p className="text-[11px] text-slate-400">
                            {subtext}
                          </p>
                        </div>
                      </div>

                      <p
                        className={`mt-4 break-all text-base font-bold text-[#17243D] ${
                          capitalize ? "capitalize" : ""
                        } ${mono ? "font-mono text-sm" : ""}`}
                      >
                        {value || "Not available"}
                      </p>
                    </div>
                  )
                )}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyProfile;
