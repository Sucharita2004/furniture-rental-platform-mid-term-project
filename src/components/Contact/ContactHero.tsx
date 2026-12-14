import { Link } from "react-router-dom";

const ContactHero = () => {
  return (
    <section className="relative -mt-[90px] min-h-[calc(88vh+90px)] overflow-hidden bg-[#17243D] pt-[90px]">
      {/* Ambient Depth Glow */}
      <div className="pointer-events-none absolute -left-40 top-10 h-[30rem] w-[30rem] rounded-full bg-[#DDBE70]/10 blur-[130px]" />
      <div className="pointer-events-none absolute -bottom-32 right-0 h-[34rem] w-[34rem] rounded-full bg-[#2C4470]/40 blur-[130px]" />

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">
        <div className="grid items-center gap-14 lg:grid-cols-12 lg:gap-14">
          {/* LEFT CONTENT (6 Columns) */}
          <div className="lg:col-span-6">
            {/* Editorial Eyebrow with Gold Rule */}
            <div className="flex items-center gap-4">
              <span className="h-[1.5px] w-10 bg-gradient-to-r from-[#DDBE70] to-transparent" />
              <span className="text-xs font-semibold uppercase tracking-[0.28em] text-[#DDBE70]">
                Concierge &amp; Support
              </span>
            </div>

            {/* Stylish Mixed-Weight Editorial Heading */}
            <h1 className="mt-7 text-5xl font-bold leading-[1.05] tracking-tight text-white sm:text-6xl lg:text-[4.25rem]">
              Your space.
              <br />
              <span className="font-serif font-normal italic text-[#DDBE70]">
                Your questions.
              </span>
            </h1>

            {/* Refined Description */}
            <p className="mt-7 max-w-xl text-base leading-relaxed text-slate-300 sm:text-lg">
              Have a question about custom furniture, flexible rentals,
              white-glove delivery, or an existing order? Our team is here to
              make your experience effortless.
            </p>

            {/* Stylish Metric Strip with Vertical Gold Dividers */}
            <div className="mt-10 grid max-w-lg grid-cols-3 divide-x divide-white/15 border-y border-white/15 py-5">
              <div className="pr-4">
                <p className="text-[11px] uppercase tracking-widest text-slate-400">
                  Response
                </p>
                <p className="mt-1 text-base font-bold text-white sm:text-lg">
                  &lt; 2 Hours
                </p>
              </div>

              <div className="px-4 sm:px-6">
                <p className="text-[11px] uppercase tracking-widest text-slate-400">
                  Availability
                </p>
                <p className="mt-1 text-base font-bold text-white sm:text-lg">
                  7 Days
                </p>
              </div>

              <div className="pl-4 sm:pl-6">
                <p className="text-[11px] uppercase tracking-widest text-slate-400">
                  Rental Care
                </p>
                <p className="mt-1 text-base font-bold text-[#DDBE70] sm:text-lg">
                  Covered
                </p>
              </div>
            </div>

            {/* Stylish Buttons */}
            <div className="mt-10 flex flex-col gap-4 sm:flex-row sm:items-center">
              <a
                href="#contact-form"
                className="inline-flex items-center justify-center rounded-full bg-[#DDBE70] px-8 py-4 text-sm font-bold uppercase tracking-wider text-[#17243D] shadow-[0_12px_30px_-8px_rgba(221,190,112,0.45)] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#ebd18c]"
              >
                Send a Message
              </a>

              <Link
                to="/furniture"
                className="inline-flex items-center justify-center rounded-full border border-white/25 bg-white/[0.03] px-8 py-4 text-sm font-semibold uppercase tracking-wider text-white backdrop-blur-sm transition-all duration-300 hover:border-[#DDBE70] hover:bg-[#DDBE70]/10 hover:text-[#DDBE70]"
              >
                Explore Furniture
              </Link>
            </div>

            {/* Minimal Editorial Scroll Line */}
            <a
              href="#contact-info"
              className="group mt-12 inline-flex items-center gap-3 text-xs font-medium uppercase tracking-[0.22em] text-slate-400 transition hover:text-[#DDBE70]"
            >
              <span className="h-5 w-[1.5px] bg-[#DDBE70]/60 transition-all duration-300 group-hover:h-7 group-hover:bg-[#DDBE70]" />
              Scroll to connect
            </a>
          </div>

          {/* RIGHT CONTENT (Larger Video Container - 6 Columns) */}
          <div className="relative lg:col-span-6">
            <div className="relative overflow-hidden rounded-[2rem] border border-white/15 bg-[#0F182A] shadow-[0_30px_80px_-15px_rgba(0,0,0,0.75)]">
              <video
                src="/vedio/vedio3.mp4"
                autoPlay
                loop
                muted
                playsInline
                className="h-[440px] w-full object-cover sm:h-[580px] lg:h-[620px]"
              />

              {/* Subtle Editorial Gradient */}
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#17243D]/85 via-transparent to-transparent" />
            </div>

            {/* Stylish Floating Editorial Card */}
            <div className="absolute -bottom-6 left-5 right-5 rounded-2xl border border-[#DDBE70]/30 bg-[#17243D]/95 px-6 py-4 shadow-2xl backdrop-blur-xl sm:left-6 sm:right-auto sm:min-w-[260px]">
              <div className="flex items-center gap-3">
                <span className="h-7 w-[2px] bg-[#DDBE70]" />
                <div>
                  <p className="text-[11px] font-semibold uppercase tracking-[0.2em] text-[#DDBE70]">
                    Need instant help?
                  </p>
                  <p className="mt-0.5 text-base font-semibold text-white">
                    Let&apos;s make it easy.
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactHero;