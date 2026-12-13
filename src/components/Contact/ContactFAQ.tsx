import { useRef } from "react";
import { Link } from "react-router-dom";
import {
  HelpCircle,
  MessageSquare,
  ArrowUpRight,
  Search,
  Plus,
  Sparkles,
} from "lucide-react";
import contactFAQ from "../../services/json/User/ContactFAQ.json";

const ContactFAQ = () => {
  const listContainerRef = useRef<HTMLDivElement | null>(null);
  const emptyStateRef = useRef<HTMLDivElement | null>(null);
  const countBadgeRef = useRef<HTMLSpanElement | null>(null);

  const handleSearchFilter = (query: string) => {
    const normalized = query.trim().toLowerCase();
    const container = listContainerRef.current;
    if (!container) return;

    const items = Array.from(
      container.querySelectorAll<HTMLDetailsElement>("[data-faq-item]"),
    );

    let visibleCount = 0;

    items.forEach((item) => {
      const text = item.dataset.searchText ?? "";
      const isMatch = !normalized || text.includes(normalized);
      item.style.display = isMatch ? "" : "none";
      if (isMatch) {
        visibleCount += 1;
        if (normalized) {
          item.open = true;
        }
      }
    });

    if (countBadgeRef.current) {
      countBadgeRef.current.textContent = `${String(visibleCount).padStart(2, "0")} Topics`;
    }

    if (emptyStateRef.current) {
      emptyStateRef.current.classList.toggle("hidden", visibleCount > 0);
    }
  };

  return (
    <section className="w-full bg-[#F6F8FB] px-3 py-12 sm:px-6 sm:py-20 lg:px-10 lg:py-24">
      <div className="mx-auto max-w-7xl">
        {/* Top Architectural Header & Live Search Bar */}
        <div className="rounded-3xl border border-[#DCE3EE] bg-gradient-to-br from-[#FAF4E4] via-[#FCFBF7] to-[#EEF2F7] p-4 shadow-[0_20px_50px_-15px_rgba(23,36,61,0.08)] sm:rounded-[2.25rem] sm:p-8 lg:p-11">
          <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end lg:gap-8">
            <div className="max-w-2xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-[#DFD2B0] bg-white px-3.5 py-1.5 shadow-sm sm:px-4">
                <HelpCircle size={14} className="shrink-0 text-[#9E7B2F]" />
                <span className="text-[10px] font-bold uppercase tracking-[0.2em] text-[#8A6924] sm:text-[11px] sm:tracking-[0.22em]">
                  FurniRent Help Desk
                </span>
              </div>

              <h2 className="mt-3.5 text-2xl font-extrabold leading-[1.15] tracking-tight text-[#17243D] sm:mt-4 sm:text-4xl lg:text-5xl">
                Answers Designed for{" "}
                <span className="text-[#9E7B2F]">Effortless Renting</span>
              </h2>

              <p className="mt-3 text-xs leading-relaxed text-[#475569] sm:mt-3.5 sm:text-base">
                Browse our curated policy ledger or search instantly for
                delivery timelines, flexible duration swaps, and care.
              </p>
            </div>

            {/* Instant Search Input (Zero useState) */}
            <div className="w-full lg:w-[360px]">
              <label
                htmlFor="faq-instant-search"
                className="mb-2 flex items-center justify-between text-[10px] font-bold uppercase tracking-[0.16em] text-[#8A6924] sm:text-[11px] sm:tracking-[0.18em]"
              >
                <span>Quick Topic Filter</span>
                <span
                  ref={countBadgeRef}
                  className="rounded-md bg-[#17243D] px-2 py-0.5 font-mono text-[10px] text-[#DDBE70]"
                >
                  {String(contactFAQ.length).padStart(2, "0")} Topics
                </span>
              </label>

              <div className="relative flex items-center">
                <Search
                  size={17}
                  className="pointer-events-none absolute left-3.5 text-[#8A6924] sm:left-4"
                />
                <input
                  id="faq-instant-search"
                  type="text"
                  onChange={(e) => handleSearchFilter(e.target.value)}
                  placeholder="Search delivery, deposit, plan..."
                  className="w-full rounded-xl border border-[#DFD2B0] bg-white py-3 pl-10 pr-4 text-base font-medium text-[#17243D] placeholder:text-slate-400 shadow-sm outline-none transition focus:border-[#17243D] focus:ring-2 focus:ring-[#DDBE70]/40 sm:rounded-2xl sm:py-3.5 sm:pl-11 sm:text-sm"
                />
              </div>
            </div>
          </div>

          {/* Open-Frame Editorial Ledger Stack */}
          <div
            ref={listContainerRef}
            className="mt-7 divide-y divide-[#E5D9B8]/80 rounded-2xl border border-[#E5D9B8] bg-white px-4 shadow-[0_14px_34px_-12px_rgba(23,36,61,0.07)] sm:mt-10 sm:rounded-[1.75rem] sm:px-7 lg:px-9"
          >
            {contactFAQ.map((faq, index) => {
              const stepNumber = String(index + 1).padStart(2, "0");

              return (
                <details
                  key={faq.question}
                  data-faq-item
                  data-search-text={`${faq.question} ${faq.answer}`.toLowerCase()}
                  open={index === 0}
                  className="group py-4 transition-colors duration-300 sm:py-6"
                >
                  <summary className="flex cursor-pointer list-none items-start justify-between gap-3 sm:items-center sm:gap-5 [&::-webkit-details-marker]:hidden">
                    <div className="flex min-w-0 flex-1 items-start gap-2.5 sm:items-center sm:gap-6 lg:gap-7">
                      {/* Oversized Editorial Serif Index */}
                      <span className="shrink-0 font-serif text-lg font-bold italic leading-snug tracking-tight text-[#C2A45D] transition-colors duration-300 group-hover:text-[#17243D] group-open:text-[#17243D] sm:text-2xl lg:text-3xl">
                        {stepNumber}.
                      </span>

                      <h3 className="break-words text-sm font-bold leading-snug text-[#17243D] transition-colors duration-200 group-hover:text-[#9E7B2F] group-open:text-[#9E7B2F] sm:text-lg lg:text-xl">
                        {faq.question}
                      </h3>
                    </div>

                    {/* Architectural Pill Toggle */}
                    <span className="mt-0.5 inline-flex shrink-0 items-center gap-1.5 rounded-full border border-[#DCE3EE] bg-[#F6F8FB] p-2 text-[11px] font-bold uppercase tracking-wider text-[#17243D] transition-all duration-300 group-hover:border-[#DDBE70] group-open:border-[#17243D] group-open:bg-[#17243D] group-open:text-[#DDBE70] sm:mt-0 sm:px-3.5 sm:py-1.5">
                      <span className="hidden sm:inline group-open:hidden">
                        Read
                      </span>
                      <span className="hidden sm:group-open:inline">
                        Close
                      </span>
                      <Plus
                        size={14}
                        className="transition-transform duration-300 group-open:rotate-45"
                      />
                    </span>
                  </summary>

                  <div className="mt-3 pl-0 sm:mt-4 sm:pl-14 lg:pl-16 lg:pr-12">
                    <div className="rounded-xl border-l-[3px] border-[#DDBE70] bg-[#FAF7F0] px-3.5 py-3 sm:rounded-2xl sm:px-5 sm:py-4">
                      <p className="text-xs leading-6 text-[#334155] sm:text-[15px] sm:leading-7">
                        {faq.answer}
                      </p>
                    </div>
                  </div>
                </details>
              );
            })}

            {/* Empty Search Filter Fallback */}
            <div
              ref={emptyStateRef}
              className="hidden py-10 text-center sm:py-12"
            >
              <p className="text-sm font-semibold text-[#17243D]">
                No matching questions found.
              </p>
              <p className="mt-1 text-xs text-slate-500">
                Try another keyword or reach out directly to our support team
                below.
              </p>
            </div>
          </div>

          {/* Bottom Signature Navy Concierge Bar */}
          <div className="mt-6 flex flex-col items-start justify-between gap-4 rounded-2xl bg-[#17243D] p-5 text-white shadow-[0_16px_36px_-12px_rgba(23,36,61,0.35)] sm:mt-8 sm:flex-row sm:items-center sm:gap-5 sm:rounded-[1.75rem] sm:px-8 sm:py-6 lg:px-9">
            <div className="flex items-start gap-3.5 sm:items-center sm:gap-4">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#DDBE70]/35 bg-[#223354] text-[#DDBE70] sm:h-12 sm:w-12 sm:rounded-2xl">
                <MessageSquare size={19} className="sm:h-[21px] sm:w-[21px]" />
              </div>

              <div>
                <div className="inline-flex items-center gap-1.5 text-[10px] font-bold uppercase tracking-[0.18em] text-[#DDBE70] sm:text-[11px] sm:tracking-[0.2em]">
                  <Sparkles size={12} />
                  <span>Direct Concierge</span>
                </div>
                <p className="mt-1 text-sm font-bold leading-snug text-white sm:mt-0.5 sm:text-base lg:text-lg">
                  Have a specific room layout or custom rental request?
                </p>
              </div>
            </div>

            <Link
              to="/contact"
              className="group inline-flex w-full shrink-0 items-center justify-center gap-2 rounded-xl bg-[#DDBE70] px-5 py-3 text-xs font-extrabold uppercase tracking-wider text-[#17243D] transition-all duration-300 hover:-translate-y-0.5 hover:bg-[#E9CE88] sm:w-auto sm:px-6 sm:py-3.5"
            >
              <span>Message Our Team</span>
              <ArrowUpRight
                size={16}
                className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
              />
            </Link>
          </div>
        </div>
      </div>
    </section>
  );
};

export default ContactFAQ;