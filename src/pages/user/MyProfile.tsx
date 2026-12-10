
import { NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiMail,
  FiShield,
  FiCalendar,
} from "react-icons/fi";
import { useAppSelector } from "../../hooks/useRedux";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const MyProfile = () => {
  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticate = useAppSelector(
    (state) => state.auth.isAuthenticate,
  );

  if (!isAuthenticate || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF9FA] px-4">
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <FiUser className="mx-auto text-4xl text-[#B08D3B]" />
          <h2 className="mt-4 text-xl font-bold text-[#17243D]">
            Please Login
          </h2>
          <p className="mt-2 text-sm text-slate-500">
            Login to view your profile details.
          </p>
        </div>
      </main>
    );
  }

  const profileDetails = [
    {
      label: "Full Name",
      value: user.name,
      icon: FiUser,
    },
    {
      label: "Email Address",
      value: user.email,
      icon: FiMail,
    },
    {
      label: "Account Role",
      value: user.role,
      icon: FiShield,
    },
    {
      label: "User ID",
      value: user.$id,
      icon: FiCalendar,
    },
  ];

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">
            My Profile
          </h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage and view your personal account information.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E9C9]">
                <FiUser size={23} />
              </div>
              <div className="min-w-0">
                <h2 className="font-semibold">Your Account</h2>
                <p className="truncate text-xs text-slate-500">
                  {user.name}
                </p>
              </div>
            </div>

            <nav className="space-y-1">
              {menuItems.map(({ label, path, icon: Icon }) => (
                <NavLink
                  key={path}
                  to={path}
                  className={({ isActive }) =>
                    `flex items-center gap-3 rounded-xl px-4 py-3 text-sm font-medium transition ${
                      isActive
                        ? "bg-[#17243D] text-white"
                        : "text-slate-600 hover:bg-[#FFF9FA]"
                    }`
                  }
                >
                  <Icon size={18} />
                  {label}
                </NavLink>
              ))}
            </nav>
          </aside>

          <section className="space-y-6">
            <div className="overflow-hidden rounded-2xl bg-[#17243D] p-6 text-white shadow-sm sm:p-8">
              <div className="flex flex-col items-center gap-5 sm:flex-row">
                <div className="flex h-20 w-20 items-center justify-center rounded-full bg-[#F5E9C9] text-[#17243D]">
                  <FiUser size={38} />
                </div>

                <div className="text-center sm:text-left">
                  <p className="text-sm text-[#E5C46B]">
                    Welcome to FurniRent
                  </p>
                  <h2 className="mt-1 text-2xl font-bold">
                    {user.name}
                  </h2>
                  <p className="mt-1 text-sm text-slate-300">
                    {user.email}
                  </p>
                  <span className="mt-3 inline-block rounded-full bg-white/10 px-4 py-1 text-xs font-semibold capitalize text-[#E5C46B]">
                    {user.role}
                  </span>
                </div>
              </div>
            </div>

            <div className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm sm:p-8">
              <div className="mb-6">
                <h2 className="text-xl font-bold">
                  Personal Information
                </h2>
                <p className="mt-1 text-sm text-slate-500">
                  Your registered account details.
                </p>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                {profileDetails.map(({ label, value, icon: Icon }) => (
                  <div
                    key={label}
                    className="rounded-xl border border-slate-100 bg-[#FFF9FA] p-5"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#F5E9C9] text-[#B08D3B]">
                        <Icon size={19} />
                      </div>
                      <p className="text-sm text-slate-500">{label}</p>
                    </div>

                    <p className="mt-4 break-all font-semibold text-[#17243D]">
                      {value || "Not available"}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyProfile;
