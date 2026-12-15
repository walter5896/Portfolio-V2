// A lightweight, accessible fallback for lazily loaded routes.
export default function RouteLoading({ chapter = false }: { chapter?: boolean }) {
  return (
    <div
      className={`${chapter ? "min-h-[50vh] bg-transparent text-purple-200" : "min-h-[70vh] bg-[#100f15] text-[#d7b98a]"} grid place-items-center px-6 py-12`}
      role="status"
    >
      <div className="flex items-center gap-3 text-sm">
        <span
          aria-hidden="true"
          className="size-5 rounded-full border-2 border-current border-r-transparent motion-safe:animate-spin"
        />
        <span>{chapter ? "Loading chapter…" : "Loading page…"}</span>
      </div>
    </div>
  );
}
