"use client";

import type { Nutrients } from "../foods";

type NutrientsChartProps = {
  grams: number;
  scaled: Nutrients | null;
};

export default function NutrientsChart({ grams, scaled }: NutrientsChartProps) {
  if (!scaled) return null;

  const data = [
    { key: "calories", label: "Calories (kcal)", value: scaled.calories, color: "#2563eb" },
    { key: "protein", label: "Protein (g)", value: scaled.protein, color: "#16a34a" },
    { key: "carbohydrates", label: "Carbs (g)", value: scaled.carbohydrates, color: "#ca8a04" },
    { key: "fat", label: "Fat (g)", value: scaled.fat, color: "#dc2626" },
  ];

  const max = Math.max(...data.map(d => d.value)) || 1;
  const width = 640; // extra width to avoid clipping
  const leftLabelWidth = 140;
  const leftPadding = 10;
  const rightPadding = 48; // keep room for value text
  const barHeight = 24;
  const gap = 12;
  const height = data.length * (barHeight + gap) + 8;
  const barX = leftLabelWidth + leftPadding;
  const maxBarWidth = width - barX - rightPadding;

  return (
    <div className="mt-6">
      <h2 className="text-lg font-semibold mb-2">Macronutrients chart for {grams} g</h2>
      <div className="border rounded p-4 bg-white border-gray-300">
        <svg viewBox={`0 0 ${width} ${height}`} className="w-full h-auto">
          {data.map((d, i) => {
            const y = i * (barHeight + gap);
            const w = Math.max(2, (d.value / max) * maxBarWidth);
            const valueX = Math.min(barX + w + 8, width - rightPadding);
            return (
              <g key={d.key} transform={`translate(0, ${y})`}>
                <text x={0} y={barHeight / 2} dominantBaseline="middle" className="text-[12px]" fill="#111827">
                  {d.label}
                </text>
                <rect x={barX} y={0} width={maxBarWidth} height={barHeight} rx={4} fill="#f3f4f6" />
                <rect x={barX} y={0} width={w} height={barHeight} fill={d.color} rx={4} />
                <text x={valueX} y={barHeight / 2} dominantBaseline="middle" className="text-[12px]" fill="#111827">
                  {d.value.toFixed(2)}
                </text>
              </g>
            );
          })}
        </svg>
      </div>
    </div>
  );
}
