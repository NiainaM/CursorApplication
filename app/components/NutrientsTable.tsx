"use client";

import type { Nutrients, Food } from "../foods";

type NutrientsTableProps = {
  grams: number;
  scaled: Nutrients | null;
  per100g: Nutrients | null;
};

export default function NutrientsTable({ grams, scaled, per100g }: NutrientsTableProps) {
  if (!scaled || !per100g) return null;
  return (
    <div className="mt-4">
      <h2 className="text-lg font-semibold mb-2">Nutritional information for {grams} g</h2>
      <div className="overflow-x-auto border rounded bg-white border-gray-300">
        <table className="min-w-full text-sm text-gray-900">
          <thead className="bg-gray-100 text-gray-800">
            <tr>
              <th className="text-left px-3 py-2">Nutrient</th>
              <th className="text-left px-3 py-2">Amount</th>
              <th className="text-left px-3 py-2">Per 100 g</th>
            </tr>
          </thead>
          <tbody>
            {Object.keys(scaled).map((key) => (
              <tr key={key} className="odd:bg-white even:bg-gray-50">
                <td className="px-3 py-2 capitalize text-gray-900">{key.replace(/([A-Z])/g, " $1").toLowerCase()}</td>
                <td className="px-3 py-2">{(scaled as any)[key as keyof Nutrients]}</td>
                <td className="px-3 py-2 text-gray-700">{(per100g as any)[key as keyof Nutrients]}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
