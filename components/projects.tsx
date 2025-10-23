"use client"

import { ExternalLink, Github } from "lucide-react"

export default function Projects() {
  const projects = [
    {
      title: "AI-Powered Data Analysis Tool",
      description:
        "A machine learning application for analyzing and visualizing complex datasets with predictive modeling capabilities.",
      tags: ["Python", "Machine Learning", "Data Science", "Visualization"],
      link: "#",
      github: "#",
    },
    {
      title: "Responsive Web Portfolio",
      description:
        "A modern, fully responsive portfolio website showcasing projects and skills with smooth animations and dark mode support.",
      tags: ["HTML5", "CSS3", "JavaScript", "Responsive Design"],
      link: "#",
      github: "#",
    },
    {
      title: "Database Management System",
      description:
        "A comprehensive MySQL-based system for managing relational data with optimized queries and efficient data handling.",
      tags: ["MySQL", "Database Design", "SQL", "Data Management"],
      link: "#",
      github: "#",
    },
    {
      title: "Web Scraping Application",
      description:
        "An automated tool for extracting and processing data from web sources with data cleaning and analysis features.",
      tags: ["Python", "Web Scraping", "Data Processing", "Automation"],
      link: "#",
      github: "#",
    },
    {
      title: "Interactive Dashboard",
      description:
        "A dynamic dashboard for real-time data visualization and analytics with interactive charts and filters.",
      tags: ["JavaScript", "Data Visualization", "Frontend", "UI/UX"],
      link: "#",
      github: "#",
    },
    {
      title: "Algorithm Optimization Study",
      description:
        "Research and implementation of various data structure algorithms with performance analysis and optimization techniques.",
      tags: ["Algorithms", "Data Structures", "C", "Optimization"],
      link: "#",
      github: "#",
    },
  ]

  return (
    <section id="projects" className="py-20 px-4 sm:px-6 lg:px-8">
      <div className="max-w-6xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">Featured Projects</h2>

        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-6">
          {projects.map((project, index) => (
            <div
              key={index}
              className="group p-6 bg-card rounded-lg border border-border hover:border-primary hover:shadow-lg transition-all duration-200 animate-fade-in-up flex flex-col"
              style={{ animationDelay: `${index * 100}ms` }}
            >
              <h3 className="text-xl font-bold mb-2 group-hover:text-primary transition-colors">{project.title}</h3>
              <p className="text-muted-foreground mb-4 flex-grow">{project.description}</p>

              <div className="flex flex-wrap gap-2 mb-4">
                {project.tags.map((tag, tagIndex) => (
                  <span key={tagIndex} className="px-2 py-1 bg-primary/10 text-primary text-xs rounded-full">
                    {tag}
                  </span>
                ))}
              </div>

              <div className="flex gap-3 pt-4 border-t border-border">
                <a
                  href={project.link}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 bg-primary text-primary-foreground rounded hover:shadow-lg transition-all duration-200 text-sm font-medium"
                >
                  <ExternalLink size={16} />
                  View
                </a>
                <a
                  href={project.github}
                  className="flex-1 flex items-center justify-center gap-2 px-3 py-2 border border-border rounded hover:bg-muted transition-colors duration-200 text-sm font-medium"
                >
                  <Github size={16} />
                  Code
                </a>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  )
}
