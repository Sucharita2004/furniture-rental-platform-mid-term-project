
import { useState, type FormEvent } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiCheckCircle,
  FiArrowLeft,
} from "react-icons/fi";

const menuItems = [
  { label: "My Profile", path: "/my-profile", icon: FiUser },
  { label: "My Orders", path: "/my-orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const Checkout = () => {
  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [orderPlaced, setOrderPlaced] = useState(false);

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setOrderPlaced(true);
  };

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Checkout</h1>
          <p className="mt-2 text-sm text-slate-500">
            Enter your details to review your rental order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr]">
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

          <section>
            {orderPlaced ? (
              <div className="rounded-2xl border border-emerald-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiCheckCircle
                  size={54}
                  className="mx-auto mb-4 text-emerald-600"
                />
                <h2 className="text-2xl font-bold">Demo Order Submitted!</h2>
                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  This is a frontend demonstration only. No real order or
                  payment has been created.
                </p>
                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/my-orders"
                    className="rounded-lg bg-[#17243D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263957]"
                  >
                    View My Orders
                  </Link>
                  <Link
                    to="/cart"
                    className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-[#FFF9FA]"
                  >
                    Back to Cart
                  </Link>
                </div>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_320px]"
              >
                <div className="space-y-6">
                  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                    <h2 className="text-xl font-bold">Delivery Information</h2>
                    <p className="mt-1 text-sm text-slate-500">
                      Where should we deliver your furniture?
                    </p>

                    <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2">
                      <div>
                        <label
                          htmlFor="fullName"
                          className="mb-2 block text-sm font-medium"
                        >
                          Full Name *
                        </label>
                        <input
                          id="fullName"
                          name="fullName"
                          required
                          autoComplete="name"
                          placeholder="Enter your full name"
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="email"
                          className="mb-2 block text-sm font-medium"
                        >
                          Email Address *
                        </label>
                        <input
                          id="email"
                          name="email"
                          type="email"
                          required
                          autoComplete="email"
                          placeholder="you@example.com"
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="phone"
                          className="mb-2 block text-sm font-medium"
                        >
                          Phone Number *
                        </label>
                        <input
                          id="phone"
                          name="phone"
                          type="tel"
                          required
                          autoComplete="tel"
                          placeholder="Enter phone number"
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>

                      <div>
                        <label
                          htmlFor="city"
                          className="mb-2 block text-sm font-medium"
                        >
                          City *
                        </label>
                        <input
                          id="city"
                          name="city"
                          required
                          autoComplete="address-level2"
                          placeholder="Enter your city"
                          className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="address"
                          className="mb-2 block text-sm font-medium"
                        >
                          Complete Address *
                        </label>
                        <textarea
                          id="address"
                          name="address"
                          required
                          autoComplete="street-address"
                          rows={3}
                          placeholder="House number, street, area, landmark..."
                          className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>

                      <div className="sm:col-span-2">
                        <label
                          htmlFor="notes"
                          className="mb-2 block text-sm font-medium"
                        >
                          Delivery Notes (Optional)
                        </label>
                        <textarea
                          id="notes"
                          name="notes"
                          rows={2}
                          placeholder="Any special delivery instructions?"
                          className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm outline-none focus:border-[#B08D3B]"
                        />
                      </div>
                    </div>
                  </section>

                  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                    <h2 className="text-xl font-bold">Payment Method</h2>
                    <div className="mt-5 space-y-3">
                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#B08D3B]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="cod"
                          checked={paymentMethod === "cod"}
                          onChange={(event) =>
                            setPaymentMethod(event.target.value)
                          }
                          className="accent-[#17243D]"
                        />
                        <span>
                          <span className="block text-sm font-semibold">
                            Cash on Delivery
                          </span>
                          <span className="mt-1 block text-xs text-slate-500">
                            Pay when your rental is delivered.
                          </span>
                        </span>
                      </label>

                      <label className="flex cursor-pointer items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-[#B08D3B]">
                        <input
                          type="radio"
                          name="paymentMethod"
                          value="online"
                          checked={paymentMethod === "online"}
                          onChange={(event) =>
                            setPaymentMethod(event.target.value)
                          }
                          className="accent-[#17243D]"
                        />
                        <span>
                          <span className="block text-sm font-semibold">
                            Online Payment
                          </span>
                          <span className="mt-1 block text-xs text-slate-500">
                            Payment gateway integration can be added later.
                          </span>
                        </span>
                      </label>
                    </div>
                  </section>
                </div>

                <aside className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7 xl:sticky xl:top-24">
                  <h2 className="text-xl font-bold">Order Summary</h2>

                  <div className="mt-5 flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">
                      Furniture rental (demo)
                    </span>
                    <span className="font-semibold">₹3,000</span>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-3 text-sm">
                    <span className="text-slate-500">Delivery</span>
                    <span className="font-semibold">₹200</span>
                  </div>

                  <div className="my-5 border-t border-slate-100" />

                  <div className="flex items-center justify-between gap-3 text-lg font-bold">
                    <span>Total</span>
                    <span>₹3,200</span>
                  </div>

                  <button
                    type="submit"
                    className="mt-6 w-full rounded-xl bg-[#17243D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#263957]"
                  >
                    Place Demo Order
                  </button>

                  <Link
                    to="/cart"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-[#17243D]"
                  >
                    <FiArrowLeft /> Return to Cart
                  </Link>

                  <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                    Demo checkout only. Payment will not be processed.
                  </p>
                </aside>
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
