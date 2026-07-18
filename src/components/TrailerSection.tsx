interface TrailerSectionProps {
  trailer: { key: string } | null;
  show: boolean;
  onToggle: () => void;
}

export default function TrailerSection({ trailer, show, onToggle }: TrailerSectionProps) {
  if (!trailer) return null;

  return (
    <div className="mb-10">
      <button
        onClick={onToggle}
        className="flex items-center gap-2 text-2xl font-semibold mb-4 hover:text-gray-300 transition"
      >
        <span className="text-sm">{show ? "▼" : "▶"}</span>
        Trailer
      </button>
      {show && (
        <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900">
          <iframe
            src={`https://www.youtube.com/embed/${trailer.key}`}
            width="100%"
            height="100%"
            frameBorder="0"
            allowFullScreen
            allow="fullscreen"
            className="w-full h-full"
          />
        </div>
      )}
    </div>
  );
}
