import Container from "../layout/Container";
import { stats } from "../../data/courses";

export default function Stats() {
  return (
    <section className="border-b border-slate-200 bg-white">
      <Container className="grid grid-cols-2 gap-y-4 py-5 md:grid-cols-4">
        {stats.map((stat) => (
          <div key={stat.label} className="text-center">
            <p className="text-2xl font-extrabold">{stat.value}</p>
            <p className="text-[0.78125rem] text-slate-500">{stat.label}</p>
          </div>
        ))}
      </Container>
    </section>
  );
}
