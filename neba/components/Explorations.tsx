export default function Explorations() {
  const explorations = [
    {
      title: "Authentication State Study",
      description: "Implementing secure JWT flows and session management.",
      type: "Architecture",
      year: "2026",
    },
    {
      title: "Real-time Data Sync",
      description: "Exploring WebSockets for bi-directional client-server communication.",
      type: "Network",
      year: "2025",
    },
    {
      title: "Algorithm Implementations",
      description: "A collection of optimized graph and tree traversal algorithms.",
      type: "Computer Science",
      year: "2025",
    },
  ];

  return (
    <section className="py-24 border-b border-subtle">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <h3 className="text-xs font-sans uppercase tracking-[0.2em] text-muted font-medium">
          Selected Explorations
        </h3>
        <p className="text-sm font-sans text-muted max-w-sm md:text-right">
          A collection of technical studies, architectural experiments, and ongoing learning.
        </p>
      </div>

      <div className="border-t border-subtle">
        {explorations.map((item, index) => (
          <div
            key={index}
            className="group grid grid-cols-1 md:grid-cols-12 gap-4 py-8 border-b border-subtle hover:bg-neutral-100/50 transition-colors cursor-pointer -mx-6 px-6 md:-mx-12 md:px-12"
          >
            <div className="md:col-span-4 flex flex-col justify-center">
              <h4 className="font-serif text-2xl text-foreground group-hover:text-accent transition-colors">
                {item.title}
              </h4>
            </div>
            <div className="md:col-span-5 flex flex-col justify-center">
              <p className="text-sm font-sans text-muted">
                {item.description}
              </p>
            </div>
            <div className="md:col-span-2 flex flex-col justify-center">
              <span className="text-xs font-sans uppercase tracking-wider text-muted">
                {item.type}
              </span>
            </div>
            <div className="md:col-span-1 flex flex-col justify-center md:text-right">
              <span className="text-xs font-sans uppercase tracking-wider text-muted">
                {item.year}
              </span>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
}
