// app/states/page.tsx
import { states } from "@/lib/data";
import Link from "next/link";

export default function StatesIndex() {
  return (
    <div>
      <div className="mb-10 border-b border-stone-200 pb-6">
        <h1 className="text-4xl font-bold text-stone-900 font-serif">All States</h1>
        <p className="text-stone-600 mt-2 text-lg">Select a state to discover the heroes who rose from its soil.</p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {states.map((state) => (
          <Link 
            key={state.slug} 
            href={`/states/${state.slug}`}
            className="block p-6 bg-white rounded-lg shadow-sm border border-stone-200 hover:border-amber-500 hover:shadow-md transition group"
          >
            <h3 className="text-2xl font-bold text-stone-800 group-hover:text-amber-700 transition">
              {state.name}
            </h3>
            <p className="text-sm text-stone-500 mt-3 leading-relaxed">{state.description}</p>
            <p className="text-amber-700 text-sm font-medium mt-4 group-hover:underline">View Heroes &rarr;</p>
          </Link>
        ))}
      </div>
    </div>
  );
}