import React from 'react';
import { motion } from 'framer-motion';
import { Award, Book, Trophy, Users, Cloud } from 'lucide-react';

const About = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8">About Me</h1>
          
          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold mb-4">Education</h2>
              <div className="bg-secondary/50 rounded-lg p-6">
                <h3 className="text-xl font-semibold">Vellore Institute of Technology</h3>
                <p className="text-muted-foreground">B.Tech in Computer Science and Engineering</p>
                <p className="text-muted-foreground">September 2022 - Present</p>
                <div className="mt-4">
                  <h4 className="font-medium mb-2">Relevant Coursework:</h4>
                  <p className="text-muted-foreground">
                    MATLAB, OrCAD, ModelSim, R Studio, Verilog and VHDL
                  </p>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Certifications & Awards</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Cloud className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">AWS Certified Cloud Practitioner</h3>
                      <p className="text-muted-foreground">Amazon Web Services</p>
                      <a 
                        href="https://www.credly.com/badges/4a74e810-a792-4bb7-9805-d227389e291f/public_url"
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-primary hover:text-primary/80 text-sm mt-1 inline-block"
                      >
                        View Certificate
                      </a>
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Award className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Medal and Certificate in Artificial Intelligence</h3>
                      <p className="text-muted-foreground">NTU, Singapore</p>
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Trophy className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Top 3 Finalist - Iothon 3.0</h3>
                      <p className="text-muted-foreground">Hackathon at Gravitas, VIT</p>
                    </div>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-4">Extra Curricular Activities</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Users className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Senior Core Member</h3>
                      <p className="text-muted-foreground">Team Orcus</p>
                      <p className="text-sm text-muted-foreground mt-2">
                        Contributed to strategic planning, activity coordination, and resource management for combat robotics competitions.
                      </p>
                    </div>
                  </div>
                </div>
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Book className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Lawn Tennis Player</h3>
                      <p className="text-sm text-muted-foreground mt-2">
                        Secured 4 medals and multiple certificates at state and All India Tennis Association lawn tennis tournaments.
                      </p>
                    </div>
                  </div>
                </div>
              </div>
            </section>
          </div>
        </motion.div>
      </div>
    </div>
  );
};

export default About;