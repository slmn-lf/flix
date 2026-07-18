import type { Season } from "@/types/tv";

interface SeasonSelectorProps {
  seasons: Season[];
  value: number;
  onChange: (season: number) => void;
}

export default function SeasonSelector({ seasons, value, onChange }: SeasonSelectorProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(Number(e.target.value))}
      className="px-3 py-2 rounded bg-gray-700 text-white border-none cursor-pointer text-sm"
    >
      {seasons
        .filter((s) => s.season_number > 0)
        .map((s) => (
          <option key={s.id} value={s.season_number}>
            {s.name}
          </option>
        ))}
    </select>
  );
}
