export function BackgroundBlobs() {
  return (
    <div
      aria-hidden
      className="pointer-events-none fixed inset-0 -z-10 overflow-hidden"
    >
      <div className="absolute -top-32 -left-24 h-[32rem] w-[32rem] rounded-full bg-amber/25 blur-[110px]" />
      <div className="absolute top-1/3 -right-32 h-[36rem] w-[36rem] rounded-full bg-sage/25 blur-[120px]" />
      <div className="absolute bottom-0 left-1/4 h-[28rem] w-[28rem] rounded-full bg-rust/15 blur-[110px]" />
      <div className="absolute bottom-1/4 -right-10 h-72 w-72 rounded-full bg-amber-soft/60 blur-[90px]" />
    </div>
  );
}
