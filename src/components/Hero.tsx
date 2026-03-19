import { motion } from 'motion/react';
import { Hero3D } from './Hero3D';
import { ArrowRight, Mail } from 'lucide-react';

const styles ={
  img:{
    height:33,
    width:33,

  }
}

export const Hero = () => {
  return (
    <section id="home" className="relative min-h-screen flex items-center justify-center overflow-hidden pt-20">
      <Hero3D />
      <div className="container mx-auto px-6 relative z-10 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
        >
          <h2 className="text-accent font-mono mb-4 tracking-widest uppercase text-sm font-semibold">
            Full Stack Developer | Web & Mobile Specialist
          </h2>
          <h1 className="text-5xl md:text-7xl font-bold text-text-primary mb-6 tracking-tight">
            Hi, I’m <span className="text-accent">Stive Bendeke</span> 👋
          </h1>
          <p className="text-text-muted text-lg md:text-xl max-w-2xl mx-auto mb-10 leading-relaxed">
            I build scalable, high-performance web and mobile applications using Laravel, React, and React Native.
          </p>
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4">
            <a
              href="#projects"
              className="group px-8 py-4 bg-accent text-white rounded-full font-semibold hover:bg-accent/80 transition-all flex items-center gap-2 shadow-lg shadow-accent/20"
            >
              View My Projects
              <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
            </a>
            <a
              href="#contact"
              className="px-8 py-4 bg-white/10 text-text-primary border border-white/20 rounded-full font-semibold hover:bg-white/20 transition-all flex items-center gap-2 backdrop-blur-sm"
            >
              <Mail className="w-4 h-4" />
              Contact Me
               <img style={styles.img}
                      src="assets\images\gears.gif"
                      alt="gear"
                     
                      referrerPolicy="no-referrer"
                    />
            </a>
          </div>
        </motion.div>
      </div>
      {/* <div className="absolute bottom-10 left-1/2 -translate-x-1/2 animate-bounce text-text-muted">
        <div className="w-6 h-10 border-2 border-text-muted rounded-full flex justify-center pt-2">
          <div className="w-1 h-2 bg-text-muted rounded-full" />
        </div>
      </div> */}
    </section>
  );
};
