export default function Card({ children, className = "" }) {
  return (
    <div className={`overflow-hidden rounded-lg bg-white shadow-sm ${className}`}>
      {children}
    </div>
  );
}
