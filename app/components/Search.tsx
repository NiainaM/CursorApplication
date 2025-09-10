"use client";

import type { Food } from "../foods";

type SearchProps = {
  query: string;
  onQueryChange: (value: string) => void;
  pendingFood: Food | null;
  onPick: (food: Food) => void;
  onValidate: () => void;
  results: Food[];
  loading: boolean;
};

export default function Search({
  query,
  onQueryChange,
  pendingFood,
  onPick,
  onValidate,
  results,
  loading,
}: SearchProps) {
  return (
    <div className="flex flex-col gap-3">
      <label className="text-sm font-medium">Search food</label>
      <div className="flex gap-2">
        <input
          value={query}
          onChange={(e) => onQueryChange(e.target.value)}
          placeholder="Type a food name..."
          className="w-full border rounded px-3 py-2 text-sm bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-gray-300"
        />
        <button
          disabled={!pendingFood}
          onClick={onValidate}
          className={`px-3 py-2 rounded text-sm border ${pendingFood ? "bg-blue-600 hover:bg-blue-700 text-white border-blue-600" : "bg-gray-300 text-gray-600 border-gray-300 cursor-not-allowed dark:bg-neutral-700 dark:text-gray-400 dark:border-neutral-700"}`}
        >
          Validate
        </button>
      </div>

      {query.trim() && (
        <div className="border rounded divide-y bg-white border-gray-300 divide-gray-200">
          {results.map((food) => (
            <button
              key={food.name}
              onClick={() => onPick(food)}
              className={`w-full text-left px-3 py-2 text-sm text-gray-800 hover:bg-gray-50 ${pendingFood?.name === food.name ? "bg-blue-50" : ""}`}
            >
              {food.name}
            </button>
          ))}
          {!loading && results.length === 0 && (
            <div className="px-3 py-2 text-sm text-[var(--foreground)]/80">No results</div>
          )}
          {loading && (
            <div className="px-3 py-2 text-sm text-[var(--foreground)]/80">Loading foods…</div>
          )}
        </div>
      )}
    </div>
  );
}
