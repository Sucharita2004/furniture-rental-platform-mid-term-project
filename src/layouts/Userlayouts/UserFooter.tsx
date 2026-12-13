import { useRef, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { toast } from "sonner";
import {
  ArrowRight,
  ArrowUp,
  Copy,
  MapPin,
  Phone,
  Mail,
  Crown,
  Compass,
  User,
  Headphones,
} from "lucide-react";
import {
  BsInstagram,
  BsTwitterX,
  BsFacebook,
  BsPinterest,
} from "react-icons/bs";

const UserFooter = () => {
  const currentYear = new Date().getFullYear();
  const emailInputRef = useRef<HTMLInputElement>(null);

  const exploreLinks = [
    { name: "Home", path: "/", desc: "Curated living spaces" },
    { name: "About Us", path: "/about", desc: "Our design philosophy" },
    { name: "Furniture", path: "/furniture", desc: "Browse 7–90 day rentals" },
    { name: "Contact", path: "/contact", desc: "Book a styling call" },
  ];

  const accountLinks = [
    { name: "My Profile", path: "/profile", desc: "Manage personal details" },
    { name: "My Orders", path: "/orders", desc: "Track active rentals" },
    { name: "My Cart", path: "/cart", desc: "Review selected pieces" },
    { name: "Checkout", path: "/checkout", desc: "Complete your plan" },
    { name: "Wishlist", path: "/wishlist", desc: "Saved room inspiration" },
  ];

  const socialLinks = [
    { icon: BsInstagram, label: "Instagram", href: "#" },
    { icon: BsFacebook, label: "Facebook", href: "#" },
    { icon: BsTwitterX, label: "Twitter", href: "#" },
    { icon: BsPinterest, label: "Pinterest", href: "#" },
  ];

  const handleCopyEmail = () => {
    navigator.clipboard.writeText("hello@furnirent.com");
    toast.success("Email copied to clipboard");
  };

  const handleSubscribe = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (emailInputRef.current?.value) {
      toast.success("Welcome to FurniRent! Your 15% code is on the way.");
      emailInputRef.current.value = "";
    }
  };

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
  };

  return (
    <footer className="relative bg-[#0B1324] px-3 pt-10 pb-6 text-white sm:px-6 sm:pt-14 sm:pb-8 lg:px-8 lg:pt-16">
      <div className="mx-auto max-w-[1400px] overflow-hidden rounded-3xl border border-white/10 bg-gradient-to-b from-[#131F38] to-[#0E172A] shadow-2xl sm:rounded-[2.25rem]">
        <div className="grid grid-cols-1 gap-4 p-4 sm:gap-6 sm:p-7 md:grid-cols-2 lg:grid-cols-12 lg:p-10">
          
          {/* 1. Brand & Social Dock */}
          <div className="flex flex-col justify-between rounded-2xl border border-white/10 bg-[#17243D]/60 p-5 sm:rounded-3xl sm:p-7 md:col-span-1 lg:col-span-4">
            <div>
              <div className="flex flex-wrap items-center justify-between gap-2">
                <Link to="/" className="inline-flex">
                  <img
                    src="/furnirent-logo.png"
                    alt="FurniRent"
                    className="w-28 object-contain sm:w-36"
                  />
                </Link>
                <span className="rounded-full border border-[#DDBE70]/30 bg-[#DDBE70]/10 px-2.5 py-1 text-[9px] font-bold uppercase tracking-widest text-[#DDBE70] sm:px-3 sm:text-[10px]">
                  Est. Kolkata
                </span>
              </div>

              <p className="mt-5 text-xs leading-relaxed text-slate-300 sm:mt-6 sm:text-sm">
                Make your space feel like home with furniture that fits your
                lifestyle. Quality pieces, flexible rental plans, and a simpler
                way to live beautifully.
              </p>
            </div>

            <div className="mt-6 border-t border-white/10 pt-5 sm:mt-8 sm:pt-6">
              <div className="inline-flex items-center gap-1.5 rounded-full border border-white/10 bg-[#0B1324]/80 p-1.5 sm:gap-2">
                {socialLinks.map(({ icon: Icon, label, href }) => (
                  <a
                    key={label}
                    href={href}
                    aria-label={label}
                    className="flex h-8 w-8 items-center justify-center rounded-full text-slate-400 transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#DDBE70] hover:text-[#0B1324] sm:h-9 sm:w-9"
                  >
                    <Icon size={14} className="sm:h-[15px] sm:w-[15px]" />
                  </a>
                ))}
              </div>
            </div>
          </div>

         
          <div className="group/tabs flex flex-col justify-between rounded-2xl border border-white/10 bg-[#17243D]/60 p-5 sm:rounded-3xl sm:p-7 md:col-span-2 md:order-3 lg:order-2 lg:col-span-5">
            <div>
              <input
                type="radio"
                name="footer-nav-tab"
                id="tab-explore"
                defaultChecked
                className="sr-only"
              />
              <input
                type="radio"
                name="footer-nav-tab"
                id="tab-account"
                className="sr-only"
              />
              <input
                type="radio"
                name="footer-nav-tab"
                id="tab-concierge"
                className="sr-only"
              />

              {/* Tab Switcher Buttons */}
              <div className="flex gap-1 rounded-xl border border-white/10 bg-[#0B1324]/70 p-1 sm:rounded-2xl sm:p-1.5">
                <label
                  htmlFor="tab-explore"
                  className="flex flex-1 cursor-pointer select-none items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold text-slate-400 transition-all duration-200 hover:bg-white/10 hover:text-white group-has-[#tab-explore:checked]/tabs:bg-[#DDBE70] group-has-[#tab-explore:checked]/tabs:text-[#0B1324] group-has-[#tab-explore:checked]/tabs:shadow-md group-has-[#tab-explore:checked]/tabs:hover:bg-[#DDBE70] group-has-[#tab-explore:checked]/tabs:hover:text-[#0B1324] sm:gap-1.5 sm:rounded-xl sm:py-2.5 sm:text-xs"
                >
                  <Compass size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                  <span>Explore</span>
                </label>

                <label
                  htmlFor="tab-account"
                  className="flex flex-1 cursor-pointer select-none items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold text-slate-400 transition-all duration-200 hover:bg-white/10 hover:text-white group-has-[#tab-account:checked]/tabs:bg-[#DDBE70] group-has-[#tab-account:checked]/tabs:text-[#0B1324] group-has-[#tab-account:checked]/tabs:shadow-md group-has-[#tab-account:checked]/tabs:hover:bg-[#DDBE70] group-has-[#tab-account:checked]/tabs:hover:text-[#0B1324] sm:gap-1.5 sm:rounded-xl sm:py-2.5 sm:text-xs"
                >
                  <User size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                  <span>Account</span>
                </label>

                <label
                  htmlFor="tab-concierge"
                  className="flex flex-1 cursor-pointer select-none items-center justify-center gap-1 rounded-lg px-1.5 py-2 text-[11px] font-semibold text-slate-400 transition-all duration-200 hover:bg-white/10 hover:text-white group-has-[#tab-concierge:checked]/tabs:bg-[#DDBE70] group-has-[#tab-concierge:checked]/tabs:text-[#0B1324] group-has-[#tab-concierge:checked]/tabs:shadow-md group-has-[#tab-concierge:checked]/tabs:hover:bg-[#DDBE70] group-has-[#tab-concierge:checked]/tabs:hover:text-[#0B1324] sm:gap-1.5 sm:rounded-xl sm:py-2.5 sm:text-xs"
                >
                  <Headphones size={13} className="shrink-0 sm:h-[14px] sm:w-[14px]" />
                  <span>Connect</span>
                </label>
              </div>

              {/* Panel 1: Explore */}
              <div className="mt-5 hidden grid-cols-1 gap-2.5 group-has-[#tab-explore:checked]/tabs:grid sm:mt-6 sm:grid-cols-2">
                {exploreLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group rounded-xl border border-white/5 bg-[#0B1324]/50 p-3 transition-all hover:border-[#DDBE70]/50 hover:bg-[#0B1324] sm:rounded-2xl sm:p-3.5"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-semibold text-white group-hover:text-[#DDBE70] sm:text-sm">
                        {item.name}
                      </span>
                      <ArrowRight
                        size={14}
                        className="text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-[#DDBE70]"
                      />
                    </div>
                    <p className="mt-1 text-[11px] text-slate-400 sm:text-xs">
                      {item.desc}
                    </p>
                  </Link>
                ))}
              </div>

              {/* Panel 2: Account */}
              <div className="mt-5 hidden grid-cols-1 gap-2 group-has-[#tab-account:checked]/tabs:grid sm:mt-6 sm:grid-cols-2">
                {accountLinks.map((item) => (
                  <Link
                    key={item.path}
                    to={item.path}
                    className="group flex items-center justify-between rounded-xl border border-white/5 bg-[#0B1324]/50 px-3 py-2.5 transition-all hover:border-[#DDBE70]/50 hover:bg-[#0B1324] sm:px-3.5"
                  >
                    <div className="min-w-0 pr-2">
                      <span className="block truncate text-xs font-medium text-white group-hover:text-[#DDBE70] sm:text-sm">
                        {item.name}
                      </span>
                      <span className="block truncate text-[10px] text-slate-400 sm:text-[11px]">
                        {item.desc}
                      </span>
                    </div>
                    <ArrowRight
                      size={13}
                      className="shrink-0 text-slate-500 transition-transform group-hover:translate-x-1 group-hover:text-[#DDBE70]"
                    />
                  </Link>
                ))}
              </div>

              {/* Panel 3: Connect */}
              <div className="mt-5 hidden space-y-2.5 group-has-[#tab-concierge:checked]/tabs:block sm:mt-6 sm:space-y-3">
                <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-white/5 bg-[#0B1324]/60 p-3 sm:rounded-2xl sm:p-3.5">
                  <div className="flex min-w-0 items-center gap-2.5 sm:gap-3">
                    <Mail size={16} className="shrink-0 text-[#DDBE70]" />
                    <div className="min-w-0">
                      <p className="text-[10px] text-slate-400 sm:text-[11px]">
                        Email Desk
                      </p>
                      <p className="truncate text-xs font-medium text-white sm:text-sm">
                        hello@furnirent.com
                      </p>
                    </div>
                  </div>
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex shrink-0 items-center gap-1 rounded-lg border border-white/10 bg-white/5 px-2.5 py-1.5 text-[11px] text-slate-300 transition-colors hover:border-[#DDBE70] hover:text-[#DDBE70] sm:text-xs"
                  >
                    <Copy size={12} />
                    Copy
                  </button>
                </div>

                <div className="grid grid-cols-1 gap-2.5 sm:grid-cols-2 sm:gap-3">
                  <a
                    href="tel:+919876543210"
                    className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-[#0B1324]/60 p-3 transition-colors hover:border-[#DDBE70]/40 sm:rounded-2xl sm:p-3.5"
                  >
                    <Phone size={15} className="shrink-0 text-[#DDBE70]" />
                    <div>
                      <p className="text-[10px] text-slate-400">Call Us</p>
                      <p className="text-xs font-semibold text-white">
                        +91 98765 43210
                      </p>
                    </div>
                  </a>

                  <div className="flex items-center gap-2.5 rounded-xl border border-white/5 bg-[#0B1324]/60 p-3 sm:rounded-2xl sm:p-3.5">
                    <MapPin size={15} className="shrink-0 text-[#DDBE70]" />
                    <div>
                      <p className="text-[10px] text-slate-400">Location</p>
                      <p className="text-xs font-semibold text-white">
                        Kolkata, India
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* 3. Spotlight VIP Newsletter Card */}
          <div className="relative flex flex-col justify-between overflow-hidden rounded-2xl border border-[#DDBE70]/30 bg-gradient-to-br from-[#1E2E4D] via-[#17243D] to-[#0F192E] p-5 sm:rounded-3xl sm:p-7 md:col-span-1 md:order-2 lg:order-3 lg:col-span-3">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-12 -right-12 h-36 w-36 rounded-full bg-[#DDBE70]/20 blur-2xl"
            />

            <div>
              <span className="inline-flex items-center gap-1.5 text-[11px] font-bold uppercase tracking-wider text-[#DDBE70] sm:text-xs">
                <Crown size={14} />
                Insider Access
              </span>
              <h3 className="mt-2.5 text-lg font-bold leading-snug text-white sm:mt-3 sm:text-xl">
                Get 15% off your first rental plan.
              </h3>
              <p className="mt-2 text-xs leading-relaxed text-slate-300">
                Receive curated room lookbooks and priority seasonal drops.
              </p>
            </div>

            <form onSubmit={handleSubscribe} className="mt-5 space-y-2.5 sm:mt-6">
              <input
                ref={emailInputRef}
                type="email"
                required
                placeholder="Enter your email..."
                aria-label="Email address"
                className="w-full rounded-xl border border-white/15 bg-[#0B1324]/80 px-3.5 py-2.5 text-base text-white outline-none placeholder:text-slate-500 focus:border-[#DDBE70] sm:px-4 sm:py-3 sm:text-xs"
              />
              <button
                type="submit"
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#DDBE70] py-3 text-xs font-bold uppercase tracking-wider text-[#0B1324] transition-all hover:bg-[#ebd088]"
              >
                Unlock Offer
                <ArrowRight size={14} />
              </button>
            </form>
          </div>

        </div>

        {/* Bottom Legal Bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-white/10 bg-[#0B1324]/60 px-4 py-4 text-center text-[11px] text-slate-400 sm:flex-row sm:gap-4 sm:px-8 sm:py-5 sm:text-left sm:text-xs lg:px-10">
          <p>© {currentYear} FurniRent. Designed for flexible living.</p>

          <div className="flex flex-wrap items-center justify-center gap-4 sm:gap-6">
            <Link to="/" className="transition-colors hover:text-[#DDBE70]">
              Privacy Policy
            </Link>
            <Link to="/" className="transition-colors hover:text-[#DDBE70]">
              Terms &amp; Conditions
            </Link>
            <button
              type="button"
              onClick={scrollToTop}
              aria-label="Scroll to top"
              className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/5 text-[#DDBE70] transition-all hover:border-[#DDBE70] hover:bg-[#DDBE70] hover:text-[#0B1324]"
            >
              <ArrowUp size={14} />
            </button>
          </div>
        </div>
      </div>
    </footer>
  );
};

export default UserFooter;