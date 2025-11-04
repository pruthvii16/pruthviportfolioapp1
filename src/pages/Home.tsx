import React, { useEffect } from 'react';
import { motion } from 'framer-motion';
import { TypeAnimation } from 'react-type-animation';
import { ArrowRight, Github, Linkedin, Mail, MapPin } from 'lucide-react';
import { Link } from 'react-router-dom';
import { gsap } from 'gsap';

const Home = () => {
  useEffect(() => {
    gsap.fromTo(
      '.hero-gradient',
      { opacity: 0, scale: 0.8 },
      { opacity: 1, scale: 1, duration: 1, ease: 'power3.out' }
    );
  }, []);

  return (
    <div className="min-h-screen relative overflow-hidden">
      <div className="hero-gradient absolute inset-0 -z-10" />
      
      <div className="container mx-auto px-4 pt-32 md:pt-40">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto text-center"
        >
          <h1 className="text-4xl md:text-6xl font-bold mb-6">
            Hi, I'm{' '}
            <span className="text-gradient">Akkiraju Pruthvi</span>
          </h1>
          
          <div className="text-xl md:text-2xl text-muted-foreground mb-8 h-[60px]">
            <TypeAnimation
              sequence={[
                'Computer Science Student',
                2000,
                'AWS Certified Cloud Practitioner',
                2000,
                'AI/ML Enthusiast',
                2000,
              ]}
              wrapper="span"
              speed={50}
              repeat={Infinity}
            />
          </div>

          <p className="text-lg text-muted-foreground mb-8 max-w-2xl mx-auto">
            Enthusiastic Computer Science student with skills in programming, cloud computing, and embedded systems involving IoT devices
          </p>

          <div className="flex items-center justify-center gap-2 text-muted-foreground mb-12">
            <MapPin size={20} className="text-primary" />
            <span>Vellore, India</span>
          </div>

          <div className="flex flex-col md:flex-row items-center justify-center gap-4 mb-16">
            <Link
              to="/projects"
              className="group px-6 py-3 bg-primary text-primary-foreground rounded-lg flex items-center gap-2 hover:bg-primary/90 transition-colors"
            >
              View My Work
              <ArrowRight className="group-hover:translate-x-1 transition-transform" />
            </Link>
            <Link
              to="/contact"
              className="px-6 py-3 border border-border rounded-lg hover:bg-secondary transition-colors"
            >
              Get in Touch
            </Link>
          </div>

          <div className="flex items-center justify-center gap-6">
            <a
              href="https://github.com/pruthvii16"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Github size={24} />
            </a>
            <a
              href="https://linkedin.com/in/akkiraju-pruthvi-357485278"
              target="_blank"
              rel="noopener noreferrer"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Linkedin size={24} />
            </a>
            <a
              href="mailto:akkiraju.pruthvi2022@vitstudent.ac.in"
              className="text-muted-foreground hover:text-primary transition-colors"
            >
              <Mail size={24} />
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Home;