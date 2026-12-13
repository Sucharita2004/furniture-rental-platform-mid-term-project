import {
  ArrowUpRight,
  Armchair,
  Sofa,
  BedDouble,
  Utensils,
  BriefcaseBusiness,
  TreePine,
  LampFloor,
  Sparkles,
} from "lucide-react";

import { Link } from "react-router-dom";
import type { Category } from "../../../types/interface/Admin/category.interface";

interface CategoryCardProps {
  category: Category;
}

const getCategoryVisuals = (name: string) => {
  const key = name.trim().toLowerCase();

  if (key.includes("living")) {
    return {
      Icon: Sofa,
      tag: "Lounge & Living",
      accent: "from-amber-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(217,119,6,0.28)]",
    };
  }
  if (key.includes("bedroom")) {
    return {
      Icon: BedDouble,
      tag: "Rest & Retreat",
      accent: "from-indigo-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(79,70,229,0.28)]",
    };
  }
  if (key.includes("dining")) {
    return {
      Icon: Utensils,
      tag: "Gather & Dine",
      accent: "from-rose-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(225,29,72,0.28)]",
    };
  }
  if (key.includes("office")) {
    return {
      Icon: BriefcaseBusiness,
      tag: "Focus & Work",
      accent: "from-sky-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(2,132,199,0.28)]",
    };
  }
  if (key.includes("accent")) {
    return {
      Icon: LampFloor,
      tag: "Statement Pieces",
      accent: "from-purple-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(147,51,234,0.28)]",
    };
  }
  if (key.includes("outdoor")) {
    return {
      Icon: TreePine,
      tag: "Patio & Garden",
      accent: "from-emerald-400/20 via-transparent to-transparent",
      glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(5,150,105,0.28)]",
    };
  }

  return {
    Icon: Armchair,
    tag: "Curated Space",
    accent: "from-[#DDBE70]/25 via-transparent to-transparent",
    glow: "group-hover:shadow-[0_28px_55px_-12px_rgba(221,190,112,0.3)]",
  };
};

const CategoryCard = ({ category }: CategoryCardProps) => {
  const { Icon, tag, accent, glow } = getCategoryVisuals(category.name);

  const imageUrl = category.imageId
    ? `https://fra.cloud.appwrite.io/v1/storage/buckets/${import.meta.env.VITE_APPWRITE_CATEGORY_BUCKET_ID}/files/${category.imageId}/view?project=${import.meta.env.VITE_APPWRITE_PROJECT_ID}`
    : "/furnirent-logo.png";

  return (
    <Link
      to={`/furniture?category=${encodeURIComponent(category.$id)}`}
      className={`group relative flex h-[410px] w-full flex-col justify-between overflow-hidden rounded-[2.25rem] border border-white/10 bg-[#10192D] p-5 text-white shadow-[0_12px_32px_rgba(16,25,45,0.16)] transition-all duration-500 hover:-translate-y-2.5 hover:border-[#DDBE70]/50 ${glow}`}
    >
    
      <img
        src={imageUrl}
        alt={category.name}
        onError={(event) => {
          event.currentTarget.src = "/furnirent-logo.png";
        }}
        className="absolute inset-0 h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-110"
      />


      <div className="absolute inset-0 bg-gradient-to-t from-[#0B1324] via-[#10192D]/35 to-[#0B1324]/30 transition-opacity duration-500 group-hover:via-[#10192D]/65" />
      <div
        className={`absolute inset-0 bg-gradient-to-br ${accent} opacity-0 transition-opacity duration-500 group-hover:opacity-100`}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -inset-full top-0 block h-full w-1/2 -skew-x-12 bg-gradient-to-r from-transparent via-white/15 to-transparent opacity-0 transition-all duration-1000 group-hover:left-[150%] group-hover:opacity-100"
      />

      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 left-3.5 h-4 w-4 rounded-tl-xl border-t-2 border-l-2 border-white/25 transition-all duration-500 group-hover:h-6 group-hover:w-6 group-hover:border-[#DDBE70]"
      />
      <span
        aria-hidden="true"
        className="pointer-events-none absolute top-3.5 right-3.5 h-4 w-4 rounded-tr-xl border-t-2 border-r-2 border-white/25 transition-all duration-500 group-hover:h-6 group-hover:w-6 group-hover:border-[#DDBE70]"
      />

      <div className="relative z-10 flex items-center justify-between pt-1">
        <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-[#0E172A]/70 px-3.5 py-1.5 text-[10px] font-bold uppercase tracking-[0.2em] text-[#DDBE70] backdrop-blur-md transition-colors duration-300 group-hover:border-[#DDBE70]/50">
          <span className="h-1.5 w-1.5 rounded-full bg-[#DDBE70]" />
          {tag}
        </span>


        <div className="relative flex h-12 w-12 items-center justify-center">
          <span
            aria-hidden="true"
            className="absolute inset-0 rounded-2xl border border-[#DDBE70]/40 opacity-0 transition-all duration-500 group-hover:scale-125 group-hover:rotate-12 group-hover:opacity-100"
          />
          <div className="relative flex h-11 w-11 items-center justify-center rounded-2xl border border-white/25 bg-[#0E172A]/60 text-white shadow-lg backdrop-blur-md transition-all duration-500 group-hover:rotate-6 group-hover:border-[#DDBE70] group-hover:bg-[#DDBE70] group-hover:text-[#0E172A]">
            <Icon size={20} strokeWidth={1.8} />
          </div>
        </div>
      </div>

      
      <div className="relative z-10 overflow-hidden rounded-2xl border border-white/15 bg-[#0E172A]/80 p-4 shadow-2xl backdrop-blur-xl transition-all duration-500 group-hover:border-[#DDBE70]/50 group-hover:bg-[#0E172A]/95">
 
        <div className="mb-3 flex items-center gap-2">
          <div className="h-[2px] w-7 rounded-full bg-[#DDBE70] transition-all duration-500 group-hover:w-14" />
          <span className="inline-flex items-center gap-1 text-[9px] font-semibold uppercase tracking-[0.2em] text-slate-400 transition-colors group-hover:text-[#DDBE70]">
            <Sparkles size={10} />
            7- 90 Day Plans
          </span>
        </div>


        <div className="flex items-center justify-between gap-3">
          <h3 className="truncate text-lg font-bold tracking-tight text-white transition-colors duration-300 group-hover:text-[#DDBE70]">
            {category.name}
          </h3>

          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-gradient-to-br from-[#E6CB82] to-[#CFA94E] text-[#0E172A] shadow-md transition-all duration-300 group-hover:scale-105 group-hover:shadow-[0_0_20px_rgba(221,190,112,0.5)]">
            <ArrowUpRight
              size={18}
              strokeWidth={2.3}
              className="transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5"
            />
          </div>
        </div>

   
        <div className="grid grid-rows-[0fr] opacity-0 transition-all duration-500 ease-out group-hover:grid-rows-[1fr] group-hover:opacity-100">
          <div className="overflow-hidden">
            <p className="translate-y-3 border-t border-white/10 pt-2.5 mt-2.5 text-xs leading-relaxed text-slate-300 transition-transform duration-500 ease-out group-hover:translate-y-0">
              {category.description ||
                "Curated modular pieces crafted for effortless living."}
            </p>
          </div>
        </div>
      </div>
    </Link>
  );
};

export default CategoryCard;