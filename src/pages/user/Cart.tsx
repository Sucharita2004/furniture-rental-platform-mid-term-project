
import { useState } from "react";
import { Link, NavLink } from "react-router-dom";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiTrash2,
  FiMinus,
  FiPlus,
  FiArrowRight,
} from "react-icons/fi";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const initialItems = [
  {
    id: 1,
    name: "Modern Lounge Chair",
    category: "Living Room",
    image:
      "https://images.unsplash.com/photo-1503602642458-232111445657?auto=format&fit=crop&w=500&q=80",
    price: 1200,
    duration: "1 month",
    quantity: 1,
  },
  {
    id: 2,
    name: "Minimal Wooden Table",
    category: "Dining Room",
    image:
      "https://images.unsplash.com/photo-1499933374294-4584851497cc?auto=format&fit=crop&w=500&q=80",
    price: 1800,
    duration: "1 month",
    quantity: 1,
  },
];

const Cart = () => {
  const [items, setItems] = useState(initialItems);

  const updateQuantity = (id: number, change: number) => {
    setItems((currentItems) =>
      currentItems.map((item) =>
        item.id === id
          ? { ...item, quantity: Math.max(1, item.quantity + change) }
          : item,
      ),
    );
  };

  const removeItem = (id: number) => {
    setItems((currentItems) =>
      currentItems.filter((item) => item.id !== id),
    );
  };

  const subtotal = items.reduce(
    (total, item) => total + item.price * item.quantity,
    0,
  );

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">My Cart</h1>
          <p className="mt-2 text-sm text-slate-500">
            Review your selected furniture before checkout.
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

          <section className="space-y-5">
            {items.length === 0 ? (
              <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                <FiShoppingCart className="mx-auto mb-4 text-[#B08D3B]" size={42} />
                <h2 className="text-xl font-bold">Your cart is empty</h2>
                <p className="mt-2 text-sm text-slate-500">
                  Add some furniture to get started.
                </p>
                <Link
                  to="/wishlist"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#17243D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263957]"
                >
                  Explore Wishlist <FiArrowRight />
                </Link>
              </div>
            ) : (
              <>
                <div className="space-y-4">
                  {items.map((item) => (
                    <article
                      key={item.id}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
                    >
                      <img
                        src={item.image}
                        alt={item.name}
                        className="h-44 w-full rounded-xl object-cover sm:h-32 sm:w-36"
                      />

                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#B08D3B]">{item.category}</p>
                        <h2 className="mt-1 text-lg font-bold">{item.name}</h2>
                        <p className="mt-2 text-sm text-slate-500">
                          Rental duration: {item.duration}
                        </p>
                        <p className="mt-2 font-semibold">
                          ₹{item.price.toLocaleString("en-IN")} / month
                        </p>
                      </div>

                      <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end">
                        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, -1)}
                            className="rounded-md p-2 hover:bg-slate-100"
                          >
                            <FiMinus size={14} />
                          </button>
                          <span className="min-w-4 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>
                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            onClick={() => updateQuantity(item.id, 1)}
                            className="rounded-md p-2 hover:bg-slate-100"
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>

                        <p className="font-bold">
                          ₹{(item.price * item.quantity).toLocaleString("en-IN")}
                        </p>

                        <button
                          type="button"
                          onClick={() => removeItem(item.id)}
                          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                        >
                          <FiTrash2 size={15} /> Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <h2 className="text-xl font-bold">Order Summary</h2>
                  <div className="mt-5 flex justify-between gap-4 text-sm text-slate-500">
                    <span>Subtotal</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <div className="mt-3 flex justify-between gap-4 text-sm text-slate-500">
                    <span>Delivery</span>
                    <span>Calculated at checkout</span>
                  </div>
                  <div className="my-5 border-t border-slate-100" />
                  <div className="flex justify-between gap-4 text-lg font-bold">
                    <span>Estimated Total</span>
                    <span>₹{subtotal.toLocaleString("en-IN")}</span>
                  </div>
                  <Link
                    to="/checkout"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#263957]"
                  >
                    Proceed to Checkout <FiArrowRight />
                  </Link>
                  <Link
                    to="/wishlist"
                    className="mt-4 block text-center text-sm font-semibold text-[#17243D] hover:text-[#B08D3B]"
                  >
                    Continue Browsing
                  </Link>
                </div>
              </>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Cart;
