export default function Container({ children, className = "" }) {
  return (
    <div className={`mx-auto w-full max-w-6xl min-[1800px]:max-w-[80rem] min-[2400px]:max-w-[90rem] px-4 sm:px-6 ${className}`}>
      {children}
    </div>
  );
}
