
import { FiMapPin } from "react-icons/fi";

import { useAppDispatch, useAppSelector } from "../../../hooks/useRedux";
import { setCheckoutField } from "../../../store/slice/user/checkout.slice";

const DeliveryInformation = () => {
  const dispatch = useAppDispatch();

  const formData = useAppSelector(
    (state) => state.checkout.formData
  );

  const handleChange = (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) => {
    const { name, value } = event.target;

    if (
      name === "fullName" ||
      name === "email" ||
      name === "phone" ||
      name === "city" ||
      name === "address" ||
      name === "notes"
    ) {
      dispatch(
        setCheckoutField({
          field: name,
          value,
        })
      );
    }
  };

  const fields = [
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
  ] as const;

  return (
    <section className="rounded-[24px] border border-[#EAE3D7] bg-white p-5 shadow-[0_8px_35px_rgba(23,36,61,0.035)] sm:p-7">
      <div className="mb-7 flex items-start justify-between gap-3">
        <div className="flex items-center gap-3">
          <div className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#F1EBDD] text-[#A17C37]">
            <FiMapPin size={21} />
          </div>

          <div>
            <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#A17C37]">
              Step 01
            </p>

            <h2 className="mt-1 text-lg font-bold text-[#17243D] sm:text-xl">
              Delivery Information
            </h2>

            <p className="mt-1 text-xs text-slate-500">
              Where should we deliver your furniture?
            </p>
          </div>
        </div>

        <span className="hidden rounded-full bg-[#F8F5EF] px-3 py-1.5 text-[10px] font-bold text-[#A17C37] sm:inline-block">
          REQUIRED
        </span>
      </div>

      <div className="grid grid-cols-1 gap-5 sm:grid-cols-2">
        {fields.map((field) => (
          <div key={field.name}>
            <label
              htmlFor={field.name}
              className="mb-2 block text-xs font-bold text-[#17243D]"
            >
              {field.label}
              <span className="ml-1 text-[#B18C43]">*</span>
            </label>

            <input
              id={field.name}
              name={field.name}
              type={field.type}
              required
              value={formData[field.name]}
              onChange={handleChange}
              placeholder={field.placeholder}
              className="w-full rounded-xl border border-[#EAE3D7] bg-[#FCFBF8] px-4 py-3.5 text-sm text-[#17243D] outline-none transition placeholder:text-slate-400 focus:border-[#B18C43] focus:bg-white focus:ring-4 focus:ring-[#DDBE70]/10"
            />
          </div>
        ))}

        <div className="sm:col-span-2">
          <label
            htmlFor="address"
            className="mb-2 block text-xs font-bold text-[#17243D]"
          >
            Complete Address
            <span className="ml-1 text-[#B18C43]">*</span>
          </label>

          <textarea
            id="address"
            name="address"
            required
            rows={3}
            value={formData.address}
            onChange={handleChange}
            placeholder="House number, street, area, landmark..."
            className="w-full resize-y rounded-xl border border-[#EAE3D7] bg-[#FCFBF8] px-4 py-3.5 text-sm text-[#17243D] outline-none transition placeholder:text-slate-400 focus:border-[#B18C43] focus:bg-white focus:ring-4 focus:ring-[#DDBE70]/10"
          />
        </div>

        <div className="sm:col-span-2">
          <label
            htmlFor="notes"
            className="mb-2 block text-xs font-bold text-[#17243D]"
          >
            Additional Instructions
            <span className="ml-1 font-normal text-slate-400">
              (Optional)
            </span>
          </label>

          <textarea
            id="notes"
            name="notes"
            rows={2}
            value={formData.notes}
            onChange={handleChange}
            placeholder="Any special delivery instructions?"
            className="w-full resize-y rounded-xl border border-[#EAE3D7] bg-[#FCFBF8] px-4 py-3.5 text-sm text-[#17243D] outline-none transition placeholder:text-slate-400 focus:border-[#B18C43] focus:bg-white focus:ring-4 focus:ring-[#DDBE70]/10"
          />
        </div>
      </div>
    </section>
  );
};

export default DeliveryInformation;
