import { TitleCard } from "@/components/title-card";
import { Movie } from "@/types/movie";

interface ContentRowProps {
  title: string;
  items: Movie[];
  isTopTen?: boolean;
}

export function ContentRow({ title, items, isTopTen = false }: ContentRowProps) {
  const visibleItems = items.filter((item) => Boolean(item.poster_path || item.backdrop_path)).slice(0, 12);

  return (
    <section className="space-y-4 px-4 py-2 md:px-8">
      <div className="flex flex-wrap items-end justify-between gap-2">
        <h2 className="text-xl font-bold text-white md:text-2xl">{title}</h2>
      </div>

      <div className="grid grid-cols-2 gap-4 md:grid-cols-3 lg:grid-cols-4">
        {visibleItems.map((item, index) => (
          <TitleCard
            key={item.id}
            item={item}
            rankBadge={isTopTen ? index + 1 : undefined}
          />
        ))}
      </div>
    </section>
  );
}
