type Props = {
  label: string;
  active?: boolean;
  onClick?: () => void;
};

function Chip({ label, active = false, onClick }: Props) {
  return (
    <button
      type="button"
      onClick={onClick}
      className={`rounded-full border px-3 py-1 text-xs uppercase tracking-[0.2em] transition ${
        active
          ? "border-accent bg-accent/10 text-accent"
          : "border-white/10 bg-white/5 text-mist hover:border-white/30"
      }`}
    >
      {label}
    </button>
  );
}

export default Chip;
