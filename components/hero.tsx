"use client"

import { ArrowRight, Github, Linkedin, Mail } from "lucide-react"
import Image from "next/image"

export default function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center px-4 sm:px-6 lg:px-8 pt-20 pb-20">
      <div className="max-w-4xl mx-auto text-center animate-fade-in-up">
        <div className="mb-8 flex justify-center">
          <div className="relative w-32 h-32 sm:w-40 sm:h-40 rounded-full overflow-hidden border-4 border-primary/30 shadow-lg hover:shadow-primary/50 transition-shadow duration-300">
            <Image
              src="/profile.jpg"
              alt="Vigneshwaran - AI & Data Science Engineer"
              fill
              className="object-cover"
              priority
            />
          </div>
        </div>

        <div className="mb-6 inline-block">
          <span className="px-4 py-2 bg-primary/10 text-primary rounded-full text-sm font-medium">
            Welcome to my portfolio
          </span>
        </div>

        <h1 className="text-5xl sm:text-6xl lg:text-7xl font-bold mb-6 text-balance">
          AI & Data Science{" "}
          <span className="bg-gradient-to-r from-primary to-accent bg-clip-text text-transparent">Engineer</span>
        </h1>

        <p className="text-lg sm:text-xl text-muted-foreground mb-8 max-w-2xl mx-auto text-balance">
          Passionate about building intelligent systems and crafting beautiful web experiences. Currently an engineering
          student at DSCET, specializing in AI and Data Science.
        </p>

        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-12">
          <a
            href="#projects"
            className="px-8 py-3 bg-primary text-primary-foreground rounded-lg font-medium hover:shadow-lg hover:shadow-primary/50 transition-all duration-200 flex items-center justify-center gap-2 group"
          >
            View My Work
            <ArrowRight size={20} className="group-hover:translate-x-1 transition-transform" />
          </a>
          <a
            href="#contact"
            className="px-8 py-3 border border-border rounded-lg font-medium hover:bg-muted transition-colors duration-200"
          >
            Get in Touch
          </a>
        </div>

        {/* Social Links */}
        <div className="flex justify-center gap-6">
          <a
            href="https://github.com"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200"
            aria-label="GitHub"
          >
            <Github size={24} />
          </a>
          <a
            href="https://linkedin.com/in/vigneshwaran5442"
            target="_blank"
            rel="noopener noreferrer"
            className="p-3 bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200"
            aria-label="LinkedIn"
          >
            <Linkedin size={24} />
          </a>
          <a
            href="mailto:vigneshwaran.r.college@gmail.com"
            className="p-3 bg-muted hover:bg-primary hover:text-primary-foreground rounded-lg transition-all duration-200"
            aria-label="Email"
          >
            <Mail size={24} />
          </a>
        </div>
      </div>
    </section>
  )
}
