import {
  ArrowUpRight,
  Clock,
  Headphones,
  Mail,
  MapPin,
  Phone,
  type LucideIcon,
} from "lucide-react";
import contactInfo from "../../services/json/User/ContactInfo.json";

interface ContactItem {
  title: string;
  value: string;
  description: string;
  icon: string | LucideIcon;
  href?: string;
}

const ICON_MAP: Record<string, LucideIcon> = {
  phone: Phone,
  call: Phone,
  mail: Mail,
  email: Mail,
  mappin: MapPin,
  location: MapPin,
  address: MapPin,
  clock: Clock,
  hours: Clock,
  time: Clock,
  support: Headphones,
};

const CARD_THEMES = [
  {
    cardBg: "bg-gradient-to-br from-[#FFFDF8] via-[#FDF5E6] to-[#F9EBC8]",
    border: "border-[#E9CFA0] hover:border-[#B47B2B]",
    iconBg: "bg-[#B47B2B] text-white shadow-[#B47B2B]/25",
    labelColor: "text-[#9A631A]",
    divider: "border-[#EAD9B7]",
    arrowBg:
      "bg-white/80 text-[#9A631A] border-[#E6D2AE] group-hover:bg-[#B47B2B] group-hover:text-white group-hover:border-[#B47B2B]",
  },
  {
    cardBg: "bg-gradient-to-br from-[#F8FAFF] via-[#EEF4FF] to-[#E1ECFF]",
    border: "border-[#C3D7FA] hover:border-[#1D4ED8]",
    iconBg: "bg-[#1D4ED8] text-white shadow-[#1D4ED8]/25",
    labelColor: "text-[#1E40AF]",
    divider: "border-[#D2E1FC]",
    arrowBg:
      "bg-white/80 text-[#1E40AF] border-[#C6DAFC] group-hover:bg-[#1D4ED8] group-hover:text-white group-hover:border-[#1D4ED8]",
  },
  {
    cardBg: "bg-gradient-to-br from-[#F7FDF9] via-[#EAF8F0] to-[#DCF3E6]",
    border: "border-[#B6E4C9] hover:border-[#15803D]",
    iconBg: "bg-[#15803D] text-white shadow-[#15803D]/25",
    labelColor: "text-[#166534]",
    divider: "border-[#C9ECDA]",
    arrowBg:
      "bg-white/80 text-[#166534] border-[#BCE6CE] group-hover:bg-[#15803D] group-hover:text-white group-hover:border-[#15803D]",
  },
  {
    cardBg: "bg-gradient-to-br from-[#FFF9F8] via-[#FDEEEE] to-[#FCE2E2]",
    border: "border-[#F5C2C2] hover:border-[#B91C1C]",
    iconBg: "bg-[#B91C1C] text-white shadow-[#B91C1C]/25",
    labelColor: "text-[#991B1B]",
    divider: "border-[#F6D3D3]",
    arrowBg:
      "bg-white/80 text-[#991B1B] border-[#F4C6C6] group-hover:bg-[#B91C1C] group-hover:text-white group-hover:border-[#B91C1C]",
  },
];

const resolveIcon = (icon: string | LucideIcon): LucideIcon => {
  if (typeof icon === "function" || typeof icon === "object") {
    return icon as LucideIcon;
  }
  const normalized = String(icon || "")
    .toLowerCase()
    .replace(/[^a-z]/g, "");
  return ICON_MAP[normalized] || Headphones;
};

const getActionHref = (item: ContactItem): string | undefined => {
  if (item.href) return item.href;
  const title = item.title.toLowerCase();
  const value = item.value.trim();

  if (
    title.includes("email") ||
    title.includes("mail") ||
    value.includes("@")
  ) {
    return `mailto:${value}`;
  }
  if (
    title.includes("phone") ||
    title.includes("call") ||
    /^\+?\d[\d\s-]{6,}$/.test(value)
  ) {
    return `tel:${value.replace(/\s+/g, "")}`;
  }
  return undefined;
};

const ContactInfo = () => {
  const items = contactInfo as ContactItem[];

  return (
    <section
      id="contact-info"
      className="bg-[#FAF7F2] py-14 sm:py-18 lg:py-22 border-y border-[#E7DEC8]"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-10">
        {/* Section Header */}
        <div className="max-w-2xl mb-10 sm:mb-12">
          <span className="inline-block px-3 py-1 rounded-full bg-[#F3ECE0] border border-[#DFD2BC] text-[#9A631A] text-[11px] font-bold uppercase tracking-[0.14em]">
            Get In Touch
          </span>
          <h2
            className="mt-3 text-2xl sm:text-3xl lg:text-4xl font-bold text-[#132038] tracking-tight"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            We’re Here to Help Furnish Your Space
          </h2>
          <p className="mt-2.5 text-sm sm:text-base text-[#5C5146] leading-relaxed">
            Reach out for custom rental plans, delivery schedules, or showroom
            assistance.
          </p>
        </div>

        {/* Responsive 4-Card Colored Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 lg:gap-6">
          {items.map((item, idx) => {
            const Icon = resolveIcon(item.icon);
            const actionHref = getActionHref(item);
            const CardWrapper = actionHref ? "a" : "div";
            const theme = CARD_THEMES[idx % CARD_THEMES.length];

            return (
              <CardWrapper
                key={item.title}
                {...(actionHref ? { href: actionHref } : {})}
                className={`group flex flex-col justify-between ${theme.cardBg} border ${theme.border} rounded-2xl p-6 sm:p-7 shadow-[0_6px_20px_-6px_rgba(19,32,56,0.08)] hover:-translate-y-1.5 hover:shadow-[0_16px_32px_-10px_rgba(19,32,56,0.14)] transition-all duration-300`}
              >
                <div>
                  {/* Top Row: Colored Icon Badge + Optional Arrow */}
                  <div className="flex items-center justify-between">
                    <div
                      className={`w-12 h-12 rounded-xl ${theme.iconBg} shadow-md flex items-center justify-center group-hover:scale-105 transition-transform duration-300`}
                    >
                      <Icon size={21} />
                    </div>

                    {actionHref && (
                      <span
                        className={`w-8 h-8 rounded-lg border ${theme.arrowBg} flex items-center justify-center transition-all duration-300`}
                      >
                        <ArrowUpRight size={15} />
                      </span>
                    )}
                  </div>

                  {/* Category Label */}
                  <p
                    className={`mt-6 text-[11px] uppercase tracking-[0.12em] ${theme.labelColor} font-bold`}
                  >
                    {item.title}
                  </p>

                  {/* Primary Value */}
                  <h3 className="mt-1.5 text-base sm:text-lg font-bold text-[#132038] break-words leading-snug">
                    {item.value}
                  </h3>
                </div>

                {/* Bottom Divider + Description */}
                <div className={`mt-4 pt-4 border-t ${theme.divider}`}>
                  <p className="text-xs sm:text-sm text-[#4A423A] leading-relaxed">
                    {item.description}
                  </p>
                </div>
              </CardWrapper>
            );
          })}
        </div>
      </div>
    </section>
  );
};

export default ContactInfo;