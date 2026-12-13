
import {
  ArrowDown,
  ArrowRight,
  MessageCircle,
  Sparkles,
} from "lucide-react";
import { Link } from "react-router-dom";

const ContactHero = () => {
  return (
    <section className="relative -mt-[90px] min-h-[calc(75vh+90px)] overflow-hidden bg-[#17243D] pt-[90px]">

      {/* Background Text */}
      <div className="pointer-events-none absolute inset-0 flex items-center justify-center">
        <h1 className="text-[18vw] font-black tracking-tighter text-white/[0.025]">
          CONTACT
        </h1>
      </div>

      {/* Glow Effects */}
      <div className="absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#DDBE70]/10 blur-3xl" />

      <div className="absolute -bottom-40 -right-40 h-[30rem] w-[30rem] rounded-full bg-[#3D5C88]/30 blur-3xl" />

      {/* Main Content */}
      <div className="relative mx-auto max-w-7xl px-5 py-20 sm:px-8 lg:px-12 lg:py-28">

        <div className="grid items-center gap-14 lg:grid-cols-2 lg:gap-20">

          {/* LEFT CONTENT */}
          <div>

            {/* Badge */}
            <div className="inline-flex items-center gap-2 rounded-full border border-[#DDBE70]/30 bg-white/5 px-4 py-2">
              <Sparkles size={15} className="text-[#DDBE70]" />

              <span className="text-xs font-semibold uppercase tracking-widest text-[#DDBE70] sm:text-sm">
                Let's Connect
              </span>
            </div>

            {/* Heading */}
            <h1 className="mt-7 text-5xl font-bold leading-[1.05] text-white sm:text-6xl lg:text-7xl">
              Your space.
              <br />

              <span className="text-[#DDBE70]">
                Your questions.
              </span>
            </h1>

            {/* Description */}
            <p className="mt-7 max-w-xl text-sm leading-8 text-gray-300 sm:text-base lg:text-lg">
              Have a question about furniture, rentals, delivery or your
              order? We are here to make your furniture journey simple.
            </p>

            {/* Buttons */}
            <div className="mt-9 flex flex-col gap-4 sm:flex-row">

              <a
                href="#contact-form"
                className="inline-flex items-center justify-center gap-2 rounded-full bg-[#DDBE70] px-7 py-3.5 font-bold text-[#17243D] transition-all duration-300 hover:scale-105 hover:bg-[#E8CE88]"
              >
                Send a Message
                <ArrowRight size={18} />
              </a>

              <Link
                to="/furniture"
                className="inline-flex items-center justify-center gap-2 rounded-full border border-white/25 px-7 py-3.5 font-semibold text-white transition-all duration-300 hover:bg-white hover:text-[#17243D]"
              >
                Explore Furniture
              </Link>

            </div>

            {/* Scroll Link */}
            <a
              href="#contact-info"
              className="mt-10 inline-flex items-center gap-2 text-gray-400 transition hover:text-[#DDBE70]"
            >
              <ArrowDown size={17} />

              <span className="text-sm">
                Scroll to connect
              </span>
            </a>

          </div>

          {/* RIGHT CONTENT */}
          <div className="relative">

            {/* Image */}
            <div className="relative overflow-hidden rounded-[2rem] shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1497366754035-f200968a6e72?auto=format&fit=crop&w=1000&q=85"
                alt="Modern workspace"
                className="h-[350px] w-full object-cover sm:h-[500px]"
              />

              <div className="absolute inset-0 bg-gradient-to-t from-[#17243D]/70 via-transparent to-transparent" />
            </div>

            {/* Floating Card */}
            <div className="absolute -bottom-6 left-5 rounded-2xl bg-white px-5 py-4 shadow-2xl sm:left-8">
              <div className="flex items-center gap-3">

                <div className="flex h-11 w-11 items-center justify-center rounded-full bg-[#DDBE70]/20">
                  <MessageCircle
                    size={21}
                    className="text-[#B08D3B]"
                  />
                </div>

                <div>
                  <p className="text-xs text-gray-400">
                    Need help?
                  </p>

                  <p className="font-bold text-[#17243D]">
                    Let's make it easy.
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
