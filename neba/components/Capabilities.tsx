export default function Capabilities() {
  const capabilities = [
    {
      id: "01",
      title: "Backend & Systems",
      description:
        "Developing scalable APIs and backend architectures using Java (Spring Boot) and Python (Flask). Focused on session management, real-time WebSockets, and database integration.",
    },
    {
      id: "02",
      title: "Frontend & UI Refactoring",
      description:
        "Crafting accessible, responsive web interfaces using modern HTML, CSS (Flexbox), and JavaScript. Experienced in translating enterprise branding standards into maintainable UI components.",
    },
    {
      id: "03",
      title: "Computer Vision & AI",
      description:
        "Building real-time tracking and processing systems using OpenCV, MediaPipe, and NumPy. Focused on performance optimization and modular software architecture in data-heavy pipelines.",
    },
  ];

  return (
    <section className="py-24 border-b border-subtle">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        <div className="md:col-span-4">
          <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium sticky top-8">
            Technical Focus
          </h3>
        </div>

        <div className="md:col-span-8 grid gap-16 md:gap-24">
          {capabilities.map((cap) => (
            <div key={cap.id} className="group flex flex-col md:flex-row gap-6 md:gap-12">
              <span className="font-serif text-2xl md:text-3xl text-muted group-hover:text-accent transition-colors duration-500">
                {cap.id}
              </span>
              <div>
                <h4 className="font-serif text-3xl md:text-4xl text-foreground mb-4 md:mb-6">
                  {cap.title}
                </h4>
                <p className="text-lg md:text-xl leading-relaxed text-muted max-w-2xl font-sans">
                  {cap.description}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
