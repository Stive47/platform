import { motion } from 'motion/react';
import { Mail, Github, Linkedin, Send } from 'lucide-react';

export const Contact = () => {
  return (
    <section id="contact" className="py-24 bg-background">
      <div className="container mx-auto px-6">
        <div className="max-w-5xl mx-auto bg-card border border-white/10 rounded-[2.5rem] overflow-hidden shadow-2xl shadow-black/50">
          <div className="flex flex-col lg:flex-row">
            <div className="lg:w-1/2 p-12 bg-accent text-white relative overflow-hidden">
              <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-1/2 translate-x-1/2 blur-3xl" />
              <div className="relative z-10">
                <h2 className="text-4xl font-bold mb-6">Let's build something great together.</h2>
                <p className="text-white/80 mb-12 text-lg">
                  I am always open to discussing new projects, creative ideas or opportunities to be part of your visions.
                </p>

                <div className="space-y-8">
                  <a href="mailto:bendekesire123@gmail.com" className="flex items-center gap-4 group">
                    <div className="p-4 bg-white/10 rounded-2xl group-hover:bg-white/20 transition-colors">
                      <Mail className="w-6 h-6" />
                    </div>
                    <div>
                      <p className="text-white/60 text-sm">Email me at</p>
                      <p className="font-semibold">bendekesire123@gmail.com</p>
                    </div>
                  </a>
                  <div className="flex gap-4">
                    <a href="https://github.com/yourusername" target="_blank" rel="noreferrer" className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors">
                      <Github className="w-6 h-6" /><p>Github</p>
                    </a>
                    <a href="https://linkedin.com/in/yourprofile" target="_blank" rel="noreferrer" className="p-4 bg-white/10 rounded-2xl hover:bg-white/20 transition-colors">
                      <Linkedin className="w-6 h-6" /><p>Linkedin</p>
                    </a>
                    
                  </div>
                </div>
              </div>
            </div>

            <div className="lg:w-1/2 p-12 bg-card">
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted uppercase tracking-widest">Full Name</label>
                  <input
                    type="text"
                    placeholder="Enter Your Name"
                    className="w-full px-6 py-4 bg-background/50 border border-white/10 rounded-2xl focus:outline-none focus:border-accent text-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted uppercase tracking-widest">Email Address</label>
                  <input
                    type="email"
                    placeholder="john@example.com"
                    className="w-full px-6 py-4 bg-background/50 border border-white/10 rounded-2xl focus:outline-none focus:border-accent text-text-primary transition-colors"
                  />
                </div>
                <div className="space-y-2">
                  <label className="text-sm font-semibold text-text-muted uppercase tracking-widest">Message</label>
                  <textarea
                    rows={4}
                    placeholder="Tell me about your project..."
                    className="w-full px-6 py-4 bg-background/50 border border-white/10 rounded-2xl focus:outline-none focus:border-accent text-text-primary transition-colors resize-none"
                  />
                </div>
                <button className="w-full py-4 bg-accent text-white rounded-2xl font-bold hover:bg-accent/80 transition-all flex items-center justify-center gap-2 shadow-lg shadow-accent/20">
                  <Send className="w-4 h-4" />
                  Send Message
                </button>
              </form>
            </div>
          </div>
        </div>
        
        <footer className="mt-24 text-center text-text-muted text-sm">
          <p>© {new Date().getFullYear()} Bendeke Sire Stive. All rights reserved.</p>
          <p className="mt-2 font-mono opacity-50 uppercase tracking-tighter">Crafted with React & Three.js</p>
        </footer>
      </div>
    </section>
  );
};
