
import { useEffect, useMemo, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { FiUser, FiArrowRight, FiShoppingCart } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";

import { clearCart } from "../../store/slice/cart.slice";
import { createOrderThunk } from "../../store/slice/user/order.slice";

import {
  setCheckoutFormData,
  setRentalDate,
  setOrderSuccess,
} from "../../store/slice/user/checkout.slice";

import CheckoutHeader from "../../components/User/Checkout/CheckoutHeader";
import BookingSuccess from "../../components/User/Checkout/BookingSuccess";
import DeliveryInformation from "../../components/User/Checkout/DeliveryInformation";
import RentalSchedule from "../../components/User/Checkout/RentalSchedule";
import BookingSummary from "../../components/User/Checkout/BookingSummary";
import UserAccountSidebar from "../../components/User/account/UserAccountSidebar";

const DELIVERY_CHARGE = 200;

const formatLocalDate = (date: Date) => {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");

  return `${year}-${month}-${day}`;
};

const getToday = () => formatLocalDate(new Date());

const getTomorrow = () => {
  const date = new Date();
  date.setDate(date.getDate() + 1);

  return formatLocalDate(date);
};

const calculateDays = (startDate: string, endDate: string) => {
  if (!startDate || !endDate) return 0;

  const start = new Date(startDate);
  const end = new Date(endDate);

  if (
    Number.isNaN(start.getTime()) ||
    Number.isNaN(end.getTime()) ||
    end < start
  ) {
    return 0;
  }

  return (
    Math.floor((end.getTime() - start.getTime()) / (1000 * 60 * 60 * 24)) + 1
  );
};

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

  const formData = useAppSelector((state) => state.checkout.formData);
  const rentalDates = useAppSelector((state) => state.checkout.rentalDates);
  const orderPlaced = useAppSelector((state) => state.checkout.orderPlaced);

  useEffect(() => {
    if (!user) return;

    dispatch(
      setCheckoutFormData({
        fullName: formData.fullName || user.name || "",
        email: formData.email || user.email || "",
      }),
    );
  }, [user?.$id, dispatch]);

  useEffect(() => {
    cartItems.forEach((item) => {
      if (!rentalDates[item.furnitureId]) {
        dispatch(
          setRentalDate({
            furnitureId: item.furnitureId,
            field: "startDate",
            value: getToday(),
          }),
        );

        dispatch(
          setRentalDate({
            furnitureId: item.furnitureId,
            field: "endDate",
            value: getTomorrow(),
          }),
        );
      }
    });
  }, [cartItems, rentalDates, dispatch]);

  const rentalItems = useMemo(() => {
    return cartItems.map((item) => {
      const dates = rentalDates[item.furnitureId] ?? {
        startDate: getToday(),
        endDate: getTomorrow(),
      };

      const totalDays = calculateDays(
        dates.startDate,
        dates.endDate,
      );

      const subtotal = item.pricePerDay * item.quantity * totalDays;

      return {
        ...item,
        rentalStartDate: dates.startDate,
        rentalEndDate: dates.endDate,
        totalDays,
        subtotal,
      };
    });
  }, [cartItems, rentalDates]);

  const subtotal = rentalItems.reduce(
    (total, item) => total + item.subtotal,
    0,
  );

  const totalAmount = subtotal + DELIVERY_CHARGE;

  const hasInvalidDates = rentalItems.some(
    (item) =>
      !item.rentalStartDate ||
      !item.rentalEndDate ||
      item.totalDays <= 0,
  );

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!isAuthenticate || !userId) {
      toast.error("Please login before booking.");
      return;
    }

    if (cartItems.length === 0) {
      toast.error("Your cart is empty.");
      navigate("/cart");
      return;
    }

    if (!formData.address.trim()) {
      toast.error("Please enter your delivery address.");
      return;
    }

    if (hasInvalidDates) {
      toast.error("Please select valid rental dates for every furniture.");
      return;
    }

    if (!Number.isFinite(totalAmount) || totalAmount <= 0) {
      toast.error("Invalid booking amount.");
      return;
    }

    try {
      const bookingPayload = {
        userId,
        userName: user?.name || formData.fullName,
        deliveryAddress: formData.address,
        totalAmount,
        paymentMethod: "Not Required",

        items: rentalItems.map((item) => ({
          furnitureId: item.furnitureId,
          furnitureName: item.name,
          furnitureImage: item.image || "",
          quantity: item.quantity,
          pricePerDay: item.pricePerDay,
          rentalStartDate: item.rentalStartDate,
          rentalEndDate: item.rentalEndDate,
        })),
      };

      const result = await dispatch(
        createOrderThunk(bookingPayload),
      ).unwrap();

      dispatch(setOrderSuccess(result.$id));

      dispatch(clearCart(userId));

      toast.success("Your furniture booking was successful!");
    } catch (error) {
      toast.error(
        typeof error === "string"
          ? error
          : "Unable to complete your booking. Please try again.",
      );
    }
  };

  if (!isAuthenticate || !user) {
    return (
      <main className="flex min-h-screen items-center justify-center bg-[#F8F5EF] px-4">
        <div className="w-full max-w-md rounded-[28px] border border-[#EAE3D7] bg-white p-10 text-center shadow-[0_20px_60px_rgba(23,36,61,0.08)]">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#F4EBD8] text-[#A77F35]">
            <FiUser size={28} />
          </div>

          <h2 className="mt-6 text-2xl font-bold text-[#17243D]">
            Welcome Back
          </h2>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            Please sign in to continue your furniture booking.
          </p>

          <Link
            to="/"
            className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#17243D] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#293C5B]"
          >
            Back to Home
            <FiArrowRight />
          </Link>
        </div>
      </main>
    );
  }

  return (
    <main className="min-h-screen bg-[#F8F5EF] px-4 py-15 text-[#17243D] sm:px-6 lg:px-10 lg:py-25">
      <div className="mx-auto max-w-[1440px]">
        <CheckoutHeader />

        <div className="grid grid-cols-1 items-start gap-7 lg:grid-cols-[260px_minmax(0,1fr)]">
          <UserAccountSidebar />

          <section className="min-w-0">
            {orderPlaced ? (
              <BookingSuccess />
            ) : cartItems.length === 0 ? (
              <div className="rounded-[28px] border border-[#EAE3D7] bg-white px-6 py-16 text-center shadow-sm">
                <div className="mx-auto flex h-20 w-20 items-center justify-center rounded-3xl bg-[#F1EBDD] text-[#A17C37]">
                  <FiShoppingCart size={32} />
                </div>

                <h2 className="mt-6 text-2xl font-bold text-[#17243D]">
                  Nothing to Book Yet
                </h2>

                <p className="mx-auto mt-3 max-w-sm text-sm leading-6 text-slate-500">
                  Your cart is waiting for something beautiful. Explore our
                  furniture collection to get started.
                </p>

                <Link
                  to="/furniture"
                  className="mt-7 inline-flex items-center gap-2 rounded-xl bg-[#17243D] px-7 py-3.5 text-sm font-semibold text-white transition hover:bg-[#293C5B]"
                >
                  Explore Furniture
                  <FiArrowRight />
                </Link>
              </div>
            ) : (
              <form
                onSubmit={handleSubmit}
                className="grid grid-cols-1 items-start gap-6 xl:grid-cols-[minmax(0,1fr)_350px]"
              >
                <div className="space-y-6">
                  <DeliveryInformation />

                  <RentalSchedule />

                  <div className="flex items-start gap-3 rounded-2xl border border-[#E8E0D0] bg-[#F1EBDD]/60 p-4">
                    <div className="mt-0.5 shrink-0 text-[#A17C37]">
                      <FiUser />
                    </div>

                    <div>
                      <p className="text-sm font-bold text-[#17243D]">
                        Simple Booking Process
                      </p>

                      <p className="mt-1 text-xs leading-5 text-slate-600">
                        This booking currently does not require online payment.
                        Your booking details will be saved after successful
                        confirmation.
                      </p>
                    </div>
                  </div>
                </div>

                <BookingSummary />
              </form>
            )}
          </section>
        </div>
      </div>
    </main>
  );
};

export default Checkout;
