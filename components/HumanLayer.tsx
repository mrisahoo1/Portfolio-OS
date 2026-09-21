import { Flag, Gamepad2, Goal, Hammer } from "lucide-react";
const items = [
  {
    title: "Football",
    body: "State-level player. Real Madrid fan.",
    icon: Goal,
  },
  {
    title: "F1",
    body: "Race weekends, strategy and split-second decisions.",
    icon: Flag,
  },
  {
    title: "Gaming",
    body: "CS2 and Valorant. Always one more round.",
    icon: Gamepad2,
  },
  {
    title: "Builder mode",
    body: "New tools, weekend demos and ideas made tangible.",
    icon: Hammer,
  },
];
export function HumanLayer() {
  return (
    <section id="human-layer" className="container-premium py-12">
      <div className="border-y border-white/10 py-8">
        <h2 className="text-xl font-medium tracking-tight">
          Outside the model weights.
        </h2>
        <div className="mt-6 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
          {items.map(({ title, body, icon: Icon }) => (
            <article key={title}>
              <div className="flex items-center gap-2 text-cyan-100">
                <Icon className="h-4 w-4" />
                <h3 className="text-sm font-medium">{title}</h3>
              </div>
              <p className="mt-2 text-sm leading-6 text-slate-400">{body}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
