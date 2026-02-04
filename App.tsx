import React from 'react';
import Navigation from './components/Navigation';
import Hero from './components/Hero';
import VideoBackground from './components/VideoBackground';
import SectionTransition from './components/SectionTransition';
import ProjectCard from './components/ProjectCard';
import Contact from './components/Contact';
import { ABOUT_TEXT, EXPERIENCE, PROJECTS, SKILLS, SYSTEM_DESIGN_TEXT } from './constants';
import { SectionId } from './types';
import { Layout, Server, BrainCircuit, Database } from 'lucide-react';

function App() {
  const iconMap: { [key: string]: React.ElementType } = {
    'Frontend': Layout,
    'Backend': Server,
    'AI / ML': BrainCircuit,
    'Databases & Tools': Database,
  };

  return (
    <div className="min-h-screen text-gray-100 font-sans antialiased">
      {/* Global Background Video - Fixed Layer */}
      <VideoBackground src="solid.mp4" isFixed={true} />
      
      <Navigation />
      
      <main className="relative z-10 flex flex-col">
        <Hero />
        
        <SectionTransition />
        
        {/* About Section */}
        <section id={SectionId.About} className="py-24 bg-[#2e3141] bg-opacity-95">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 uppercase tracking-widest border-b-2 border-white/20 pb-4 inline-block">
              About Me
            </h2>
            <div className="grid md:grid-cols-12 gap-12">
              <div className="md:col-span-8">
                <div className="prose prose-lg text-gray-300 prose-invert whitespace-pre-line leading-relaxed">
                  {ABOUT_TEXT}
                </div>
              </div>
              <div className="md:col-span-4 bg-gray-800 p-6 border-l-2 border-blue-500">
                  <h3 className="text-xl font-bold text-white mb-4 uppercase tracking-widest">Core Focus</h3>
                  <ul className="space-y-3">
                      <li className="flex items-center text-gray-300">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                          Full Stack Development
                      </li>
                      <li className="flex items-center text-gray-300">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                          AI/ML Integration
                      </li>
                      <li className="flex items-center text-gray-300">
                          <span className="w-2 h-2 bg-blue-500 rounded-full mr-3"></span>
                          System Scalability
                      </li>
                  </ul>
              </div>
            </div>
          </div>
        </section>

        <SectionTransition />

        {/* Skills Section */}
        <section id={SectionId.Skills} className="py-24">
             <div className="container mx-auto px-6">
                <div className="bg-[#2e3141] bg-opacity-90 p-8 md:p-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 uppercase tracking-widest border-b-2 border-white/20 pb-4 inline-block">
                    Technical Skills
                    </h2>
                    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
                    {SKILLS.map((category) => {
                        const Icon = iconMap[category.category] || Database;
                        return (
                          <div key={category.category} className="mb-6 group">
                            <h3 className="text-blue-400 font-bold uppercase tracking-widest mb-4 border-b border-gray-600 pb-2 flex items-center">
                              <Icon className="w-5 h-5 mr-3 group-hover:scale-110 group-hover:text-blue-300 transition-all duration-300" />
                              {category.category}
                            </h3>
                            <ul className="space-y-2">
                                {category.skills.map((skill) => (
                                <li key={skill} className="text-gray-300 hover:text-white transition-colors cursor-default">
                                    {skill}
                                </li>
                                ))}
                            </ul>
                          </div>
                        );
                    })}
                    </div>
                </div>
             </div>
        </section>

        <SectionTransition />

        {/* Projects Section */}
        <section id={SectionId.Projects} className="py-24 bg-[#2e3141] bg-opacity-95">
          <div className="container mx-auto px-6">
            <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 uppercase tracking-widest border-b-2 border-white/20 pb-4 inline-block">
              Projects
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {PROJECTS.map((project, index) => (
                <ProjectCard key={index} project={project} />
              ))}
            </div>
          </div>
        </section>

        <SectionTransition />

        {/* Experience Section */}
        <section id={SectionId.Experience} className="py-24">
            <div className="container mx-auto px-6">
                <div className="bg-[#2e3141] bg-opacity-90 p-8 md:p-12">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-12 uppercase tracking-widest border-b-2 border-white/20 pb-4 inline-block">
                        Experience
                    </h2>
                    <div className="space-y-12">
                        {EXPERIENCE.map((exp, index) => (
                        <div key={index} className="flex flex-col md:flex-row gap-6 border-l-2 border-white/30 pl-6 md:pl-8 relative">
                            {/* Dot indicator */}
                            <div className="absolute -left-[9px] top-0 w-4 h-4 rounded-full bg-blue-500"></div>
                            
                            <div className="md:w-1/3">
                                <h3 className="text-2xl font-bold text-white uppercase">{exp.company}</h3>
                                <p className="text-blue-400 font-medium uppercase tracking-wider mt-1">{exp.role}</p>
                            </div>
                            <div className="md:w-2/3">
                                <ul className="space-y-2">
                                    {exp.highlights.map((item, idx) => (
                                    <li key={idx} className="text-gray-300 flex items-start">
                                        <span className="mr-2 text-blue-500">▹</span>
                                        {item}
                                    </li>
                                    ))}
                                </ul>
                            </div>
                        </div>
                        ))}
                    </div>
                </div>
            </div>
        </section>

        <SectionTransition />

        {/* System Design Section */}
        <section id={SectionId.SystemDesign} className="py-24 bg-[#2e3141] bg-opacity-95">
             <div className="container mx-auto px-6">
                <div className="max-w-4xl mx-auto text-center">
                    <h2 className="text-3xl md:text-4xl font-bold text-white mb-8 uppercase tracking-widest">
                        System Design & Philosophy
                    </h2>
                    <div className="bg-gray-800/50 p-8 border border-gray-700">
                         <p className="text-lg text-gray-300 leading-relaxed font-light">
                            "{SYSTEM_DESIGN_TEXT}"
                        </p>
                    </div>
                </div>
             </div>
        </section>

        <SectionTransition />
        
        <Contact />

        <footer className="bg-[#1e212b] py-8 text-center text-gray-500 text-sm">
            <p>&copy; {new Date().getFullYear()} Gokul A. Built with React & Tailwind.</p>
        </footer>
      </main>
    </div>
  );
}

export default App;