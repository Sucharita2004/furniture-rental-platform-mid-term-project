import { useEffect } from "react";
import { Link } from "react-router-dom";

import {
  FiUser,
  FiPackage,
  FiArrowRight,
  FiClipboard,
  FiLoader,
  FiAlertCircle,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { getUserOrdersThunk } from "../../store/slice/user/order.slice";
import type { OrderWithItems } from "../../types/interface/User/Order.interface";
import { getProductImageUrl } from "../../services/helper/api-functions/user/product.function";
import UserAccountSidebar from "../../components/User/account/UserAccountSidebar";

const MyOrders = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);

  const { userOrders, isLoading, isError } = useAppSelector(
    (state) => state.order,
  );

  const userId = user?.$id;

  useEffect(() => {
    if (userId) {
      dispatch(getUserOrdersThunk(userId));
    }
  }, [dispatch, userId]);

  const orders: OrderWithItems[] = userOrders;

  const activeOrders = orders.filter(
    (order) => order.orderStatus.toLowerCase() === "active",
  );

  const completedOrders = orders.filter(
    (order) => order.orderStatus.toLowerCase() === "fulfilled",
  );

  const getStatusStyle = (status: string) => {
    switch (status.toLowerCase()) {
      case "active":
        return "bg-emerald-50 text-emerald-700";

      case "fulfilled":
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
        {/* Page Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">My Orders</h1>

          <p className="mt-2 text-sm text-slate-500">
            Track and review your furniture rental orders.
          </p>
        </div>

        {/* Account Sidebar + Orders Content */}
        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_minmax(0,1fr)]">
          <UserAccountSidebar />

          {/* Orders Content */}
          <section className="min-w-0 space-y-5">
            {!userId ? (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiUser className="mx-auto text-4xl text-slate-300" />

                <h3 className="mt-4 text-xl font-bold">Please Login</h3>

                <p className="mt-2 text-sm text-slate-500">
                  Login to view your furniture rental orders.
                </p>
              </div>
            ) : isLoading ? (
              /* Loading */
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-20 text-center shadow-sm">
                <FiLoader className="mx-auto animate-spin text-3xl text-[#B08D3B]" />

                <p className="mt-4 text-sm font-medium text-slate-500">
                  Loading your orders...
                </p>
              </div>
            ) : isError ? (
              /* Error */
              <div className="rounded-2xl border border-red-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiAlertCircle className="mx-auto text-4xl text-red-500" />

                <h3 className="mt-4 text-xl font-bold">
                  Unable to Load Orders
                </h3>

                <p className="mt-2 text-sm text-red-500">{isError}</p>

                <button
                  type="button"
                  onClick={() => dispatch(getUserOrdersThunk(userId))}
                  className="mt-5 rounded-xl bg-[#17243D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263957]"
                >
                  Try Again
                </button>
              </div>
            ) : (
              <>
                {/* Statistics */}
                <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
                  <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm">
                    <p className="text-sm text-slate-500">Total Orders</p>

                    <h2 className="mt-2 text-3xl font-bold">{orders.length}</h2>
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

                {orders.length === 0 ? (
                  /* Empty State */
                  <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
                    <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-full bg-[#F5E9C9]">
                      <FiClipboard size={28} className="text-[#B08D3B]" />
                    </div>

                    <h3 className="mt-5 text-xl font-bold">No Orders Yet!</h3>

                    <p className="mx-auto mt-2 max-w-sm text-sm text-slate-500">
                      You haven't placed any furniture rental orders yet.
                      Explore our collection and place your first order.
                    </p>

                    <Link
                      to="/furniture"
                      className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17243D] px-6 py-3 text-sm font-semibold text-white transition hover:bg-[#263957]"
                    >
                      Explore Furniture
                      <FiArrowRight />
                    </Link>
                  </div>
                ) : (
                  /* User Orders */
                  orders.map((order) => (
                    <article
                      key={order.$id}
                      className="rounded-2xl border border-slate-100 bg-white p-4 shadow-sm transition hover:shadow-md sm:p-6"
                    >
                      {/* Order Header */}
                      <div className="mb-4 flex flex-wrap items-center justify-between gap-3 border-b border-slate-100 pb-4">
                        <div>
                          <p className="text-xs text-slate-500">Order ID</p>

                          <p className="mt-1 break-all font-bold">
                            {order.$id}
                          </p>

                          <p className="mt-1 text-xs text-slate-400">
                            {order.orderDate
                              ? new Date(order.orderDate).toLocaleDateString(
                                  "en-IN",
                                )
                              : ""}
                          </p>
                        </div>

                        <span
                          className={`rounded-full px-3 py-1 text-xs font-semibold ${getStatusStyle(
                            order.orderStatus,
                          )}`}
                        >
                          {order.orderStatus}
                        </span>
                      </div>

                      {/* Furniture Items */}
                      {order.items?.map((item, index) => (
                        <div
                          key={item.$id || `${item.furnitureId}-${index}`}
                          className="flex flex-col gap-4 border-b border-slate-100 py-4 last:border-0 sm:flex-row sm:items-center"
                        >
                          <img
                            src={
                              item.furnitureImage
                                ? getProductImageUrl(item.furnitureImage)
                                : "/furnirent-logo.png"
                            }
                            alt={item.furnitureName}
                            onError={(event) => {
                              event.currentTarget.onerror = null;
                              event.currentTarget.src = "/furnirent-logo.png";
                            }}
                            className="h-36 w-full rounded-xl bg-slate-50 object-cover sm:w-40"
                          />

                          <div className="min-w-0 flex-1">
                            <p className="text-xs text-[#B08D3B]">Furniture</p>

                            <h3 className="mt-1 text-lg font-bold">
                              {item.furnitureName}
                            </h3>

                            <p className="mt-2 text-sm text-slate-500">
                              Quantity: {item.quantity}
                            </p>

                            <p className="mt-1 text-sm text-slate-500">
                              ₹{item.pricePerDay.toLocaleString("en-IN")} / day
                            </p>

                            <p className="mt-1 text-xs text-slate-400">
                              Rental:{" "}
                              {new Date(
                                item.rentalStartDate,
                              ).toLocaleDateString("en-IN")}
                              {" - "}
                              {new Date(item.rentalEndDate).toLocaleDateString(
                                "en-IN",
                              )}
                            </p>
                          </div>
                        </div>
                      ))}

                      {/* Order Footer */}
                      <div className="mt-4 flex flex-wrap items-center justify-between gap-3">
                        <div>
                          <p className="text-xs text-slate-500">Order Total</p>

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
                            to="/furniture"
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
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default MyOrders;
