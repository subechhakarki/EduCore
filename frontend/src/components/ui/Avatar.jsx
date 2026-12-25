function initials(name = "") {
  return name
    .split(" ")
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part[0].toUpperCase())
    .join("");
}

const sizes = {
  sm: "h-8 w-8 text-xs",
  md: "h-9 w-9 text-xs",
  lg: "h-12 w-12 text-base",
  xl: "h-20 w-20 text-xl",
};

// Profile picture, or the user's initials when they have none (admins)
export default function Avatar({ name, src, size = "md", className = "" }) {
  const sizeClass = sizes[size] ?? sizes.md;
  if (src) {
    return (
      <img
        src={src}
        alt=""
        className={`${sizeClass} shrink-0 rounded-full object-cover ${className}`}
      />
    );
  }
  return (
    <span
      className={`grid ${sizeClass} shrink-0 place-items-center rounded-full bg-brand-100 font-bold text-brand-700 ${className}`}
    >
      {initials(name)}
    </span>
  );
}
