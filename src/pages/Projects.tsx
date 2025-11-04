import React from 'react';
import { motion } from 'framer-motion';
import { ExternalLink, Github } from 'lucide-react';

const Projects = () => {
  const projects = [
    {
      title: "Smart Fruit Quality Detection System",
      description: "Developed during the Yantra Central Hackathon, this system leverages machine learning and IoT for automated fruit quality assessment. Features include a conveyor belt mechanism, trained ML model using Kaggle dataset, integrated gas sensors (MQ3, MQ135), piezoelectric sensor, and impedance measurement for comprehensive fruit evaluation.",
      tech: ["Machine Learning", "IoT", "Arduino", "Sensors"],
    },
    {
      title: "Smart Irrigation System",
      description: "Designed an IoT-based system to automate irrigation using real-time sensor data. Used ESP8266 with soil moisture, temperature, and humidity sensors for monitoring. Enabled auto/manual pump control via Blynk app using virtual pins. Displayed live data on I2C LCD and controlled pump through relay module. Enhanced water efficiency and applied embedded systems with IoT cloud control.",
      tech: ["IoT", "ESP8266", "Blynk", "Embedded Systems", "Sensors"],
    },
    {
      title: "Food Ordering App",
      description: "A responsive web application built with React, featuring component-based architecture and state management for real-time updates. The app provides a seamless experience for meal ordering with dynamic content updates.",
      tech: ["React", "HTML", "CSS", "JavaScript"],
    },
    {
      title: "Arduino Smart Dustbin Project",
      description: "An automated, contactless waste disposal system using Arduino Uno, featuring motion detection through ultrasonic sensors and servo motor control for lid operation. The system enhances hygiene and efficiency in waste management.",
      tech: ["Arduino", "C++", "Sensors", "Automation"],
    }
  ];

  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
        >
          <h1 className="text-4xl font-bold mb-8">My Projects</h1>
          
          <div className="grid gap-6 md:grid-cols-2">
            {projects.map((project, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.6, delay: index * 0.1 }}
                className="bg-secondary/50 rounded-lg p-6 hover:bg-secondary/70 transition-colors"
              >
                <h3 className="text-xl font-semibold mb-3">{project.title}</h3>
                <p className="text-muted-foreground mb-4">{project.description}</p>
                <div className="flex flex-wrap gap-2 mb-4">
                  {project.tech.map((tech, techIndex) => (
                    <span
                      key={techIndex}
                      className="px-3 py-1 bg-primary/10 text-primary rounded-full text-sm"
                    >
                      {tech}
                    </span>
                  ))}
                </div>
                <div className="flex gap-4">
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <Github size={20} />
                  </a>
                  <a
                    href="#"
                    className="text-muted-foreground hover:text-primary transition-colors"
                  >
                    <ExternalLink size={20} />
                  </a>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default Projects;