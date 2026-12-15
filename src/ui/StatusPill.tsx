type Props = {
  label: string;
};

function StatusPill({ label }: Props) {
  return (
    <span className="pointer-events-auto inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-xs uppercase tracking-[0.2em] text-mist">
      <span className="h-2 w-2 animate-pulse rounded-full bg-accent" />
      {label}
    </span>
  );
}

export default StatusPill;
