"use client";

import { useState } from "react";
import Link from "next/link";
import FighterImage from "@/components/FighterImage";

interface StateItem {
  name: string;
  slug: string;
  description: string;
}

interface FighterItem {
  id: number;
  name: string;
  slug: string;
  state: string;
  birth: string;
  death: string;
  image: string;
  shortBio: string;
  tags: string[];
  quote?: string;
}

const REGIONS: Record<string, string[]> = {
  "All Regions": [],
  North: ["delhi", "haryana", "himachal-pradesh", "jammu-and-kashmir", "punjab", "rajasthan", "uttar-pradesh", "uttarakhand"],
  South: ["andhra-pradesh", "karnataka", "kerala", "tamil-nadu", "telangana", "puducherry", "lakshadweep"],
  "East & Northeast": ["arunachal-pradesh", "assam", "bihar", "jharkhand", "manipur", "meghalaya", "mizoram", "nagaland", "odisha", "sikkim", "tripura", "west-bengal", "andaman-and-nicobar-islands"],
  "West & Central": ["chhattisgarh", "goa", "gujarat", "madhya-pradesh", "maharashtra", "dadra-and-nagar-haveli-and-daman-and-diu"],
};

// IDs of fighters with verified Wikimedia portraits for the curated home showcase
const FEATURED_IDS = [1, 3, 12, 11, 9, 27, 7, 17];

