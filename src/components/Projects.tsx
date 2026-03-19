import { motion } from 'motion/react';
import { ExternalLink, Github, Layers, Smartphone } from 'lucide-react';

const projects = [
  {
    title: "Job Portal for Technicians",
    description: "A web-based platform that connects skilled technicians with clients. The system includes authentication, role-based access control, job posting features, and a dynamic dashboard.",
    tech: ["Laravel", "MySQL", "JavaScript", "Bootstrap"],
    features: ["User registration and login", "Admin dashboard", "Job posting and application system", "Secure authentication"],
    icon: <Layers className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1507238691740-187a5b1d37b8?q=80&w=800&h=450&auto=format&fit=crop",
    color: "from-accent/20 to-card/20"
  },
  {
    title: "Exam Past Papers Subscription App",
    status: "In Progress",
    description: "A mobile application that provides access to past examination papers through a subscription-based model.",
    tech: ["React Native", "Laravel API", "MySQL"],
    features: ["Subscription system", "Secure user authentication", "RESTful API integration", "Payment integration (planned)"],
    icon: <Smartphone className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1512941937669-90a1b58e7e9c?q=80&w=800&h=450&auto=format&fit=crop",
    color: "from-accent/20 to-card/20"
  }
];

export const Projects = () => {
  return (
    <section id="projects" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Featured Projects</h2>
            <p className="text-text-muted max-w-xl">
              A selection of my recent work, focusing on scalable backend systems and user-centric mobile applications.
            </p>
          </div>
          <div className="flex gap-4">
            <div className="w-12 h-1 bg-accent rounded-full shadow-lg shadow-accent/50" />
          </div>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          {projects.map((project, index) => (
            <motion.div
              key={project.title}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="group relative"
            >
              <div className={`absolute inset-0 bg-gradient-to-br ${project.color} blur-3xl opacity-0 group-hover:opacity-100 transition-opacity duration-500`} />
              <div className="relative bg-card border border-white/10 rounded-3xl overflow-hidden flex flex-col hover:border-accent/30 transition-all h-full">
                <div className="relative h-64 overflow-hidden">
                  <img 
                    src={project.image} 
                    alt={project.title} 
                    className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700"
                    referrerPolicy="no-referrer"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-card via-transparent to-transparent opacity-60" />
                  <div className="absolute top-4 left-4 p-3 bg-accent/90 backdrop-blur-md rounded-xl text-white shadow-lg">
                    {project.icon}
                  </div>
                  {project.status && (
                    <span className="absolute top-4 right-4 px-3 py-1 bg-accent text-white text-xs font-bold rounded-full shadow-lg uppercase tracking-wider">
                      {project.status}
                    </span>
                  )}
                </div>

                <div className="p-8 flex-grow flex flex-col">
                  <h3 className="text-2xl font-bold text-text-primary mb-4 group-hover:text-accent transition-colors">
                    {project.title}
                  </h3>
                  <p className="text-text-muted mb-6 flex-grow">
                    {project.description}
                  </p>

                  <div className="space-y-4 mb-8">
                    <h4 className="text-sm font-bold text-text-primary uppercase tracking-widest">Key Features</h4>
                    <ul className="grid grid-cols-1 sm:grid-cols-2 gap-2">
                      {project.features.map((feature) => (
                        <li key={feature} className="text-sm text-text-muted flex items-center gap-2">
                          <div className="w-1 h-1 bg-accent rounded-full" />
                          {feature}
                        </li>
                      ))}
                    </ul>
                  </div>

                  <div className="flex flex-wrap gap-2 mb-8">
                    {project.tech.map((t) => (
                      <span key={t} className="px-3 py-1 bg-white/5 text-text-muted text-xs rounded-lg border border-white/10">
                        {t}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center gap-4 pt-6 border-t border-white/5">
                    <button className="flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent transition-colors">
                      <Github className="w-4 h-4" />
                      Source Code
                    </button>
                    <button className="flex items-center gap-2 text-sm font-semibold text-text-primary hover:text-accent transition-colors">
                      <ExternalLink className="w-4 h-4" />
                      Live Demo
                    </button>
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
