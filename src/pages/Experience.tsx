import React from 'react';
import { motion } from 'framer-motion';
import { Briefcase, Code, Database, Server } from 'lucide-react';

const Experience = () => {
  return (
    <div className="min-h-screen pt-20">
      <div className="container mx-auto px-4 py-16">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          className="max-w-4xl mx-auto"
        >
          <h1 className="text-4xl font-bold mb-8">Experience</h1>

          <div className="space-y-12">
            <section>
              <h2 className="text-2xl font-semibold mb-6">Work Experience</h2>
              <div className="bg-secondary/50 rounded-lg p-6">
                <div className="flex items-start gap-4">
                  <Briefcase className="text-primary" size={24} />
                  <div>
                    <h3 className="text-xl font-semibold">Space Tech Intern</h3>
                    <p className="text-muted-foreground">India Space Lab, New Delhi</p>
                    <p className="text-sm text-muted-foreground">December 2024 - January 2025</p>
                    <p className="mt-4">
                      Designed and implemented a project utilizing drones for real-time agricultural data collection and analysis, 
                      showcasing the potential of drone systems in transforming agricultural practices.
                    </p>
                  </div>
                </div>
              </div>
            </section>

            <section>
              <h2 className="text-2xl font-semibold mb-6">Technical Skills</h2>
              <div className="grid gap-6 md:grid-cols-2">
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Code className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Programming Languages</h3>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>C, C++ and Java</li>
                        <li>HTML, CSS and Javascript</li>
                        <li>Object-Oriented Programming</li>
                        <li>Data Structures and Algorithms</li>
                      </ul>
                    </div>
                  </div>
                </div>
                
                <div className="bg-secondary/50 rounded-lg p-6">
                  <div className="flex items-start gap-4">
                    <Database className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Databases & Tools</h3>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>MySQL and Oracle SQL</li>
                        <li>Shell Scripting</li>
                        <li>Flex and Bison</li>
                        <li>AWS Services</li>
                      </ul>
                    </div>
                  </div>
                </div>

                <div className="bg-secondary/50 rounded-lg p-6 md:col-span-2">
                  <div className="flex items-start gap-4">
                    <Server className="text-primary" size={24} />
                    <div>
                      <h3 className="font-semibold">Other Technical Skills</h3>
                      <ul className="mt-2 space-y-1 text-muted-foreground">
                        <li>Operating Systems</li>
                        <li>Compiler Design</li>
                        <li>Fundamentals of Computer Networks</li>
                      </ul>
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

export default Experience;