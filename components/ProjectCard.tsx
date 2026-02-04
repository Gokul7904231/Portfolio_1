import React from 'react';
import { Project } from '../types';

const ProjectCard: React.FC<{ project: Project }> = ({ project }) => {
  return (
    <div className="bg-[#2e3141] bg-opacity-95 p-8 border-t-4 border-blue-500 hover:-translate-y-2 transition-transform duration-300 h-full flex flex-col">
      <h3 className="text-xl font-bold text-white mb-3 uppercase tracking-wider">{project.title}</h3>
      <p className="text-gray-300 mb-6 text-sm leading-relaxed flex-grow">{project.description}</p>
      
      <div className="mb-6">
        <h4 className="text-xs font-bold text-blue-400 uppercase tracking-widest mb-3">Highlights</h4>
        <ul className="list-disc list-outside ml-4 space-y-2">
          {project.highlights.map((highlight, idx) => (
            <li key={idx} className="text-gray-400 text-xs">{highlight}</li>
          ))}
        </ul>
      </div>

      <div className="mb-6 flex flex-wrap gap-2">
        {project.techStack.map((tech, idx) => (
          <span key={idx} className="bg-gray-800 text-gray-300 px-2 py-1 text-[10px] uppercase font-bold tracking-wide rounded">
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-auto flex gap-4">
        {project.githubUrl && (
          <a 
            href={project.githubUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-white bg-transparent border border-white px-4 py-2 uppercase hover:bg-white hover:text-[#2e3141] transition-colors"
          >
            GitHub
          </a>
        )}
        {project.demoUrl && (
           <a 
            href={project.demoUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="text-xs font-bold text-white bg-blue-600 border border-blue-600 px-4 py-2 uppercase hover:bg-blue-700 transition-colors"
          >
            Demo
          </a>
        )}
      </div>
    </div>
  );
};

export default ProjectCard;
