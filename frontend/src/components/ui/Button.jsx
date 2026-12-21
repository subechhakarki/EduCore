const variants = {
  primary: "bg-brand-600 text-white hover:bg-brand-700",
  outline: "border border-brand-600 bg-white text-brand-600 hover:bg-brand-50",
  ghost: "text-brand-600 hover:bg-brand-50",
  light: "bg-white text-brand-700 hover:bg-brand-50",
  danger: "bg-red-600 text-white hover:bg-red-700",
};

export default function Button({
  as: Component = "button",
  variant = "primary",
  className = "",
  type,
  children,
  ...props
}) {
  return (
    <Component
      type={Component === "button" ? type ?? "button" : type}
      className={`inline-flex min-h-10 items-center justify-center gap-2 rounded-md px-4
text-[0.9375rem] font-semibold whitespace-nowrap transition-colors disabled:cursor-not-allowed
disabled:opacity-60 ${variants[variant] ?? variants.primary} ${className}`}
      {...props}
    >
      {children}
    </Component>
  );
}
