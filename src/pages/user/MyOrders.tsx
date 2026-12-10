
import { Link, NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiPackage,
  FiArrowRight,
  FiClipboard,
} from "react-icons/fi";
import { useAppSelector } from "../../hooks/useRedux";

interface OrderItem {
  furnitureId: string;
  name: string;
  category?: string;
  image: string;
  pricePerDay: number;
  quantity: number;
}

interface Order {
  $id: string;
  userId: string;
  items: OrderItem[];
  totalAmount: number;
  status: string;
  startDate?: string;
  endDate?: string;
  $createdAt?: string;
}

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const MyOrders = () => {
  const user = useAppSelector((state) => state.auth.user);

  const allOrders = useAppSelector(
    (state) => (state as any).orders?.orders ?? [],
  ) as Order[];

  const userId = user?.$id;

  const orders = allOrders.filter((order) => order.userId === userId);

  const activeOrders = orders.filter(
    (order) => order.status?.toLowerCase() === "active",
  );

  const completedOrders = orders.filter(
    (order) => order.status?.toLowerCase() === "completed",
  );

  const getStatusStyle = (status: string) => {
    switch (status?.toLowerCase()) {
      case "active":
        return "bg-emerald-50 text-emerald-700";

      case "completed":
        return "bg-slate-100 text-slate-600";

      case "pending":
        return "bg-amber-50 text-amber-700";

      case "cancelled":
        return "bg-red-50 text-red-700";

      default:
        return "bg-blue-50 text-blue-700";
    }
  };

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            My Orders
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Track and review your furniture rental orders.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-6 lg:grid-cols-[260px_1fr]">
          {/* Account Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E9C9]">
                <FiUser size={23} />
              </div>

              <div className="min-w-0">
                <h2 className="font-semibold">Your Account</h2>
                <p className="truncate text-xs text-slate-500">
                  {user?.name ?? "Welcome to FurniRent"}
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

          {/* Orders Content */}
          <section className="space-y-5">
            {/* Statistics */}
            <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Total Orders</p>
                <h2 className="mt-2 text-3xl font-bold">
                  {orders.length}
                </h2>
              </div>

              <div className="rounded-2xl border border-emerald-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Active Orders</p>
                <h2 className="mt-2 text-3xl font-bold text-emerald-600">
                  {activeOrders.length}
                </h2>
              </div>

              <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">Completed Orders</p>
                <h2 className="mt-2 text-3xl font-bold text-slate-600">
                  {completedOrders.length}
                </h2>
              </div>
            </div>

            {/* Empty State */}
            {!userId ? (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiUser className="mx-auto text-4xl text-slate-300" />

                <h3 className="mt-4 text-xl font-bold">
                  Please Login
                </h3>

                <p className="mt-2 text-sm text-slate-500">
                  Login to view your furniture rental orders.
                </p>
              </div>
            ) : orders.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
                <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5E9C9]">
                  <FiClipboard size={28} className="text-[#B08D3B]" />
                </div>

                <h3 className="mt-5 text-xl font-bold">
                  No Orders Yet!
                </h3>

                <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                  You haven't placed any furniture rental orders yet.
                  Explore our collection and place your first order.
                </p>

                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17243D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263957]"
                >
                  Explore Furniture
                  <FiArrowRight />
                </Link>
              </div>
            ) : (
              /* Order Cards */
              orders.map((order) => (
                <article
                  key={order.$id}
                  className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6"
                >
                  <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                    <div>
                      <p className="text-xs text-slate-500">
                        Order ID
                      </p>

                      <p className="mt-1 font-bold">
                        {order.$id}
                      </p>

                      <p className="mt-1 text-xs text-slate-400">
                        {order.$createdAt
                          ? new Date(order.$createdAt).toLocaleDateString(
                              "en-IN",
                            )
                          : ""}
                      </p>
                    </div>

                    <span
                      className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                        order.status,
                      )}`}
                    >
                      {order.status}
                    </span>
                  </div>

                  {order.items?.map((item, index) => (
                    <div
                      key={`${item.furnitureId}-${index}`}
                      className="flex flex-col gap-4 border-b border-slate-100 py-4 last:border-0 sm:flex-row sm:items-center"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-36 w-full rounded-xl bg-slate-50 object-cover sm:w-40"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#B08D3B]">
                          {item.category ?? "Furniture"}
                        </p>

                        <h3 className="mt-1 text-lg font-bold">
                          {item.name}
                        </h3>

                        <p className="mt-2 text-sm text-slate-500">
                          Quantity: {item.quantity}
                        </p>

                        <p className="mt-1 text-sm text-slate-500">
                          ₹{item.pricePerDay.toLocaleString("en-IN")} / day
                        </p>
                      </div>
                    </div>
                  ))}

                  <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                    <div>
                      <p className="text-xs text-slate-500">
                        Order Total
                      </p>

                      <p className="mt-1 text-xl font-bold">
                        ₹{order.totalAmount.toLocaleString("en-IN")}
                      </p>
                    </div>

                    <div className="flex flex-wrap gap-2">
                      <Link
                        to={`/orders/${order.$id}`}
                        className="inline-flex items-center justify-center gap-2 rounded-lg border border-slate-200 px-4 py-2 text-sm font-medium transition hover:bg-[#FFF9FA]"
                      >
                        Order Details
                        <FiArrowRight />
                      </Link>

                      <Link
                        to="/"
                        className="inline-flex items-center justify-center gap-2 rounded-lg bg-[#17243D] px-4 py-2 text-sm font-medium text-white transition hover:bg-[#263957]"
                      >
                        <FiPackage />
                        Rent Again
                      </Link>
                    </div>
                  </div>
                </article>
              ))
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyOrders;
