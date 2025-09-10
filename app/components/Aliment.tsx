"use client";

import type { Food, Nutrients } from "../foods";

type AlimentProps = {
  validatedFood: Food | null;
  message: string;
  grams: number;
  onGramsChange: (g: number) => void;
};

export default function Aliment({ validatedFood, message, grams, onGramsChange }: AlimentProps) {
  return (
    <>
      <div className="text-sm">
        {validatedFood ? (
          <span className="text-green-700 font-medium dark:text-green-400">{message}</span>
        ) : (
          <span className="text-gray-600 dark:text-gray-300">{message}</span>
        )}
      </div>

      {validatedFood && (
        <div className="flex flex-col gap-3">
          <label className="text-sm font-medium">Enter weight (grams)</label>
          <input
            type="number"
            min={1}
            value={grams}
            onChange={(e) => onGramsChange(Math.max(1, Number(e.target.value) || 0))}
            className="w-40 border rounded px-3 py-2 text-sm bg-white text-gray-900 placeholder:text-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 border-gray-300"
          />
        </div>
      )}
    </>
  );
}
