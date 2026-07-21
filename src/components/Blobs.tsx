export default function Blobs() {
  return (
    <div className="pointer-events-none absolute inset-0 -z-10 overflow-hidden">
      <div className="absolute -left-24 top-10 h-72 w-72 rounded-full bg-primary/30 blur-3xl animate-blob" />
      <div className="absolute right-0 top-40 h-80 w-80 rounded-full bg-accent/25 blur-3xl animate-blob [animation-delay:3s]" />
      <div className="absolute bottom-0 left-1/3 h-72 w-72 rounded-full bg-secondary/25 blur-3xl animate-blob [animation-delay:6s]" />
    </div>
  );
}
