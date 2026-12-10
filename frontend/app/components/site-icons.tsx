export function ArrowRight() {
  return (
    <svg aria-hidden="true" viewBox="0 0 20 20" fill="none" className="size-4">
      <path
        d="M4.25 10h11.5m-4.75-4.75L15.75 10 11 14.75"
        stroke="currentColor"
        strokeWidth="1.7"
        strokeLinecap="round"
        strokeLinejoin="round"
      />
    </svg>
  );
}

export function BrandMark({ light = false }: { light?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={`grid size-9 place-items-center rounded-xl ${
        light ? "bg-white text-primary" : "bg-primary text-white"
      }`}
    >
      <svg viewBox="0 0 24 24" fill="none" className="size-5">
        <path
          d="M5 16.5 9.3 7l2.7 6 2.7-6 4.3 9.5M7.1 12h9.8"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
        />
      </svg>
    </span>
  );
}
