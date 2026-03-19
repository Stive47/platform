import { motion } from 'motion/react';
import { Award, ShieldCheck, Cloud } from 'lucide-react';

const certifications = [
  {
    title: "Cloud Computing Fundamentals",
    issuer: "AWS / Azure Training",
    date: "2024",
    icon: <Cloud className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1451187580459-43490279c0fa?q=80&w=400&h=250&auto=format&fit=crop"
  },
  {
    title: "SQL Server Training",
    issuer: "Professional Development",
    date: "2023",
    icon: <ShieldCheck className="w-6 h-6" />,
    image: "https://images.unsplash.com/photo-1544383835-bda2bc66a55d?q=80&w=400&h=250&auto=format&fit=crop"
  }
];

export const Certifications = () => {
  return (
    <section id="certifications" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-text-primary mb-4">Certifications</h2>
          <div className="w-20 h-1 bg-accent mx-auto rounded-full shadow-lg shadow-accent/50" />
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 max-w-4xl mx-auto">
          {certifications.map((cert, index) => (
            <motion.div
              key={cert.title}
              initial={{ opacity: 0, scale: 0.95 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-card border border-white/10 rounded-3xl overflow-hidden hover:border-accent/30 transition-all"
            >
              <div className="h-40 overflow-hidden relative">
                <img 
                  src={cert.image} 
                  alt={cert.title} 
                  className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
                  referrerPolicy="no-referrer"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-card to-transparent opacity-80" />
                <div className="absolute bottom-4 left-6 flex items-center gap-3">
                  <div className="p-2 bg-accent rounded-lg text-white shadow-lg">
                    {cert.icon}
                  </div>
                  <span className="text-white font-bold text-lg">{cert.title}</span>
                </div>
              </div>
              <div className="p-6 flex justify-between items-center">
                <div>
                  <p className="text-accent text-sm font-medium">{cert.issuer}</p>
                  <p className="text-text-muted text-xs">{cert.date}</p>
                </div>
                <Award className="w-5 h-5 text-text-muted group-hover:text-accent transition-colors" />
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
};
