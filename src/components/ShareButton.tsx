import { Share2 } from "lucide-react";

interface ShareButtonProps {
  onShare: () => void;
  copied: boolean;
}

export default function ShareButton({ onShare, copied }: ShareButtonProps) {
  return (
    <div className="relative ml-auto">
      <button
        onClick={onShare}
        className="flex items-center gap-1.5 px-3 py-2 rounded bg-gray-700 text-white hover:bg-gray-600 transition text-sm"
      >
        <Share2 className="w-4 h-4" />
        Share
      </button>
      {copied && (
        <span className="absolute -top-8 left-1/2 -translate-x-1/2 whitespace-nowrap px-2 py-1 bg-gray-800 text-xs text-green-400 rounded">
          Link copied!
        </span>
      )}
    </div>
  );
}
