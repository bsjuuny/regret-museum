interface SelectableChipProps {
  label: string;
  selected: boolean;
  onClick: () => void;
}

export default function SelectableChip({ label, selected, onClick }: SelectableChipProps) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`px-3 py-2 rounded-full border text-sm font-medium transition-all ${
        selected
          ? 'bg-stone-800 text-amber-100 border-stone-800'
          : 'bg-white text-stone-600 border-stone-300 hover:border-stone-500 hover:bg-stone-50'
      }`}
    >
      {selected ? '✓ ' : ''}{label}
    </button>
  );
}
