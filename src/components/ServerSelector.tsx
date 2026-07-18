import type { VideoServer } from "@/utils/serverUrl";
import { serverLabels } from "@/utils/serverUrl";

interface ServerSelectorProps {
  value: VideoServer;
  onChange: (server: VideoServer) => void;
}

export default function ServerSelector({ value, onChange }: ServerSelectorProps) {
  return (
    <select
      value={value}
      onChange={(e) => onChange(e.target.value as VideoServer)}
      className="px-3 py-2 rounded bg-gray-700 text-white border-none cursor-pointer text-sm"
    >
      {(Object.keys(serverLabels) as VideoServer[]).map((s) => (
        <option key={s} value={s}>
          {serverLabels[s]}
        </option>
      ))}
    </select>
  );
}
