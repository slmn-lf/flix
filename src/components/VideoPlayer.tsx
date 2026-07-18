interface VideoPlayerProps {
  serverUrl: string;
  iframeKey?: string;
}

export default function VideoPlayer({ serverUrl, iframeKey }: VideoPlayerProps) {
  return (
    <div className="w-full aspect-video rounded-lg overflow-hidden bg-gray-900 shadow-2xl">
      {serverUrl ? (
        <iframe
          key={iframeKey}
          src={serverUrl}
          width="100%"
          height="100%"
          frameBorder="0"
          allowFullScreen
          allow="fullscreen"
          className="w-full h-full"
        />
      ) : (
        <div className="flex items-center justify-center w-full h-full text-gray-400">
          No video available
        </div>
      )}
    </div>
  );
}
