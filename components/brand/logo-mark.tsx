export function LogoMark({ className }: { className?: string }) {
  return (
    <svg
      className={className}
      viewBox="0 0 44 52"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      aria-hidden
    >
      <defs>
        <linearGradient id="aa-a-gradient" x1="0" y1="0" x2="44" y2="52" gradientUnits="userSpaceOnUse">
          <stop stopColor="#1a4a8c" />
          <stop offset="1" stopColor="#9bc530" />
        </linearGradient>
      </defs>
      <path
        fill="url(#aa-a-gradient)"
        d="M22 2 40 46h-8.2L28.8 36H15.2L10.2 46H2L22 2Zm-4.2 26h8.4L22 14.5 17.8 28Z"
      />
    </svg>
  );
}
