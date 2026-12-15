type Props = {
  label: string;
  variant?: "solid" | "ghost";
  onClick?: () => void;
};

function SurfaceButton({ label, variant = "solid", onClick }: Props) {
  const styles =
    variant === "solid"
      ? "bg-white/10 border-white/20 hover:bg-white/15"
      : "bg-transparent border-white/20 hover:border-white/40";

  return (
    <button
      type="button"
      onClick={onClick}
      className={`pointer-events-auto rounded-full border px-4 py-2 text-sm font-medium text-sand transition ${styles}`}
    >
      {label}
    </button>
  );
}

export default SurfaceButton;
