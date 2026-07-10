interface WarningTagListProps {
  tags: string[];
}

export default function WarningTagList({ tags }: WarningTagListProps) {
  return (
    <div>
      <p className="text-xs font-bold text-stone-500 uppercase tracking-widest mb-2">
        ⚠️ 다음 구매 경고
      </p>
      <div className="flex flex-wrap gap-1.5">
        {tags.map((tag) => (
          <span
            key={tag}
            className="px-2 py-1 bg-amber-100 text-amber-800 text-xs font-medium rounded-full border border-amber-300"
          >
            {tag}
          </span>
        ))}
      </div>
    </div>
  );
}
