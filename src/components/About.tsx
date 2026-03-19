import { motion } from 'motion/react';
import { User, Code2, Database, Cloud } from 'lucide-react';

export const About = () => {
  return (
    <section id="about" className="py-24 bg-background relative overflow-hidden">
      <div className="container mx-auto px-6">
        <div className="flex flex-col md:flex-row gap-16 items-center">
          <motion.div
            className="w-full md:w-1/2"
            initial={{ opacity: 0, x: -50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="relative group">
              <div className="absolute -inset-4 bg-accent/20 blur-2xl rounded-full group-hover:bg-accent/30 transition-all" />
              <div className="relative bg-card border border-white/10 p-8 rounded-3xl">
                <div className="flex items-center gap-4 mb-8">
                  <div className="p-3 bg-accent/10 rounded-xl">
                    <User className="w-6 h-6 text-accent" />
                  </div>
                  <h3 className="text-2xl font-bold text-text-primary">About Me</h3>
                </div>

                <div className="flex flex-col sm:flex-row gap-8 items-center mb-8">
                  <div className="w-32 h-32 rounded-2xl overflow-hidden border-2 border-accent/50 flex-shrink-0 shadow-xl shadow-accent/10">
                    <img
                      src="assets\images\profile.png"
                      alt="Bendeke Sire Stive"
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>
                  <p className="text-text-muted leading-relaxed">
                    I am a versatile Full Stack Developer with a passion for building comprehensive digital solutions. I specialize in creating seamless user experiences integrated with robust, scalable backend architectures.
                  </p>
                </div>

                <p className="text-text-muted leading-relaxed">
                  With deep expertise in the Laravel ecosystem and React Native, I bridge the gap between complex server-side logic and intuitive client-side interfaces. My approach focuses on security, performance, and maintainable code across the entire stack.
                </p>
              </div>
            </div>
          </motion.div>

          <motion.div
            className="w-full md:w-1/2 grid grid-cols-1 sm:grid-cols-2 gap-6"
            initial={{ opacity: 0, x: 50 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.8 }}
          >
            <div className="p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-accent/50 transition-colors group">
              <Code2 className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-text-primary font-semibold mb-2">Full Stack Mastery</h4>
              <p className="text-sm text-text-muted text-balance">Expertise in both frontend and backend development cycles.</p>
            </div>
            <div className="p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-accent/50 transition-colors group">
              <Database className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-text-primary font-semibold mb-2">Scalable Systems</h4>
              <p className="text-sm text-text-muted text-balance">Designing high-traffic architectures with Laravel and MySQL.</p>
            </div>
            <div className="p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-accent/50 transition-colors group">
              <Cloud className="w-8 h-8 text-accent mb-4 group-hover:scale-110 transition-transform" />
              <h4 className="text-text-primary font-semibold mb-2">Cloud Ready</h4>
              <p className="text-sm text-text-muted text-balance">Learning AWS and Azure for production-grade deployments.</p>
            </div>
            <div className="p-6 bg-card/50 border border-white/5 rounded-2xl hover:border-accent/50 transition-colors group">
              <div className="w-8 h-8 flex items-center justify-center text-accent mb-4 font-bold text-xl group-hover:scale-110 transition-transform">🚀</div>
              <h4 className="text-text-primary font-semibold mb-2">Growth Mindset</h4>
              <p className="text-sm text-text-muted text-balance">Always learning new technologies to stay ahead.</p>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
};
