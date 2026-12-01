
import { Link, NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiPackage,
  FiArrowRight,
} from "react-icons/fi";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const orders = [
  {
    id: "FR-1001",
    name: "Modern Lounge Chair",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=500&q=80",
    rentalPeriod: "01 Nov - 30 Nov, 2026",
    total: 2500,
    status: "Active",
  },
  {
    id: "FR-1002",
    name: "Minimal Wooden Table",
    category: "Dining Room",
    image:
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=500&q=80",
    rentalPeriod: "01 Sep - 30 Sep, 2026",
    total: 1800,
    status: "Completed",
  },
  {
    id: "FR-1003",
    name: "Comfortable Sofa",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1555041469-a586c61ea9bc?auto=format&fit=crop&w=500&q=80",
    rentalPeriod: "10 Oct - 10 Nov, 2026",
    total: 4500,
    status: "Pending",
  },
];

const MyOrders = () => {
  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">My Orders</h1>
          <p className="mt-2 text-sm text-slate-500">
            Track and review your furniture rental orders.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E9C9]">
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

          <section className="space-y-5">
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Orders</p>
                <h2 className="mt-2 text-3xl font-bold">{orders.length}</h2>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Active Orders</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {orders.filter((order) => order.status === "Active").length}
                </h2>
              </div>
              <div className="rounded-2xl bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Completed Orders</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {orders.filter((order) => order.status === "Completed").length}
                </h2>
              </div>
            </div>

            {orders.map((order) => (
              <article
                key={order.id}
                className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:p-6"
              >
                <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                  <div>
                    <p className="text-xs text-slate-500">Order ID</p>
                    <p className="mt-1 font-bold">{order.id}</p>
                  </div>
                  <span
                    className={`rounded-full px-3 py-1 text-xs font-semibold ${
                      order.status === "Active"
                        ? "bg-emerald-50 text-emerald-700"
                        : order.status === "Completed"
                          ? "bg-slate-100 text-slate-600"
                          : "bg-amber-50 text-amber-700"
                    }`}
                  >
                    {order.status}
                  </span>
                </div>

                <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
                  <img
                    src={order.image}
                    alt={order.name}
                    className="h-36 w-full rounded-xl object-cover sm:w-40"
                  />
                  <div className="min-w-0 flex-1">
                    <p className="text-xs text-[#B08D3B]">{order.category}</p>
                    <h3 className="mt-1 text-lg font-bold">{order.name}</h3>
                    <p className="mt-2 text-sm text-slate-500">
                      Rental Period: {order.rentalPeriod}
                    </p>
                    <p className="mt-2 font-semibold">
                      ₹{order.total.toLocaleString("en-IN")}
                    </p>
                  </div>
                  <div className="flex flex-wrap gap-2 sm:flex-col">
                    <Link
                      to="/my-profile"
                      className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:bg-[#FFF9FA]"
                    >
                      Order Details <FiArrowRight />
                    </Link>
                    <Link
                      to="/cart"
                      className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#17243D] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#263957]"
                    >
                      <FiPackage /> Rent Again
                    </Link>
                  </div>
                </div>
              </article>
            ))}
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyOrders;
