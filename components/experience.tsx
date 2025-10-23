export default function Experience() {
  const experiences = [
    {
      title: "Student Intern",
      company: "HCL GUVI",
      location: "Chennai, Tamil Nadu",
      period: "August 2025 – Present",
      description:
        "Engaged in a 3-month learning and training program focused on software development and AI. Gaining practical exposure to web technologies, programming logic, and professional development practices.",
      highlights: ["Web Technologies", "Programming Logic", "Software Development", "AI Fundamentals"],
    },
  ]

  return (
    <section id="experience" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Experience</h2>

        <div className="space-y-8">
          {experiences.map((exp, index) => (
            <div
              key={index}
              className="p-8 bg-card rounded-lg border border-border hover:border-primary transition-all duration-200 animate-fade-in-up"
            >
              <div className="flex flex-col md:flex-row md:items-start md:justify-between mb-4">
                <div>
                  <h3 className="text-2xl font-bold text-primary">{exp.title}</h3>
                  <p className="text-lg font-medium text-muted-foreground">{exp.company}</p>
                  <p className="text-sm text-muted-foreground">{exp.location}</p>
                </div>
                <span className="text-sm font-medium text-accent mt-2 md:mt-0">{exp.period}</span>
              </div>

              <p className="text-muted-foreground mb-4 leading-relaxed">{exp.description}</p>

              <div className="flex flex-wrap gap-2">
                {exp.highlights.map((highlight, hIndex) => (
                  <span key={hIndex} className="px-3 py-1 bg-primary/10 text-primary text-sm rounded-full">
                    {highlight}
                  </span>
                ))}
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
