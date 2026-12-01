
import { Link, NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiEdit2,
  FiMapPin,
  FiMail,
  FiPhone,
} from "react-icons/fi";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const MyProfile = () => {
  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">My Profile</h1>
          <p className="mt-2 text-sm text-slate-500">
            Manage your personal information and account.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E9C9] text-[#17243D]">
                <FiUser size={23} />
              </div>
              <div>
                <h2 className="font-semibold">Your Account</h2>
                <p className="text-xs text-slate-500">Welcome to FurniRent</p>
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
                        : "text-slate-600 hover:bg-[#FFF9FA] hover:text-[#17243D]"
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
            <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8">
              <div className="mb-7 flex flex-wrap items-center justify-between gap-4">
                <div>
                  <h2 className="text-xl font-bold">Personal Information</h2>
                  <p className="mt-1 text-sm text-slate-500">
                    Your basic account details.
                  </p>
                </div>
                <button
                  type="button"
                  className="flex items-center gap-2 rounded-lg bg-[#17243D] px-4 py-2.5 text-sm font-medium text-white transition hover:bg-[#263957]"
                >
                  <FiEdit2 size={16} />
                  Edit Profile
                </button>
              </div>

              <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
                <div>
                  <p className="mb-1 text-sm text-slate-500">Full Name</p>
                  <p className="font-semibold">John Doe</p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-500">Email Address</p>
                  <p className="flex items-center gap-2 font-medium">
                    <FiMail className="text-[#B08D3B]" />
                    john@example.com
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-500">Phone Number</p>
                  <p className="flex items-center gap-2 font-medium">
                    <FiPhone className="text-[#B08D3B]" />
                    +91 98765 43210
                  </p>
                </div>
                <div>
                  <p className="mb-1 text-sm text-slate-500">Address</p>
                  <p className="flex items-center gap-2 font-medium">
                    <FiMapPin className="shrink-0 text-[#B08D3B]" />
                    Kolkata, West Bengal
                  </p>
                </div>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <Link
                to="/my-orders"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <FiShoppingBag size={25} className="mb-4 text-[#B08D3B]" />
                <h3 className="font-bold">My Orders</h3>
                <p className="mt-2 text-sm text-slate-500">
                  View your furniture rental orders.
                </p>
                <span className="mt-4 inline-block text-sm font-semibold">
                  View Orders →
                </span>
              </Link>

              <Link
                to="/wishlist"
                className="rounded-2xl border border-slate-100 bg-white p-6 shadow-sm transition hover:-translate-y-1 hover:shadow-md"
              >
                <FiHeart size={25} className="mb-4 text-[#B08D3B]" />
                <h3 className="font-bold">My Wishlist</h3>
                <p className="mt-2 text-sm text-slate-500">
                  Find furniture you have saved.
                </p>
                <span className="mt-4 inline-block text-sm font-semibold">
                  View Wishlist →
                </span>
              </Link>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyProfile;
