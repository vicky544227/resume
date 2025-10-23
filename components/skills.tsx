export default function Skills() {
  const skillCategories = [
    {
      title: "Web Development",
      skills: ["HTML5 & CSS3", "JavaScript", "Responsive Design", "DOM Manipulation"],
    },
    {
      title: "Programming Languages",
      skills: ["Python", "C", "Java (Basic)", "SQL"],
    },
    {
      title: "AI & Data Science",
      skills: ["Machine Learning Basics", "Data Preprocessing", "Pattern Recognition", "Data Analytics"],
    },
    {
      title: "Tools & Technologies",
      skills: ["VS Code", "GitHub", "Google Colab", "Jupyter Notebook"],
    },
    {
      title: "Databases",
      skills: ["MySQL", "Relational Databases", "SQL Queries", "Data Management"],
    },
    {
      title: "Soft Skills",
      skills: ["Problem Solving", "Team Collaboration", "Communication", "Time Management"],
    },
  ]

  return (
    <section id="skills" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Skills & Expertise</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {skillCategories.map((category, index) => (
            <div
              key={index}
              className="p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all duration-200 animate-fade-in-up"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold mb-4 text-primary">{category.title}</h3>
              <ul className="space-y-2">
                {category.skills.map((skill, skillIndex) => (
                  <li key={skillIndex} className="flex items-center gap-2 text-muted-foreground">
                    <span className="w-2 h-2 bg-accent rounded-full"></span>
                    {skill}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
