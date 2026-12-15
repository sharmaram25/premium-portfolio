function LoaderOverlay() {
  return (
    <div className="absolute inset-0 z-30 flex items-center justify-center bg-ink/90">
      <div className="h-12 w-12 animate-spin rounded-full border-2 border-sand/30 border-t-accent" aria-label="Loading" />
    </div>
  );
}

export default LoaderOverlay;
