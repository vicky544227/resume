import Image from "next/image"

export default function About() {
  return (
    <section id="about" className="py-20 px-4 sm:px-6 lg:px-8 bg-muted/30">
      <div className="max-w-4xl mx-auto">
        <h2 className="text-4xl font-bold mb-12 text-center">About Me</h2>

        <div className="grid md:grid-cols-2 gap-12 items-center">
          <div className="flex justify-center md:order-2 animate-slide-in-right">
            <div className="relative w-64 h-80 rounded-lg overflow-hidden border-2 border-primary/20 shadow-lg hover:shadow-primary/30 transition-shadow duration-300">
              <Image src="/profile.jpg" alt="Vigneshwaran - Professional Portrait" fill className="object-cover" />
            </div>
          </div>

          <div className="space-y-6 animate-slide-in-left md:order-1">
            <p className="text-lg text-muted-foreground leading-relaxed">
              I'm a motivated and detail-oriented engineering student specializing in Artificial Intelligence and Data
              Science at Dhanalakshmi Srinivasan College of Engineering and Technology in Chennai.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              My passion lies at the intersection of technology and innovation. I'm committed to developing intelligent
              systems and efficient software solutions that solve real-world problems.
            </p>
            <p className="text-lg text-muted-foreground leading-relaxed">
              Currently, I'm interning at HCL GUVI, gaining practical exposure to web technologies, programming logic,
              and professional development practices.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4 md:col-span-2">
            <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors duration-200">
              <div className="text-3xl font-bold text-primary mb-2">2024</div>
              <p className="text-sm text-muted-foreground">Started B.E. in AI & Data Science</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors duration-200">
              <div className="text-3xl font-bold text-primary mb-2">5+</div>
              <p className="text-sm text-muted-foreground">Technical Skills Mastered</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors duration-200">
              <div className="text-3xl font-bold text-primary mb-2">Chennai</div>
              <p className="text-sm text-muted-foreground">Based in Tamil Nadu, India</p>
            </div>
            <div className="p-6 bg-card rounded-lg border border-border hover:border-primary transition-colors duration-200">
              <div className="text-3xl font-bold text-primary mb-2">∞</div>
              <p className="text-sm text-muted-foreground">Continuous Learner</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
