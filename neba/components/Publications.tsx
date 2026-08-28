export default function Publications() {
  const publications = [
    {
      title: "Career Prediction System using Machine Learning",
      authors: "Aditya Dwivedi, Faiz Khan, Mayank Raj Singh, Neba Fatima, Aditya Kumar Singh",
      publisher: "Taylor & Francis",
      doi: "10.1201/9781003616252-19",
      url: "https://www.taylorfrancis.com/chapters/edit/10.1201/9781003616252-19/career-prediction-system-using-machine-learning-aditya-dwivedi-faiz-khan-mayank-raj-singh-neba-fatima-aditya-kumar-singh",
      year: "2024",
    }
  ];

  return (
    <section className="py-24 border-b border-subtle">
      <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-4">
        <h3 className="text-sm font-sans uppercase tracking-[0.2em] text-muted font-medium">
          Publications & Research
        </h3>
        <p className="text-base font-sans text-muted max-w-sm md:text-right">
          Academic contributions and published research papers.
        </p>
      </div>

      <div className="border-t border-subtle">
        {publications.map((item, index) => (
          <a
            key={index}
            href={item.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group block py-10 border-b border-subtle hover:bg-neutral-100/50 transition-colors duration-300 -mx-6 px-6 md:-mx-12 md:px-12"
          >
            <div className="grid grid-cols-1 md:grid-cols-12 gap-6">
              <div className="md:col-span-8 flex flex-col justify-center">
                <h4 className="font-serif text-3xl text-foreground group-hover:text-accent group-hover:translate-x-2 transition-all duration-300 mb-3">
                  {item.title}
                </h4>
                <p className="text-base font-sans text-muted leading-relaxed max-w-3xl">
                  {item.authors}
                </p>
              </div>
              
              <div className="md:col-span-3 flex flex-col justify-center">
                <span className="text-base font-sans text-muted">
                  {item.publisher}
                </span>
                <span className="text-sm font-sans text-muted mt-1 uppercase tracking-widest">
                  DOI: {item.doi}
                </span>
              </div>
              
              <div className="md:col-span-1 flex flex-col justify-center md:text-right">
                <div className="flex items-center md:justify-end gap-2 text-sm font-sans uppercase tracking-wider text-muted group-hover:text-accent transition-colors">
                  <span>View</span>
                  <svg width="14" height="14" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" className="group-hover:translate-x-1 group-hover:-translate-y-1 transition-transform duration-300">
                    <path d="M7 17l9.2-9.2M17 17V7H7"/>
                  </svg>
                </div>
              </div>
            </div>
          </a>
        ))}
      </div>
    </section>
  );
}
