import { getPosterUrl } from "@/utils/image";

interface CastMember {
  id: number;
  name: string;
  profile_path: string | null;
  character: string;
}

interface CastListProps {
  members: CastMember[];
}

export default function CastList({ members }: CastListProps) {
  if (members.length === 0) return null;

  return (
    <div className="mb-10">
      <h2 className="text-2xl font-semibold mb-4">Cast</h2>
      <div className="flex overflow-x-auto gap-4 pb-2 snap-x snap-mandatory [-ms-overflow-style:none] [scrollbar-width:none] [&::-webkit-scrollbar]:hidden">
        {members.map((member) => (
          <div key={member.id} className="snap-start shrink-0 w-32 bg-gray-900 rounded-lg overflow-hidden">
            <div className="aspect-[2/3] bg-gray-800">
              <img
                src={getPosterUrl(member.profile_path, "small")}
                alt={member.name}
                className="w-full h-full object-cover"
                loading="lazy"
              />
            </div>
            <div className="p-2">
              <p className="text-sm font-medium truncate">{member.name}</p>
              <p className="text-xs text-gray-400 truncate">{member.character}</p>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}
