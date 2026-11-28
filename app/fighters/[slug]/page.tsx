import { fighters, states } from "@/lib/data";
import Link from "next/link";
import { notFound } from "next/navigation";

// Tells Next.js all slugs upfront — enables static pre-rendering
export function generateStaticParams() {
  return fighters.map((fighter) => ({ slug: fighter.slug }));
}

// Async component — safely awaits params without Suspense warnings
export default async function FighterPage({ params }: { params: Promise<{ slug: string }> }) {
  const { slug } = await params;
  const fighter = fighters.find((f) => f.slug === slug);

  if (!fighter) return notFound();
  const state = states.find((s) => s.slug === fighter.state);

  return (
    <div className="max-w-4xl mx-auto">
      <Link href={`/states/${fighter.state}`} className="text-amber-700 hover:underline text-sm mb-4 inline-block">
        &larr; Back to {state?.name}
      </Link>

      <div className="bg-white p-8 rounded-lg shadow-sm border border-stone-200">
        <div className="flex flex-col md:flex-row gap-8">
          <div className="md:w-1/3">
            <img src={fighter.image} alt={fighter.name} className="w-full rounded-lg shadow-md grayscale" />
            <div className="mt-4 text-center">
              <p className="text-stone-500 text-sm">{fighter.birth} – {fighter.death}</p>
              <div className="flex flex-wrap gap-2 justify-center mt-3">
                {fighter.tags.map((tag) => (
                  <span key={tag} className="bg-stone-100 text-stone-600 text-xs px-2 py-1 rounded-full">{tag}</span>
                ))}
              </div>
            </div>
          </div>

          <div className="md:w-2/3">
            <h1 className="text-4xl font-bold text-stone-900 font-serif mb-2">{fighter.name}</h1>
            <p className="text-lg text-amber-700 font-medium mb-6">{fighter.shortBio}</p>
            <div className="prose prose-stone max-w-none">
              <h2 className="text-2xl font-bold text-stone-800 mt-6 mb-3 font-serif">Biography</h2>
              <p className="text-stone-700 leading-relaxed text-lg">{fighter.fullBio}</p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}