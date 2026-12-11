import Container from "../layout/Container";

// Grey page background used by both dashboards (matches the hi-fi design)
export default function DashboardShell({ children }) {
  return (
    <div className="min-h-full bg-slate-100 py-8">
      <Container className="flex flex-col gap-6">{children}</Container>
    </div>
  );
}
