import { states, fighters } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

export function generateStaticParams() {
  return states.map((state) => ({ slug: state.slug }));
}

export default async function StatePage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const state = states.find((s) => s.slug === slug);

  if (!state) return notFound();
  const stateFighters = fighters.filter((f) => f.state === state.slug);

  return (
    <div>
      <div className="mb-10 border-b border-stone-200 pb-6">
        <h1 className="text-4xl font-bold text-stone-900 font-serif">{state.name}</h1>
        <p className="text-stone-600 mt-2 text-lg">{state.description}</p>
      </div>

      <h2 className="text-2xl font-bold text-stone-800 mb-6">Freedom Fighters from {state.name}</h2>

      {stateFighters.length === 0 ? (
        <p className="text-stone-500 italic">We are currently gathering data for heroes from this region. Check back soon!</p>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          {stateFighters.map((fighter) => (
            <Link
              key={fighter.id}
              href={`/fighters/${fighter.slug}`}
              className="flex bg-white rounded-lg shadow-sm border border-stone-200 overflow-hidden hover:shadow-md transition"
            >
              <img src={fighter.image} alt={fighter.name} className="w-32 h-32 object-cover grayscale" />
              <div className="p-4 flex flex-col justify-center">
                <h3 className="font-bold text-xl text-stone-800">{fighter.name}</h3>
                <p className="text-sm text-stone-500 mt-1">{fighter.birth} - {fighter.death}</p>
                <p className="text-sm text-stone-600 mt-2">{fighter.shortBio}</p>
              </div>
            </Link>
          ))}
        </div>
      )}
    </div>
  );
}