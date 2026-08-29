export default function Experience() {
  return (
    <section className="py-24 border-b border-subtle">
      <div className="grid grid-cols-1 md:grid-cols-12 gap-12 md:gap-8">
        
        {/* Experience Column */}
        <div className="md:col-span-6 md:pr-8">
          <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium mb-12">
            Experience
          </h3>
          
          <div className="mb-16 group">
            <div className="flex justify-between items-baseline mb-3">
              <h4 className="font-serif text-3xl text-foreground group-hover:text-accent transition-colors duration-300">
                Hindustan Aeronautics Limited
              </h4>
              <span className="text-sm font-sans uppercase tracking-wider text-muted">2024</span>
            </div>
            <p className="text-sm md:text-base font-sans uppercase tracking-widest text-muted mb-6">
              Software Engineering Intern
            </p>
            <p className="text-base md:text-lg font-sans text-muted leading-relaxed mb-4">
              Developed responsive frontend components for HAL's internal Intranet Web Portal. 
              Refactored legacy UI modules to follow enterprise branding standards, improving 
              consistency and accessibility for 100+ internal users across departmental workflows.
            </p>
          </div>

          <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium mb-12 mt-24">
            Education
          </h3>

          <div className="mb-8 group">
            <div className="flex justify-between items-baseline mb-3">
              <h4 className="font-serif text-2xl md:text-3xl text-foreground group-hover:text-accent transition-colors duration-300">
                NIET, Noida
              </h4>
              <span className="text-sm font-sans uppercase tracking-wider text-muted">2022—2026</span>
            </div>
            <p className="text-base md:text-lg font-sans text-muted leading-relaxed">
              Bachelor of Technology in Computer Science and Engineering.<br />
              CGPA: 8.31/10
            </p>
          </div>
        </div>

        {/* Leadership & Achievements Column */}
        <div className="md:col-span-5 md:col-start-8">
          <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium mb-12">
            Leadership & Achievements
          </h3>

          <div className="space-y-12">
            <div className="group">
              <h4 className="font-serif text-2xl md:text-3xl text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                Microsoft Code Without Barriers
              </h4>
              <p className="text-sm font-sans uppercase tracking-wider text-muted mb-4">Mentee • 2025</p>
              <p className="text-base md:text-lg font-sans text-muted leading-relaxed">
                Selected for a competitive Microsoft mentorship program focused on professional development and technical proficiency.
              </p>
            </div>

            <div className="group">
              <h4 className="font-serif text-2xl md:text-3xl text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                Kho-Kho Club, NIET
              </h4>
              <p className="text-sm font-sans uppercase tracking-wider text-muted mb-4">Vice President • 2024–2025</p>
              <p className="text-base md:text-lg font-sans text-muted leading-relaxed">
                Organized team training and match strategy, achieving multiple podium finishes across inter-college tournaments.
              </p>
            </div>

            <div className="group">
              <h4 className="font-serif text-2xl md:text-3xl text-foreground mb-2 group-hover:text-accent transition-colors duration-300">
                Codess.Cafe
              </h4>
              <p className="text-sm font-sans uppercase tracking-wider text-muted mb-4">Mentee • 2023</p>
              <p className="text-base md:text-lg font-sans text-muted leading-relaxed">
                Selected among the Top 1% of 7,000+ applicants nationally for high-intensity technical training and mentorship.
              </p>
            </div>
          </div>
        </div>

      </div>
    </section>
  );
}
