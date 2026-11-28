"use client";

import { useState, useMemo } from "react";
import Link from "next/link";
import { fighters, states } from "@/lib/data";

export default function FightersPage() {
  const [search, setSearch] = useState("");
  const [selectedState, setSelectedState] = useState("all");
  const [selectedTag, setSelectedTag] = useState("all");

  const popularTags = useMemo(() => {
    const counts: Record<string, number> = {};
    fighters.forEach((f) =>
      f.tags.forEach((t) => {
        counts[t] = (counts[t] || 0) + 1;
      })
    );
    return Object.entries(counts)
      .sort((a, b) => b[1] - a[1])
      .slice(0, 8)
      .map(([tag]) => tag);
  }, []);

  const filteredFighters = useMemo(() => {
    return fighters.filter((fighter) => {
      const matchesSearch =
        fighter.name.toLowerCase().includes(search.toLowerCase()) ||
        fighter.shortBio.toLowerCase().includes(search.toLowerCase());
      const matchesState =
        selectedState === "all" || fighter.state === selectedState;
      const matchesTag =
        selectedTag === "all" || fighter.tags.includes(selectedTag);

      return matchesSearch && matchesState && matchesTag;
    });
  }, [search, selectedState, selectedTag]);

  const getStateName = (slug: string) =>
    states.find((s) => s.slug === slug)?.name || slug;

  return (
    <div className="min-h-screen bg-[#FAF8F5] text-stone-900 py-12 px-4 sm:px-6">
      <div className="max-w-6xl mx-auto">
        <div className="mb-10">
          <span className="text-xs uppercase tracking-widest text-amber-800 font-bold">
            National Archive
          </span>
          <h1 className="text-3xl sm:text-5xl font-serif font-bold text-stone-900 mt-2">
            Freedom Fighters of India
          </h1>
          <p className="text-stone-600 mt-3 max-w-2xl text-base sm:text-lg">
            Browse revolutionaries, social reformers, and unsung heroes from every state and union territory who shaped India’s struggle for independence.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-4 sm:p-6 rounded-2xl border border-stone-200/80 shadow-sm mb-8 space-y-4">
          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search by name or movement..."
              className="sm:col-span-2 px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 placeholder-stone-400 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
            />

            <select
              value={selectedState}
              onChange={(e) => setSelectedState(e.target.value)}
              className="px-4 py-2.5 rounded-xl border border-stone-200 bg-stone-50 text-stone-900 focus:outline-none focus:border-amber-600 focus:bg-white transition-colors"
            >
              <option value="all">All States & UTs ({states.length})</option>
              {[...states]
                .sort((a, b) => a.name.localeCompare(b.name))
                .map((st) => (
                  <option key={st.slug} value={st.slug}>
                    {st.name}
                  </option>
                ))}
            </select>
          </div>

          <div className="flex flex-wrap items-center gap-2 pt-1">
            <button
              onClick={() => setSelectedTag("all")}
              className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                selectedTag === "all"
                  ? "bg-amber-800 text-white"
                  : "bg-stone-100 text-stone-600 hover:bg-stone-200"
              }`}
            >
              All ({fighters.length})
            </button>
            {popularTags.map((tag) => (
              <button
                key={tag}
                onClick={() => setSelectedTag(tag === selectedTag ? "all" : tag)}
                className={`px-3 py-1 rounded-full text-xs font-medium transition-colors ${
                  selectedTag === tag
                    ? "bg-amber-800 text-white"
                    : "bg-stone-100 text-stone-600 hover:bg-stone-200"
                }`}
              >
                #{tag}
              </button>
            ))}
          </div>
        </div>

        <p className="text-sm text-stone-500 mb-6">
          Showing <span className="font-semibold text-stone-800">{filteredFighters.length}</span> freedom fighters
        </p>

        {filteredFighters.length === 0 ? (
          <div className="text-center py-16 bg-white rounded-2xl border border-stone-200">
            <p className="text-stone-600 font-medium">No freedom fighters matched your filters.</p>
            <button
              onClick={() => {
                setSearch("");
                setSelectedState("all");
                setSelectedTag("all");
              }}
              className="mt-3 text-sm text-amber-800 font-semibold hover:underline"
            >
              Reset filters
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredFighters.map((fighter) => (
              <Link
                key={fighter.id}
                href={`/fighters/${fighter.slug}`}
                className="group bg-white rounded-2xl border border-stone-200/80 overflow-hidden hover:border-amber-400 hover:shadow-md transition-all flex flex-col"
              >
                <div className="h-56 w-full overflow-hidden bg-stone-100 relative">
                  <img
                    src={fighter.image}
                    alt={fighter.name}
                    onError={(e) => {
                      e.currentTarget.src = `https://ui-avatars.com/api/?name=${encodeURIComponent(
                        fighter.name
                      )}&size=400&background=fef3c7&color=92400e&bold=true`;
                    }}
                    className="w-full h-full object-cover object-top group-hover:scale-105 transition-transform duration-500"
                  />
                  <span className="absolute top-3 right-3 px-2.5 py-1 rounded-full bg-stone-900/75 backdrop-blur-sm text-white text-[11px] font-medium">
                    {getStateName(fighter.state)}
                  </span>
                </div>

                <div className="p-5 flex-1 flex flex-col justify-between">
                  <div>
                    <span className="text-xs font-semibold text-amber-800">
                      {fighter.birth} – {fighter.death}
                    </span>
                    <h2 className="text-xl font-serif font-bold text-stone-900 mt-1 group-hover:text-amber-800 transition-colors">
                      {fighter.name}
                    </h2>
                    <p className="text-sm text-stone-600 mt-2 line-clamp-2">
                      {fighter.shortBio}
                    </p>
                  </div>

                  <div className="flex flex-wrap gap-1.5 mt-4 pt-3 border-t border-stone-100">
                    {fighter.tags.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className="text-[11px] px-2 py-0.5 rounded bg-stone-100 text-stone-600"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>
                </div>
              </Link>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}