import { motion } from 'motion/react';
import { GraduationCap, BookOpen } from 'lucide-react';

export const Education = () => {
  return (
    <section id="education" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Education</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-lg shadow-accent/50" />
        </div>

        <div className="max-w-4xl mx-auto">
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            className="relative pl-8 border-l-2 border-accent/30 pb-12"
          >
            <div className="absolute -left-[9px] top-0 w-4 h-4 bg-accent rounded-full border-4 border-background" />
            <div className="bg-card/50 border border-white/5 p-8 rounded-3xl backdrop-blur-sm">
              <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
                <div className="flex items-center gap-4">
                  <div className="p-3 bg-accent/10 rounded-xl">
                    <GraduationCap className="w-6 h-6 text-accent" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold text-text-primary">Bachelor’s Degree in Software Engineering</h3>
                    <p className="text-accent font-medium">Your University Name</p>
                  </div>
                </div>
                <span className="px-4 py-1 bg-accent/10 text-accent text-sm font-bold rounded-full border border-accent/20">
                  Expected Graduation: 2026
                </span>
              </div>

              <div className="space-y-4">
                <div className="flex items-center gap-2 text-text-primary font-semibold mb-2">
                  <BookOpen className="w-4 h-4 text-accent" />
                  Relevant Coursework
                </div>
                <div className="flex flex-wrap gap-3">
                  {["Data Structures", "Database Systems", "Cloud Computing", "Software Engineering Principles"].map((course) => (
                    <span key={course} className="px-3 py-1 bg-white/5 text-text-muted text-sm rounded-lg border border-white/10">
                      {course}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
