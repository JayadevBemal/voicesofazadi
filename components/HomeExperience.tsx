"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import FighterImage from "@/components/FighterImage";

interface BookItem {
  title: string;
  author: string;
  type?: string;
  link: string;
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
  books?: BookItem[];
}

interface StateItem {
  name: string;
  slug: string;
  description: string;
}

const REGIONS: Record<string, string[]> = {
  All: [],
  North: ["delhi", "haryana", "himachal-pradesh", "jammu-and-kashmir", "punjab", "rajasthan", "uttar-pradesh", "uttarakhand"],
  South: ["andhra-pradesh", "karnataka", "kerala", "tamil-nadu", "telangana", "puducherry", "lakshadweep"],
  "East & NE": ["arunachal-pradesh", "assam", "bihar", "jharkhand", "manipur", "meghalaya", "mizoram", "nagaland", "odisha", "sikkim", "tripura", "west-bengal", "andaman-and-nicobar-islands"],
  "West & Central": ["chhattisgarh", "goa", "gujarat", "madhya-pradesh", "maharashtra", "dadra-and-nagar-haveli-and-daman-and-diu"],
};

// Verified portraits that render cleanly above the fold
const SPOTLIGHT_IDS = [1, 3, 12, 27, 38];
const CURATED_ICON_IDS = [1, 3, 12, 11, 9, 27, 21, 38];

const ERAS = [
  {
    period: "1757 – 1856",
    title: "Early Sparks & Warrior Queens",
    desc: "Princely and tribal leaders who defied the East India Company decades before 1857.",
    accent: "border-amber-700/30 bg-amber-50/60",
    sampleSlug: "velu-nachiyar",
  },
  {
    period: "1857 – 1859",
    title: "The First War of Independence",
    desc: "Sepoys, queens, and zamindars uniting across North and Central India in armed revolt.",
    accent: "border-red-800/25 bg-red-50/40",
    sampleSlug: "rani-lakshmibai",
  },
  {
    period: "1905 – 1934",
    title: "The Revolutionary Vanguard",
    desc: "Fearless youth organizations from Bengal to Punjab challenging empire through direct action.",
    accent: "border-stone-800/25 bg-stone-100/80",
    sampleSlug: "bhagat-singh",
  },
  {
    period: "1915 – 1947",
    title: "Satyagraha & Azad Hind",
    desc: "Nationwide civil disobedience, Swadeshi boycotts, and the Indian National Army.",
    accent: "border-emerald-800/25 bg-emerald-50/40",
    sampleSlug: "mahatma-gandhi",
  },
];

