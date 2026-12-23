import { useEffect, useRef, useState, type ReactNode } from "react";
import { ChevronLeft, ChevronRight } from "lucide-react";

/** A sideways-scrolling row that shows arrows and a fade when more is off-screen. */
export function Rail({ label, children }: { label: string; children: ReactNode }) {
  const ref = useRef<HTMLUListElement>(null);
  const [more, setMore] = useState({ left: false, right: false });

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const update = () =>
      setMore({
        left: el.scrollLeft > 4,
        right: el.scrollLeft + el.clientWidth < el.scrollWidth - 4,
      });
    update();
    el.addEventListener("scroll", update, { passive: true });
    window.addEventListener("resize", update);
    return () => {
      el.removeEventListener("scroll", update);
      window.removeEventListener("resize", update);
    };
  }, []);

  const move = (dir: 1 | -1) => {
    const el = ref.current;
    el?.scrollBy({ left: dir * el.clientWidth * 0.8, behavior: "smooth" });
  };

  const arrow =
    "glass absolute top-1/2 z-10 flex size-11 -translate-y-1/2 items-center justify-center rounded-full transition hover:scale-110";

  return (
    <div className="relative -mx-5 sm:-mx-10">
      <ul
        ref={ref}
        className="no-scrollbar flex snap-x gap-4 overflow-x-auto px-5 py-3 sm:px-10"
      >
        {children}
      </ul>
      {more.left && (
        <>
          <div className="pointer-events-none absolute inset-y-0 left-0 w-20 bg-linear-to-r from-background to-transparent" />
          <button
            type="button"
            onClick={() => move(-1)}
            aria-label={`Scroll ${label} back`}
            className={`${arrow} left-2 sm:left-4`}
          >
            <ChevronLeft className="size-6" />
          </button>
        </>
      )}
      {more.right && (
        <>
          <div className="pointer-events-none absolute inset-y-0 right-0 w-20 bg-linear-to-l from-background to-transparent" />
          <button
            type="button"
            onClick={() => move(1)}
            aria-label={`Scroll ${label} forward`}
            className={`${arrow} right-2 sm:right-4`}
          >
            <ChevronRight className="animate-nudge size-6" />
          </button>
        </>
      )}
    </div>
  );
}