export default function HomeShowcase({
  states,
  fighters,
}: {
  states: StateItem[];
  fighters: FighterItem[];
}) {
  const [activeRegion, setActiveRegion] = useState<string>("All Regions");
  const [showAllStates, setShowAllStates] = useState(false);

  const featuredFighters = FEATURED_IDS.map((id) =>
    fighters.find((f) => f.id === id)
  ).filter(Boolean) as FighterItem[];

  const spotlight = fighters.find((f) => f.id === 1) || fighters[0];

  const filteredStates =
    activeRegion === "All Regions"
      ? states
      : states.filter((s) => REGIONS[activeRegion]?.includes(s.slug));

  const visibleStates =
    activeRegion === "All Regions" && !showAllStates
      ? filteredStates.slice(0, 8)
      : filteredStates;

  const getStateCount = (slug: string) =>
    fighters.filter((f) => f.state === slug).length;

  const getStateName = (slug: string) =>
    states.find((s) => s.slug === slug)?.name || slug;

  return (
    <div className="space-y-20">
      {/* 1. Curated Featured Heroes (8 Verified Portraits instead of 56) */}
      <section>
        <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-800 font-bold">
              Curated Spotlight
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">
              Architects & Martyrs of Freedom
            </h2>
          </div>
          <Link
            href="/fighters"
            className="inline-flex items-center gap-1.5 text-sm font-semibold text-amber-800 hover:text-amber-950 transition-colors"
          >
            View all {fighters.length} freedom fighters <span>→</span>
          </Link>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {featuredFighters.map((fighter) => (
            <Link
              key={fighter.id}
              href={`/fighters/${fighter.slug}`}
              className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden hover:border-amber-400 hover:shadow-md transition-all flex flex-col"
            >
              <div className="h-60 w-full overflow-hidden bg-stone-100 relative">
                <FighterImage
                  src={fighter.image}
                  alt={fighter.name}
                  className="w-full h-full object-cover object-top grayscale-[20%] group-hover:grayscale-0 group-hover:scale-105 transition-all duration-500"
                />
                <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-stone-900/75 backdrop-blur-sm text-white text-[11px] font-medium">
                  {getStateName(fighter.state)}
                </span>
              </div>

              <div className="p-5 flex-1 flex flex-col justify-between">
                <div>
                  <span className="text-xs font-semibold text-amber-800">
                    {fighter.birth} – {fighter.death}
                  </span>
                  <h3 className="text-lg font-serif font-bold text-stone-900 mt-1 group-hover:text-amber-800 transition-colors">
                    {fighter.name}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {fighter.shortBio}
                  </p>
                </div>

                <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-medium text-amber-800">
                  <span>Read biography</span>
                  <span className="group-hover:translate-x-1 transition-transform">→</span>
                </div>
              </div>
            </Link>
          ))}
        </div>
      </section>

      {/* 2. Historic Quote Banner */}
      {spotlight && (
        <section className="relative rounded-3xl bg-stone-900 text-stone-100 p-8 sm:p-12 overflow-hidden">
          <div className="absolute top-0 left-0 w-full h-1 bg-gradient-to-r from-amber-500 via-white to-emerald-600" />
          <div className="max-w-3xl mx-auto text-center space-y-5">
            <span className="text-xs uppercase tracking-widest text-amber-400 font-semibold">
              Words That Ignited a Nation
            </span>
            <blockquote className="text-xl sm:text-3xl font-serif italic leading-relaxed text-white">
              “{spotlight.quote}”
            </blockquote>
            <div className="pt-2">
              <Link
                href={`/fighters/${spotlight.slug}`}
                className="inline-flex items-center gap-2 text-sm font-medium text-amber-300 hover:text-amber-200"
              >
                — {spotlight.name} ({spotlight.birth}–{spotlight.death}) →
              </Link>
            </div>
          </div>
        </section>
      )}

      {/* 3. Interactive Regional State Explorer */}
      <section id="states">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-6 gap-4">
          <div>
            <span className="text-xs uppercase tracking-widest text-amber-800 font-bold">
              Regional Archive
            </span>
            <h2 className="text-2xl sm:text-3xl font-serif font-bold text-stone-900 mt-1">
              Explore by State & Union Territory
            </h2>
          </div>

          {/* Region Filter Tabs */}
          <div className="flex flex-wrap gap-2">
            {Object.keys(REGIONS).map((region) => (
              <button
                key={region}
                onClick={() => {
                  setActiveRegion(region);
                  setShowAllStates(false);
                }}
                className={`px-3.5 py-1.5 rounded-full text-xs font-semibold transition-colors ${
                  activeRegion === region
                    ? "bg-stone-900 text-white"
                    : "bg-white text-stone-600 border border-stone-200 hover:border-stone-400"
                }`}
              >
                {region}
              </button>
            ))}
          </div>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
          {visibleStates.map((st) => {
            const count = getStateCount(st.slug);
            return (
              <Link
                key={st.slug}
                href={`/states/${st.slug}`}
                className="group bg-white p-5 rounded-2xl border border-stone-200/80 hover:border-amber-500 hover:shadow-sm transition-all flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center justify-between gap-2">
                    <h3 className="font-serif font-bold text-lg text-stone-900 group-hover:text-amber-800 transition-colors">
                      {st.name}
                    </h3>
                    <span className="shrink-0 text-[11px] font-semibold px-2 py-0.5 rounded-full bg-amber-50 text-amber-900 border border-amber-200/60">
                      {count} {count === 1 ? "Hero" : "Heroes"}
                    </span>
                  </div>
                  <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                    {st.description}
                  </p>
                </div>

                <span className="text-xs font-semibold text-amber-800 mt-4 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                  Explore region →
                </span>
              </Link>
            );
          })}
        </div>

        {activeRegion === "All Regions" && filteredStates.length > 8 && (
          <div className="mt-8 text-center">
            <button
              onClick={() => setShowAllStates(!showAllStates)}
              className="px-6 py-2.5 rounded-full bg-white border border-stone-300 text-sm font-semibold text-stone-800 hover:border-amber-600 hover:text-amber-900 transition-colors shadow-sm"
            >
              {showAllStates
                ? "Show fewer states ↑"
                : `Show all ${filteredStates.length} States & Union Territories ↓`}
            </button>
          </div>
        )}
      </section>
    </div>
  );
}