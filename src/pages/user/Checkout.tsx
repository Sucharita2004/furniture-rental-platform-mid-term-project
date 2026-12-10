
import { useState, type FormEvent } from "react";
import { Link, NavLink, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import {
  FiUser,
  FiShoppingBag,
  FiShoppingCart,
  FiCreditCard,
  FiHeart,
  FiCheckCircle,
  FiArrowLeft,
  FiPackage,
  FiMapPin,
} from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import {
  clearCart,
} from "../../store/slice/cart.slice";

const menuItems = [
  { label: "My Profile", path: "/profile", icon: FiUser },
  { label: "My Orders", path: "/orders", icon: FiShoppingBag },
  { label: "My Cart", path: "/cart", icon: FiShoppingCart },
  { label: "Checkout", path: "/checkout", icon: FiCreditCard },
  { label: "Wishlist", path: "/wishlist", icon: FiHeart },
];

const DELIVERY_CHARGE = 200;

const Checkout = () => {
  const dispatch = useAppDispatch();
  const navigate = useNavigate();

  const user = useAppSelector((state) => state.auth.user);
  const isAuthenticate = useAppSelector(
    (state) => state.auth.isAuthenticate,
  );

  const userId = user?.$id ?? "";

  const cartItems = useAppSelector(
    (state) => state.cart.cartByUser[userId] ?? [],
  );

  const [paymentMethod, setPaymentMethod] = useState("cod");
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [orderPlaced, setOrderPlaced] = useState(false);
  const [orderId, setOrderId] = useState("");

  const [formData, setFormData] = useState({
    fullName: user?.name ?? "",
    email: user?.email ?? "",
    phone: "",
    city: "",
    address: "",
    notes: "",
  });

  const subtotal = cartItems.reduce(
    (total, item) => total + item.pricePerDay * item.quantity,
    0,
  );

  const totalAmount = subtotal + DELIVERY_CHARGE;

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>,
  ) => {
    const { name, value } = event.target;

    setFormData((previous) => ({
      ...previous,
      [name]: value,
    }));
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAuthenticate || !userId) {
      toast.error("Please login before placing an order.");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (paymentMethod === "online") {
      toast.error("Online payment is not integrated yet. Please select Cash on Delivery.");
      return;
    }

    setIsSubmitting(true);

    try {
      
const generatedOrderId = `FR-${crypto.randomUUID()}`;

      const orderData = {
        orderId: generatedOrderId,
        userId,
        userName: formData.fullName,
        email: formData.email,
        phone: formData.phone,
        city: formData.city,
        address: formData.address,
        notes: formData.notes,
        items: cartItems.map((item) => ({
          furnitureId: item.furnitureId,
          name: item.name,
          categoryId: item.categoryId,
          image: item.image,
          pricePerDay: item.pricePerDay,
          quantity: item.quantity,
          stock: item.stock,
        })),
        subtotal,
        deliveryCharge: DELIVERY_CHARGE,
        totalAmount,
        paymentMethod,
        paymentStatus: "Pending",
        status: "Pending",
        createdAt: new Date().toISOString(),
      };

  
      console.log("Order Data:", orderData);

      setOrderId(generatedOrderId);
      dispatch(clearCart( userId ));
      setOrderPlaced(true);

      toast.success("Order submitted successfully!");
    } catch (error) {
      console.error("Checkout Error:", error);
      toast.error("Unable to place your order. Please try again.");
    } finally {
      setIsSubmitting(false);
    }
  };

  if (!isAuthenticate || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#FFF9FA] px-4">
        <div className="rounded-2xl bg-white p-10 text-center shadow-sm">
          <FiUser className="mx-auto text-4xl text-[#B08D3B]" />
          <h2 className="mt-4 text-xl font-bold">Please Login</h2>
          <p className="mt-2 text-sm text-slate-500">
            Login to continue with checkout.
          </p>
          <Link
            to="/"
            className="mt-6 inline-block rounded-xl bg-[#17243D] px-6 py-3 text-sm font-semibold text-white"
          >
            Back to Home
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#FFF9FA] px-4 py-10 text-[#17243D] sm:px-6 lg:px-10">
      <div className="mx-auto max-w-7xl">
        <div className="mb-8">
          <p className="mb-2 text-sm font-semibold uppercase tracking-widest text-[#B08D3B]">
            My Account
          </p>
          <h1 className="text-3xl font-bold sm:text-4xl">Checkout</h1>
          <p className="mt-2 text-sm text-slate-500">
            Complete your furniture rental order.
          </p>
        </div>

        <div className="grid grid-cols-1 items-start gap-6 lg:grid-cols-[260px_1fr]">
          {/* Sidebar */}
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

          <section>
            {orderPlaced ? (
              <div className="rounded-2xl border border-emerald-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiCheckCircle
                  size={58}
                  className="mx-auto mb-4 text-emerald-600"
                />

                <h2 className="text-2xl font-bold">
                  Order Submitted Successfully!
                </h2>

                <p className="mt-3 text-sm text-slate-500">
                  Your order reference is:
                </p>

                <p className="mt-2 font-bold text-[#B08D3B]">
                  {orderId}
                </p>

                <p className="mx-auto mt-3 max-w-md text-sm leading-6 text-slate-500">
                  This is currently a frontend confirmation. Your order
                  has not yet been saved to the Appwrite Orders table.
                </p>

                <div className="mt-7 flex flex-wrap justify-center gap-3">
                  <Link
                    to="/orders"
                    className="rounded-lg bg-[#17243D] px-5 py-3 text-sm font-semibold text-white hover:bg-[#263957]"
                  >
                    View My Orders
                  </Link>

                  <Link
                    to="/"
                    className="rounded-lg border border-slate-200 px-5 py-3 text-sm font-semibold hover:bg-[#FFF9FA]"
                  >
                    Continue Shopping
                  </Link>
                </div>
              </div>
            ) : cartItems.length === 0 ? (
              <div className="rounded-2xl border border-slate-100 bg-white px-6 py-16 text-center shadow-sm">
                <FiShoppingCart className="mx-auto text-5xl text-slate-300" />

                <h2 className="mt-5 text-xl font-bold">
                  Your Cart is Empty
                </h2>

                <p className="mt-2 text-sm text-slate-500">
                  Add furniture to your cart before checkout.
                </p>

                <Link
                  to="/"
                  className="mt-6 inline-flex items-center gap-2 rounded-xl bg-[#17243D] px-6 py-3 text-sm font-semibold text-white"
                >
                  Explore Furniture
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[1fr_340px]"
              >
                <div className="space-y-6">
                  {/* Delivery Information */}
                  <section className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7">
                    <div className="mb-6 flex items-center gap-3">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#F5E9C9] text-[#B08D3B]">
                        <FiMapPin size={21} />
                      </div>
                      <div>
                        <h2 className="text-xl font-bold">
                          Delivery Information
                        </h2>
                        <p className="text-sm text-slate-500">
                          Where should we deliver your furniture?
                        </p>
                      </div>
                    </div>

                    <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
                      {[
                        {
                          name: "fullName",
                          label: "Full Name",
                          type: "text",
                          placeholder: "Enter your full name",
                        },
                        {
                          name: "email",
                          label: "Email Address",
                          type: "email",
                          placeholder: "Enter your email",
                        },
                        {
                          name: "phone",
                          label: "Phone Number",
                          type: "tel",
                          placeholder: "Enter phone number",
                        },
                        {
                          name: "city",
                          label: "City",
                          type: "text",
                          placeholder: "Enter your city",
                        },
                      ].map((field) => (
                        <div key={field.name}>
                          <label
                            htmlFor={field.name}
                            className="mb-2 block text-sm font-medium"
                          >
                            {field.label} *
                          </label>

                          <input
                            id={field.name}
                            name={field.name}
                            type={field.type}
                            required
                            value={
                              formData[field.name as keyof typeof formData]
                            }
                            onChange={handleChange}
                            placeholder={field.placeholder}
                            className="w-full rounded-lg border border-slate-200 px-4 py-3 text-sm text-[#17243D] outline-none focus:border-[#B08D3B]"
                          />
                        </div>
                      ))}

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
                          rows={3}
                          value={formData.address}
                          onChange={handleChange}
                          placeholder="House number, street, area, landmark..."
                          className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm text-[#17243D] outline-none focus:border-[#B08D3B]"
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
                          value={formData.notes}
                          onChange={handleChange}
                          placeholder="Any special delivery instructions?"
                          className="w-full resize-y rounded-lg border border-slate-200 px-4 py-3 text-sm text-[#17243D] outline-none focus:border-[#B08D3B]"
                        />
                      </div>
                    </div>
                  </section>

                  {/* Payment Method */}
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
                            Online payment integration is not available yet.
                          </span>
                        </span>
                      </label>
                    </div>
                  </section>
                </div>

                {/* Order Summary */}
                <aside className="rounded-2xl border border-slate-100 bg-white p-5 shadow-sm sm:p-7 xl:sticky xl:top-24">
                  <h2 className="text-xl font-bold">Order Summary</h2>

                  <div className="mt-5 space-y-4">
                    {cartItems.map((item) => (
                      <div
                        key={item.furnitureId}
                        className="flex items-center gap-3"
                      >
                        <img
                          src={item.image}
                          alt={item.name}
                          className="h-14 w-14 rounded-lg bg-slate-50 object-cover"
                        />

                        <div className="min-w-0 flex-1">
                          <p className="truncate text-sm font-semibold">
                            {item.name}
                          </p>
                          <p className="text-xs text-slate-500">
                            Qty: {item.quantity}
                          </p>
                        </div>

                        <p className="text-sm font-semibold">
                          ₹
                          {(
                            item.pricePerDay * item.quantity
                          ).toLocaleString("en-IN")}
                        </p>
                      </div>
                    ))}
                  </div>

                  <div className="my-5 border-t border-slate-100" />

                  <div className="flex justify-between text-sm">
                    <span className="text-slate-500">Subtotal</span>
                    <span className="font-semibold">
                      ₹{subtotal.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="mt-4 flex justify-between text-sm">
                    <span className="text-slate-500">Delivery</span>
                    <span className="font-semibold">
                      ₹{DELIVERY_CHARGE.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <div className="my-5 border-t border-slate-100" />

                  <div className="flex items-center justify-between text-lg font-bold">
                    <span>Total</span>
                    <span>
                      ₹{totalAmount.toLocaleString("en-IN")}
                    </span>
                  </div>

                  <button
                    type="submit"
                    disabled={isSubmitting}
                    className="mt-6 flex w-full items-center justify-center gap-2 rounded-xl bg-[#17243D] px-5 py-3.5 font-semibold text-white transition hover:bg-[#263957] disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    <FiPackage />
                    {isSubmitting ? "Processing..." : "Place Order"}
                  </button>

                  <Link
                    to="/cart"
                    className="mt-4 flex items-center justify-center gap-2 text-sm font-medium text-slate-500 hover:text-[#17243D]"
                  >
                    <FiArrowLeft />
                    Return to Cart
                  </Link>

                  <p className="mt-5 text-center text-xs leading-5 text-slate-400">
                    Online payment is not enabled. Cash on Delivery is
                    currently available.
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
