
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
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import {
  removeFromCart,
  updateCartQuantity,
} from "../../store/slice/cart.slice";

import { getProductImageUrl } from "../../services/helper/api-functions/user/product.function";

import type { CartItem } from "../../types/interface/User/Cart.interface";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const EMPTY_CART: CartItem[] = [];

const Cart = () => {
  const dispatch = useAppDispatch();

  const user = useAppSelector((state) => state.auth.user);
  const userId = user?.$id;

  const items = useAppSelector(
    (state) => state.cart.cartByUser[userId ?? ""] ?? EMPTY_CART,
  );

  const updateQuantity = (
    furnitureId: string,
    quantity: number,
    stock: number,
  ) => {
    if (!userId) return;

    if (quantity > stock) {
      toast.error("Maximum available stock reached.");
      return;
    }

    dispatch(
      updateCartQuantity({
        userId,
        furnitureId,
        quantity,
      }),
    );
  };

  const removeItem = (furnitureId: string) => {
    if (!userId) return;

    dispatch(
      removeFromCart({
        userId,
        furnitureId,
      }),
    );

    toast.success("Furniture removed from cart!");
  };

  const subtotal = items.reduce(
    (total, item) => total + item.pricePerDay * item.quantity,
    0,
  );

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">

        {/* Header */}
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>

          <h1 className="text-3xl font-bold sm:text-4xl">
            My Cart
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Review your selected furniture before checkout.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr]">

          {/* Sidebar */}
          <aside className="h-fit rounded-2xl border border-slate-100 bg-white p-4 shadow-sm">
            <div className="mb-5 flex items-center gap-3 border-b border-slate-100 pb-5">
              <div className="flex h-12 w-12 items-center justify-center rounded-full bg-[#F5E9C9]">
                <FiUser size={23} />
              </div>

              <div>
                <h2 className="font-semibold">
                  {user?.name || "Your Account"}
                </h2>

                <p className="text-xs text-slate-500">
                  Welcome to FurniRent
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

          {/* Cart Content */}
          <section className="space-y-5">

            {items.length === 0 ? (
              <div className="rounded-2xl bg-white px-6 py-16 text-center shadow-sm">
                <FiShoppingCart
                  className="mx-auto mb-4 text-[#B08D3B]"
                  size={42}
                />

                <h2 className="text-xl font-bold">
                  Your cart is empty
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Add some furniture to get started.
                </p>

                <Link
                  to="/furniture"
                  className="mt-6 inline-flex items-center gap-2 rounded-lg bg-[#17243D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263957]"
                >
                  Explore Furniture <FiArrowRight />
                </Link>
              </div>
            ) : (
              <>
                {/* Cart Items */}
                <div className="space-y-4">
                  {items.map((item) => (
                    <article
                      key={item.furnitureId}
                      className="flex flex-col gap-4 rounded-2xl border border-slate-100 bg-white p-4 shadow-sm sm:flex-row sm:items-center sm:p-5"
                    >
                      {/* Furniture Image */}
                      <img
                        src={getProductImageUrl(item.image)}
                        alt={item.name}
                        className="h-44 w-full rounded-xl object-cover sm:h-32 sm:w-36"
                      />

                      {/* Furniture Details */}
                      <div className="min-w-0 flex-1">
                        <p className="text-xs text-[#B08D3B]">
                          Furniture
                        </p>

                        <h2 className="mt-1 text-lg font-bold">
                          {item.name}
                        </h2>

                        <p className="mt-2 text-sm text-slate-500 line-clamp-2">
                          {item.description}
                        </p>

                        <p className="mt-2 font-semibold">
                          ₹{item.pricePerDay.toLocaleString("en-IN")} / day
                        </p>

                        <p className="mt-1 text-xs text-slate-400">
                          Available Stock: {item.stock}
                        </p>
                      </div>

                      {/* Quantity & Actions */}
                      <div className="flex flex-wrap items-center justify-between gap-4 sm:flex-col sm:items-end">

                        {/* Quantity */}
                        <div className="flex items-center gap-3 rounded-lg border border-slate-200 p-1">
                          <button
                            type="button"
                            aria-label={`Decrease ${item.name} quantity`}
                            disabled={item.quantity <= 1}
                            onClick={() =>
                              updateQuantity(
                                item.furnitureId,
                                item.quantity - 1,
                                item.stock,
                              )
                            }
                            className="rounded-md p-2 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <FiMinus size={14} />
                          </button>

                          <span className="min-w-4 text-center text-sm font-semibold">
                            {item.quantity}
                          </span>

                          <button
                            type="button"
                            aria-label={`Increase ${item.name} quantity`}
                            disabled={item.quantity >= item.stock}
                            onClick={() =>
                              updateQuantity(
                                item.furnitureId,
                                item.quantity + 1,
                                item.stock,
                              )
                            }
                            className="rounded-md p-2 hover:bg-slate-100 disabled:opacity-40"
                          >
                            <FiPlus size={14} />
                          </button>
                        </div>

                        {/* Total Price */}
                        <p className="font-bold">
                          ₹
                          {(
                            item.pricePerDay * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>

                        {/* Remove */}
                        <button
                          type="button"
                          onClick={() => removeItem(item.furnitureId)}
                          className="flex items-center gap-2 text-sm text-red-600 hover:text-red-700"
                        >
                          <FiTrash2 size={15} />
                          Remove
                        </button>
                      </div>
                    </article>
                  ))}
                </div>

                {/* Order Summary */}
                <div className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                  <h2 className="text-xl font-bold">
                    Order Summary
                  </h2>

                  <div className="mt-5 flex justify-between gap-4 text-sm text-slate-500">
                    <span>Total Items</span>
                    <span>
                      {items.reduce(
                        (total, item) => total + item.quantity,
                        0,
                      )}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-4 text-sm text-slate-500">
                    <span>Subtotal</span>
                    <span>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-3 flex justify-between gap-4 text-sm text-slate-500">
                    <span>Delivery</span>
                    <span>Calculated at checkout</span>
                  </div>

                  <div className="my-5 border-t border-slate-100" />

                  <div className="flex justify-between gap-4 text-lg font-bold">
                    <span>Estimated Total</span>
                    <span>
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <Link
                    to="/checkout"
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#263957]"
                  >
                    Proceed to Checkout <FiArrowRight />
                  </Link>

                  <Link
                    to="/furniture"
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
