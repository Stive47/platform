import { motion } from 'motion/react';

const skills = [
  {
    category: "Programming Languages",
    items: ["PHP", "JavaScript", "Python", "SQL"]
  },
  {
    category: "Frameworks & Technologies",
    items: ["Laravel", "React Native", "React", "Node.js", "Git & GitHub"]
  },
  {
    category: "Databases",
    items: ["MySQL", "SQL Server"]
  },
  {
    category: "Concepts",
    items: ["RESTful APIs", "Database Design", "Cloud Computing Fundamentals", "Authentication & Authorization"]
  }
];

export const Skills = () => {
  return (
    <section id="skills" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Technical Skills</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-lg shadow-accent/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {skills.map((skillGroup, index) => (
            <motion.div
              key={skillGroup.category}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="p-8 bg-card/40 border border-white/5 rounded-3xl hover:bg-card/60 transition-all group hover:border-accent/30"
            >
              <h3 className="text-accent font-mono text-sm uppercase tracking-wider mb-6 font-bold">
                {skillGroup.category}
              </h3>
              <ul className="space-y-3">
                {skillGroup.items.map((skill) => (
                  <li key={skill} className="text-text-muted flex items-center gap-2 group-hover:text-text-primary transition-colors">
                    <div className="w-1.5 h-1.5 bg-accent rounded-full opacity-50 group-hover:opacity-100 transition-opacity" />
                    {skill}
                  </li>
                ))}
              </ul>
            </motion.div>
          ))}
        </div>

        <div className="mt-20 p-8 bg-accent/5 border border-accent/20 rounded-3xl text-center backdrop-blur-sm">
          <h3 className="text-text-primary font-semibold mb-4">📈 What I’m Currently Mastering</h3>
          <div className="flex flex-wrap justify-center gap-4">
            {["Microservices Architecture", "DevOps & CI/CD Pipelines", "Advanced React Patterns", "Cloud-Native Deployment"].map((item) => (
              <span key={item} className="px-4 py-2 bg-accent/10 text-accent text-sm rounded-full border border-accent/20">
                {item}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
};
