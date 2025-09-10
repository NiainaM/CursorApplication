"use client";

import { useEffect, useMemo, useState } from "react";
import type { Food, Nutrients } from "./foods";
import Search from "./components/Search";
import Aliment from "./components/Aliment";
import NutrientsTable from "./components/NutrientsTable";
import NutrientsChart from "./components/NutrientsChart";

function scaleNutrients(per100g: Nutrients, grams: number): Nutrients {
  const factor = grams / 100;
  const scaled: any = {};
  for (const key of Object.keys(per100g) as (keyof Nutrients)[]) {
    scaled[key] = parseFloat((per100g[key] * factor).toFixed(2));
  }
  return scaled as Nutrients;
}

export default function Home() {
  const [foods, setFoods] = useState<Food[] | null>(null);
  const [query, setQuery] = useState("");
  const [pendingFood, setPendingFood] = useState<Food | null>(null);
  const [validatedFood, setValidatedFood] = useState<Food | null>(null);
  const [grams, setGrams] = useState<number>(100);

  useEffect(() => {
    if (!query.trim()) return;
    let cancelled = false;
    (async () => {
      const mod = await import("./foods");
      const data = mod.seedFoods();
      if (!cancelled) setFoods(data);
    })();
    return () => {
      cancelled = true;
    };
  }, [query]);

  // Light theme only; no dark mode toggle

  const results = useMemo(() => {
    if (!query.trim() || !foods) return [];
    const q = query.toLowerCase();
    return foods.filter((f) => f.name.toLowerCase().includes(q)).slice(0, 20);
  }, [foods, query]);

  const message = validatedFood
    ? `Food selected: ${validatedFood.name}`
    : "You must search for food using the search bar above";

  const scaled = validatedFood
    ? scaleNutrients(validatedFood.per100g, grams)
    : null;

  return (
    <div className="font-sans min-h-screen p-8 sm:p-16 bg-white text-gray-900">
      <div className="max-w-3xl mx-auto flex flex-col gap-6">
        <h1 className="text-2xl font-semibold">Food nutrition finder</h1>

        <Search
          query={query}
          onQueryChange={(v) => {
            setQuery(v);
            setPendingFood(null);
          }}
          pendingFood={pendingFood}
          onPick={setPendingFood}
          onValidate={() => setValidatedFood(pendingFood)}
          results={results}
          loading={!foods && !!query.trim()}
        />

        <Aliment
          validatedFood={validatedFood}
          message={message}
          grams={grams}
          onGramsChange={setGrams}
        />

        <NutrientsTable
          grams={grams}
          scaled={scaled}
          per100g={validatedFood?.per100g ?? null}
        />
        <NutrientsChart grams={grams} scaled={scaled} />
      </div>
    </div>
  );
}