export default function HomeExperience({
  states,
  fighters,
}: {
  states: StateItem[];
  fighters: FighterItem[];
}) {
  const router = useRouter();
  const [spotlightIndex, setSpotlightIndex] = useState(0);
  const [heroQuery, setHeroQuery] = useState("");
  const [activeRegion, setActiveRegion] = useState("All");
  const [stateSearch, setStateSearch] = useState("");
  const [showAllStates, setShowAllStates] = useState(false);

  const spotlightFighters = useMemo(
    () =>
      SPOTLIGHT_IDS.map((id) => fighters.find((f) => f.id === id)).filter(
        Boolean
      ) as FighterItem[],
    [fighters]
  );

  const curatedIcons = useMemo(
    () =>
      CURATED_ICON_IDS.map((id) => fighters.find((f) => f.id === id)).filter(
        Boolean
      ) as FighterItem[],
    [fighters]
  );

  // Dynamically aggregate all books added across any fighter in lib/data.js
  const featuredBooks = useMemo(() => {
    const list: (BookItem & { fighterName: string; fighterSlug: string })[] = [];
    fighters.forEach((f) => {
      if (f.books && f.books.length > 0) {
        f.books.forEach((b) => {
          list.push({ ...b, fighterName: f.name, fighterSlug: f.slug });
        });
      }
    });
    return list.slice(0, 6);
  }, [fighters]);

  const activeHero = spotlightFighters[spotlightIndex] || fighters[0];

  const getStateName = (slug: string) =>
    states.find((s) => s.slug === slug)?.name || slug;

  const getFighterCount = (slug: string) =>
    fighters.filter((f) => f.state === slug).length;

  const filteredStates = useMemo(() => {
    return states.filter((st) => {
      const matchesRegion =
        activeRegion === "All" || REGIONS[activeRegion]?.includes(st.slug);
      const matchesSearch =
        st.name.toLowerCase().includes(stateSearch.toLowerCase()) ||
        st.description.toLowerCase().includes(stateSearch.toLowerCase());
      return matchesRegion && matchesSearch;
    });
  }, [states, activeRegion, stateSearch]);

  const visibleStates =
    activeRegion === "All" && !stateSearch && !showAllStates
      ? filteredStates.slice(0, 8)
      : filteredStates;

  // Quick instant search dropdown in Hero
  const heroSuggestions = useMemo(() => {
    if (!heroQuery.trim()) return [];
    const q = heroQuery.toLowerCase();
    return fighters
      .filter(
        (f) =>
          f.name.toLowerCase().includes(q) ||
          getStateName(f.state).toLowerCase().includes(q)
      )
      .slice(0, 5);
  }, [heroQuery, fighters]);

  return (
    <div>
      {/* 1. ASYMMETRIC EDITORIAL HERO */}
      <section className="relative border-b border-[#E6DFD3] bg-gradient-to-b from-[#EFE9DC]/70 via-[#F7F4EE] to-[#F7F4EE] pt-10 pb-16 sm:pt-14 sm:pb-20 px-4 sm:px-6">
        <div className="max-w-6xl mx-auto grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-center">
          {/* Left Column: Narrative + Instant Search */}
          <div className="lg:col-span-7 space-y-6">
            <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-[#FFFDF9] border border-[#E6DFD3] shadow-2xs">
              <span className="w-2 h-2 rounded-full bg-amber-600 animate-pulse" />
              <span className="text-[11px] font-bold uppercase tracking-[0.18em] text-stone-700">
                National Heritage Archive • 1757 – 1947
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-playfair)] text-4xl sm:text-6xl font-bold tracking-tight text-[#1C1917] leading-[1.08]">
              Untold Courage.{" "}
              <span className="text-[#B45309] italic font-normal">
                Immortal Voices.
              </span>
            </h1>

            <p className="text-base sm:text-lg text-stone-600 max-w-xl leading-relaxed">
              Journey across all {states.length} Indian states and union territories to discover the revolutionaries, warrior queens, tribal leaders, and writers who forged a free nation.
            </p>

            {/* Instant Search Bar */}
            <div className="relative max-w-lg pt-1">
              <div className="flex items-center bg-[#FFFDF9] border border-[#D8CFC0] focus-within:border-amber-700 rounded-2xl shadow-xs px-4 py-3 transition-colors">
                <span className="text-stone-400 mr-3 text-sm">🔍</span>
                <input
                  type="text"
                  value={heroQuery}
                  onChange={(e) => setHeroQuery(e.target.value)}
                  placeholder="Search a freedom fighter or state (e.g. Bhagat Singh, Kerala)..."
                  className="w-full bg-transparent text-sm text-stone-900 placeholder-stone-400 focus:outline-none"
                />
                {heroQuery && (
                  <button
                    onClick={() => setHeroQuery("")}
                    className="text-xs text-stone-400 hover:text-stone-700 ml-2"
                  >
                    ✕
                  </button>
                )}
              </div>

              {/* Instant Search Results Popover */}
              {heroSuggestions.length > 0 && (
                <div className="absolute left-0 right-0 mt-2 bg-[#FFFDF9] border border-[#E6DFD3] rounded-2xl shadow-xl z-30 overflow-hidden divide-y divide-stone-100">
                  {heroSuggestions.map((item) => (
                    <button
                      key={item.id}
                      onClick={() => router.push(`/fighters/${item.slug}`)}
                      className="w-full px-4 py-3 text-left hover:bg-amber-50/70 flex items-center justify-between transition-colors"
                    >
                      <div>
                        <p className="text-sm font-semibold text-stone-900">
                          {item.name}
                        </p>
                        <p className="text-xs text-stone-500">
                          {getStateName(item.state)} • {item.birth}–{item.death}
                        </p>
                      </div>
                      <span className="text-xs font-semibold text-amber-800">
                        View →
                      </span>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* CTAs & Stats */}
            <div className="flex flex-wrap items-center gap-4 pt-2">
              <Link
                href="/fighters"
                className="px-6 py-3 rounded-full bg-[#1C1917] text-[#FFFDF9] text-sm font-semibold hover:bg-amber-900 transition-colors shadow-xs"
              >
                Explore All {fighters.length} Heroes
              </Link>
              <a
                href="#states"
                className="px-6 py-3 rounded-full bg-[#FFFDF9] text-stone-800 border border-[#D8CFC0] text-sm font-semibold hover:border-amber-700 transition-colors"
              >
                Browse State Atlas ↓
              </a>
            </div>
          </div>

          {/* Right Column: Interactive Museum Spotlight Card */}
          {activeHero && (
            <div className="lg:col-span-5">
              <div className="bg-[#FFFDF9] rounded-3xl border border-[#E6DFD3] p-5 sm:p-6 shadow-md relative">
                <div className="flex items-center justify-between mb-4">
                  <span className="text-[11px] font-bold uppercase tracking-widest text-amber-800">
                    Featured Portrait • 0{spotlightIndex + 1} / 0{spotlightFighters.length}
                  </span>
                  <div className="flex items-center gap-1.5">
                    <button
                      onClick={() =>
                        setSpotlightIndex((prev) =>
                          prev === 0 ? spotlightFighters.length - 1 : prev - 1
                        )
                      }
                      aria-label="Previous hero"
                      className="w-8 h-8 rounded-full border border-[#E6DFD3] hover:bg-stone-100 flex items-center justify-center text-xs transition-colors"
                    >
                      ←
                    </button>
                    <button
                      onClick={() =>
                        setSpotlightIndex((prev) =>
                          prev === spotlightFighters.length - 1 ? 0 : prev + 1
                        )
                      }
                      aria-label="Next hero"
                      className="w-8 h-8 rounded-full border border-[#E6DFD3] hover:bg-stone-100 flex items-center justify-center text-xs transition-colors"
                    >
                      →
                    </button>
                  </div>
                </div>

                <Link href={`/fighters/${activeHero.slug}`} className="group block">
                  <div className="flex gap-5 items-center">
                    <div className="w-28 h-36 sm:w-32 sm:h-40 rounded-2xl overflow-hidden shrink-0 border-2 border-[#EFE8D8] bg-stone-100">
                      <FighterImage
                        src={activeHero.image}
                        alt={activeHero.name}
                        className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>
                    <div className="min-w-0 space-y-1.5">
                      <span className="inline-block px-2.5 py-0.5 rounded-full bg-amber-50 text-amber-900 text-[11px] font-semibold border border-amber-200/60">
                        {getStateName(activeHero.state)}
                      </span>
                      <h2 className="font-[family-name:var(--font-playfair)] text-2xl font-bold text-stone-900 group-hover:text-amber-800 transition-colors">
                        {activeHero.name}
                      </h2>
                      <p className="text-xs font-medium text-stone-500">
                        {activeHero.birth} – {activeHero.death}
                      </p>
                      <p className="text-xs text-stone-600 line-clamp-3 leading-relaxed pt-1">
                        {activeHero.shortBio}
                      </p>
                    </div>
                  </div>
                </Link>

                {/* Dots Indicator */}
                <div className="flex items-center justify-between mt-5 pt-4 border-t border-stone-100">
                  <div className="flex gap-1.5">
                    {spotlightFighters.map((f, idx) => (
                      <button
                        key={f.id}
                        onClick={() => setSpotlightIndex(idx)}
                        aria-label={`Show ${f.name}`}
                        className={`h-1.5 rounded-full transition-all ${
                          idx === spotlightIndex
                            ? "w-6 bg-amber-700"
                            : "w-1.5 bg-stone-300 hover:bg-stone-400"
                        }`}
                      />
                    ))}
                  </div>
                  <Link
                    href={`/fighters/${activeHero.slug}`}
                    className="text-xs font-semibold text-amber-800 hover:underline"
                  >
                    Read Full Story →
                  </Link>
                </div>
              </div>
            </div>
          )}
        </div>
      </section>

      {/* MAIN ARCHIVE BODY */}
      <div className="max-w-6xl mx-auto px-4 sm:px-6 py-16 space-y-24">
        {/* 2. CHAPTERS OF THE STRUGGLE (4 Historical Eras) */}
        <section>
          <div className="mb-8">
            <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
              Chronicles of Resistance
            </span>
            <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
              Four Eras of the Freedom Struggle
            </h2>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
            {ERAS.map((era, index) => (
              <Link
                key={era.period}
                href={`/fighters/${era.sampleSlug}`}
                className={`group rounded-2xl border p-6 transition-all hover:-translate-y-1 hover:shadow-md flex flex-col justify-between ${era.accent}`}
              >
                <div>
                  <div className="flex items-center justify-between text-xs font-bold text-stone-500">
                    <span>CHAPTER 0{index + 1}</span>
                    <span className="text-amber-900">{era.period}</span>
                  </div>
                  <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-stone-900 mt-3 group-hover:text-amber-900">
                    {era.title}
                  </h3>
                  <p className="text-xs text-stone-600 mt-2.5 leading-relaxed">
                    {era.desc}
                  </p>
                </div>
                <span className="mt-6 text-xs font-semibold text-stone-800 group-hover:text-amber-900 inline-flex items-center gap-1">
                  Meet a pioneer <span className="group-hover:translate-x-1 transition-transform">→</span>
                </span>
              </Link>
            ))}
          </div>
        </section>

        {/* 3. CURATED GALLERY OF ICONS */}
        <section>
          <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
            <div>
              <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
                Curated Gallery
              </span>
              <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
                Icons of Indian Independence
              </h2>
            </div>
            <Link
              href="/fighters"
              className="text-sm font-semibold text-amber-800 hover:text-amber-950 inline-flex items-center gap-1"
            >
              Browse complete directory ({fighters.length}) →
            </Link>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
            {curatedIcons.map((fighter) => (
              <Link
                key={fighter.id}
                href={`/fighters/${fighter.slug}`}
                className="group bg-[#FFFDF9] rounded-2xl border border-[#E6DFD3] overflow-hidden hover:border-amber-600/60 hover:shadow-lg transition-all flex flex-col"
              >
                <div className="h-64 w-full overflow-hidden bg-stone-100 relative">
                  <FighterImage
                    src={fighter.image}
                    alt={fighter.name}
                    className="w-full h-full object-cover object-top sepia-[15%] group-hover:sepia-0 group-hover:scale-105 transition-all duration-500"
                  />
                  <span className="absolute top-3 left-3 px-2.5 py-1 rounded-full bg-[#171412]/80 backdrop-blur-xs text-stone-100 text-[11px] font-medium">
                    {getStateName(fighter.state)}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-amber-800">
                      {fighter.birth} – {fighter.death}
                    </span>
                    <h3 className="font-[family-name:var(--font-playfair)] text-xl font-bold text-stone-900 mt-1 group-hover:text-amber-800 transition-colors">
                      {fighter.name}
                    </h3>
                    <p className="text-xs text-stone-600 mt-2 line-clamp-2 leading-relaxed">
                      {fighter.shortBio}
                    </p>
                  </div>

                  <div className="mt-4 pt-3 border-t border-stone-100 flex items-center justify-between text-xs font-semibold text-stone-700 group-hover:text-amber-800">
                    <span>Open Dossier</span>
                    <span className="group-hover:translate-x-1 transition-transform">→</span>
                  </div>
                </div>
              </Link>
            ))}
          </div>
        </section>

        {/* 4. INTERACTIVE STATE-BY-STATE ATLAS */}
        <section id="states" className="scroll-mt-24">
          <div className="bg-[#FFFDF9] rounded-3xl border border-[#E6DFD3] p-6 sm:p-10 shadow-xs">
            <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 mb-8">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
                  Geographic Index
                </span>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
                  Explore by State & Union Territory
                </h2>
                <p className="text-sm text-stone-600 mt-2 max-w-xl">
                  Every corner of India contributed to the freedom struggle. Select a region or search for a state to uncover its regional heroes.
                </p>
              </div>

              {/* State Quick Filter */}
              <input
                type="text"
                value={stateSearch}
                onChange={(e) => setStateSearch(e.target.value)}
                placeholder="Filter states..."
                className="w-full lg:w-64 px-4 py-2 rounded-xl bg-[#F7F4EE] border border-[#E6DFD3] text-sm focus:outline-none focus:border-amber-700"
              />
            </div>

            {/* Regional Pills */}
            <div className="flex flex-wrap gap-2 mb-8 pb-6 border-b border-stone-100">
              {Object.keys(REGIONS).map((region) => (
                <button
                  key={region}
                  onClick={() => {
                    setActiveRegion(region);
                    setShowAllStates(false);
                  }}
                  className={`px-4 py-1.5 rounded-full text-xs font-semibold transition-all ${
                    activeRegion === region
                      ? "bg-[#1C1917] text-white shadow-2xs"
                      : "bg-[#F7F4EE] text-stone-700 hover:bg-stone-200/70"
                  }`}
                >
                  {region}
                </button>
              ))}
            </div>

            {/* States Grid */}
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-4">
              {visibleStates.map((st, idx) => {
                const count = getFighterCount(st.slug);
                return (
                  <Link
                    key={st.slug}
                    href={`/states/${st.slug}`}
                    className="group p-5 rounded-2xl bg-[#F7F4EE]/60 hover:bg-amber-50/60 border border-[#E6DFD3] hover:border-amber-600/50 transition-all flex flex-col justify-between"
                  >
                    <div>
                      <div className="flex items-center justify-between text-[11px] font-bold text-stone-400 mb-2">
                        <span>{String(idx + 1).padStart(2, "0")}</span>
                        <span className="px-2 py-0.5 rounded-full bg-white text-amber-900 border border-[#E6DFD3]">
                          {count} {count === 1 ? "Hero" : "Heroes"}
                        </span>
                      </div>
                      <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-stone-900 group-hover:text-amber-900">
                        {st.name}
                      </h3>
                      <p className="text-xs text-stone-600 mt-1.5 line-clamp-2 leading-relaxed">
                        {st.description}
                      </p>
                    </div>
                    <span className="mt-4 text-xs font-semibold text-amber-800 inline-flex items-center gap-1 group-hover:translate-x-1 transition-transform">
                      Explore state →
                    </span>
                  </Link>
                );
              })}
            </div>

            {activeRegion === "All" && !stateSearch && filteredStates.length > 8 && (
              <div className="mt-8 text-center">
                <button
                  onClick={() => setShowAllStates(!showAllStates)}
                  className="px-6 py-2.5 rounded-full bg-[#1C1917] text-white text-xs font-semibold hover:bg-amber-900 transition-colors"
                >
                  {showAllStates
                    ? "Collapse State List ↑"
                    : `View All ${filteredStates.length} States & UTs ↓`}
                </button>
              </div>
            )}
          </div>
        </section>

        {/* 5. DYNAMIC FREEDOM READING ROOM (Auto-populates from fighter.books) */}
        {featuredBooks.length > 0 && (
          <section>
            <div className="flex flex-col sm:flex-row sm:items-end justify-between mb-8 gap-4">
              <div>
                <span className="text-xs font-bold uppercase tracking-[0.2em] text-amber-800">
                  The Reading Room
                </span>
                <h2 className="font-[family-name:var(--font-playfair)] text-2xl sm:text-4xl font-bold text-stone-900 mt-1">
                  Essential Books & Biographies
                </h2>
              </div>
              <span className="text-xs text-stone-500">
                Curated writings by and about India’s freedom fighters
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-3 gap-5">
              {featuredBooks.map((book, idx) => (
                <div
                  key={idx}
                  className="bg-[#FFFDF9] rounded-2xl border border-[#E6DFD3] p-6 flex flex-col justify-between hover:border-amber-600/50 transition-all"
                >
                  <div>
                    <div className="flex items-center justify-between gap-2 mb-3">
                      <span className="text-[10px] font-bold uppercase tracking-wider px-2.5 py-0.5 rounded bg-amber-100/80 text-amber-900">
                        {book.type || "Literature"}
                      </span>
                      <Link
                        href={`/fighters/${book.fighterSlug}`}
                        className="text-xs font-medium text-stone-500 hover:text-amber-800"
                      >
                        {book.fighterName}
                      </Link>
                    </div>
                    <h3 className="font-[family-name:var(--font-playfair)] text-lg font-bold text-stone-900 leading-snug">
                      “{book.title}”
                    </h3>
                    <p className="text-xs text-stone-500 mt-1.5">
                      Authored / Edited by {book.author}
                    </p>
                  </div>

                  <div className="mt-6 pt-4 border-t border-stone-100 flex items-center justify-between">
                    <a
                      href={book.link}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-xs font-semibold text-amber-800 hover:underline"
                    >
                      Explore Book ↗
                    </a>
                    <Link
                      href={`/fighters/${book.fighterSlug}`}
                      className="text-xs text-stone-500 hover:text-stone-800"
                    >
                      Fighter Profile →
                    </Link>
                  </div>
                </div>
              ))}
            </div>
          </section>
        )}
      </div>
    </div>
  );
}