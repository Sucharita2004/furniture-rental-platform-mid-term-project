import { useForm } from "react-hook-form";
import { toast } from "sonner";

import { useAppDispatch, useAppSelector } from "../../hooks/useRedux";
import { createContactMessageThunk } from "../../store/slice/user/contact.slice";

import type { ContactFormData } from "../../types/interface/User/Contact.interface";

const ContactForm = () => {
  const dispatch = useAppDispatch();
  const { isSubmitting } = useAppSelector((state) => state.contact);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const onSubmit = async (data: ContactFormData) => {
    try {
      await dispatch(createContactMessageThunk(data)).unwrap();

      toast.success("Your message has been sent successfully.");
      reset();
    } catch (error) {
      toast.error(
        typeof error === "string" ? error : "Unable to send your message."
      );
    }
  };

  const inputClass =
    "w-full rounded-xl border border-[#E5E1D8] bg-white px-4 py-3.5 text-sm text-[#17243D] outline-none transition focus:border-[#B18C43] focus:ring-2 focus:ring-[#DDBE70]/20";

  return (
    <section className="bg-[#F7F6F2] px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto grid max-w-6xl overflow-hidden rounded-3xl bg-white shadow-[0_20px_70px_rgba(23,36,61,0.08)] lg:grid-cols-[0.8fr_1.2fr]">
        <div className="flex flex-col justify-between bg-[#17243D] p-8 text-white sm:p-12">
          <div>
            <p className="mb-5 text-xs font-semibold uppercase tracking-[0.3em] text-[#DDBE70]">
              Get in touch
            </p>

            <h2 className="max-w-sm text-3xl font-semibold leading-tight sm:text-4xl">
              Let's talk about your next space.
            </h2>

            <p className="mt-5 max-w-sm text-sm leading-7 text-white/65">
              Have a question about renting furniture? Send us a message and
              our team will get back to you.
            </p>
          </div>

          <div className="mt-16 border-t border-white/15 pt-6">
            <p className="text-xs uppercase tracking-[0.2em] text-[#DDBE70]">
              FurniRent Support
            </p>
            <p className="mt-2 text-sm text-white/70">
              We are here to help you create a space that feels like home.
            </p>
          </div>
        </div>

        <div className="p-6 sm:p-10 lg:p-12">
          <div className="mb-8">
            <p className="text-xs font-semibold uppercase tracking-[0.25em] text-[#B18C43]">
              Contact form
            </p>
            <h3 className="mt-2 text-2xl font-semibold text-[#17243D]">
              Send us a message
            </h3>
            <p className="mt-2 text-sm text-gray-500">
              Fill in the details below and we will contact you shortly.
            </p>
          </div>

          <form onSubmit={handleSubmit(onSubmit)} noValidate className="space-y-5">
            <div>
              <label className="mb-2 block text-sm font-medium text-[#17243D]">
                Full name
              </label>
              <input
                {...register("name", {
                  required: "Name is required.",
                  minLength: {
                    value: 2,
                    message: "Name must contain at least 2 characters.",
                  },
                  maxLength: {
                    value: 100,
                    message: "Name cannot exceed 100 characters.",
                  },
                })}
                placeholder="Enter your full name"
                className={inputClass}
              />
              {errors.name && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.name.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#17243D]">
                Email address
              </label>
              <input
                type="email"
                {...register("email", {
                  required: "Email is required.",
                  pattern: {
                    value: /^[^\s@]+@[^\s@]+\.[^\s@]+$/,
                    message: "Enter a valid email address.",
                  },
                })}
                placeholder="Enter your email address"
                className={inputClass}
              />
              {errors.email && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.email.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#17243D]">
                Subject
              </label>
              <select
                {...register("subject", {
                  required: "Please select a subject.",
                })}
                defaultValue=""
                className={inputClass}
              >
                <option value="" disabled>
                  Select a subject
                </option>
                <option value="Rental Inquiry">Rental Inquiry</option>
                <option value="Furniture Question">Furniture Question</option>
                <option value="Delivery">Delivery</option>
                <option value="Existing Order">Existing Order</option>
                <option value="Other">Other</option>
              </select>
              {errors.subject && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.subject.message}
                </p>
              )}
            </div>

            <div>
              <label className="mb-2 block text-sm font-medium text-[#17243D]">
                Your message
              </label>
              <textarea
                rows={5}
                {...register("message", {
                  required: "Message is required.",
                  minLength: {
                    value: 10,
                    message: "Message must contain at least 10 characters.",
                  },
                  maxLength: {
                    value: 2000,
                    message: "Message cannot exceed 2000 characters.",
                  },
                })}
                placeholder="Write your message here..."
                className={`${inputClass} resize-none`}
              />
              {errors.message && (
                <p className="mt-1.5 text-xs text-red-600">
                  {errors.message.message}
                </p>
              )}
            </div>

            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full rounded-xl bg-[#17243D] px-6 py-4 text-sm font-semibold text-white transition hover:bg-[#263957] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {isSubmitting ? "Sending message..." : "Send Message"}
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactForm;