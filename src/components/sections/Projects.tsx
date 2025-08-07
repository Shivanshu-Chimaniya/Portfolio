import React, { useState } from 'react';
import { FaExternalLinkAlt, FaGithub } from 'react-icons/fa';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';

const Projects: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState(0);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Live': return 'bg-green-500';
            case 'Beta': return 'bg-yellow-500';
            case 'Development': return 'bg-blue-500';
            default: return 'bg-gray-500';
        }
    };

    const currentProject = myInfo.projects[selectedProject];

    return (
        <SectionContainer>
            <Tile size="w-2/3 h-full max-[600px]:w-9/9 max-[600px]:h-13/16" pos="top-0 right-0" classes="flex flex-col">
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl max-[600px]:text-xl">{currentProject.icon}</span>
                    <h2 className="text-2xl font-bold max-[600px]:text-xl">{currentProject.title}</h2>
                    {currentProject.status && (
                        <span className={`px-2 py-1 rounded-full text-xs font-medium text-white ${getStatusColor(currentProject.status)}`}>
                            {currentProject.status}
                        </span>
                    )}
                </div>
                <div className='flex-1 flex flex-col justify-start'>{/* Project image/preview */}
                    <div className="w-full border-white/10 bg-white/5 border rounded-lg mb-4 overflow-hidden aspect-video">
                        {currentProject.image ? (
                            <img
                                src={currentProject.image}
                                alt={currentProject.title}
                                className="w-full h-full object-cover rounded-lg"
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center opacity-50">
                                <span className="text-4xl">{currentProject.icon}</span>
                            </div>
                        )}
                    </div>
                    <p className="text-white/80 mb-6 leading-relaxed  max-[600px]:text-xs  max-[600px]:mb-2">
                        {currentProject.description}
                    </p>

                </div>
                <div className="mb-6 max-[600px]:mb-2">
                    <div className="flex flex-wrap gap-2">
                        {currentProject.technologies.map((tech, index) => (
                            <TechTag key={index} tech={tech} />
                            // <Pill key={index} text={tech} />
                        ))}
                    </div>
                </div>
                <div className="flex gap-3">
                    {currentProject.liveLink && (
                        <ProjectButton
                            href={currentProject.liveLink}
                            icon={<FaExternalLinkAlt className="text-sm" />}
                            text="Live Demo"
                            primary
                        />
                    )}
                    {currentProject.githubLink && (
                        <ProjectButton
                            href={currentProject.githubLink}
                            icon={<FaGithub className="text-sm" />}
                            text="GitHub"
                        />
                    )}
                </div>
                <div className="absolute right-0 bottom-0 text-right opacity-50 text-sm m-4">
                    {selectedProject + 1} / {myInfo.projects.length}
                </div>

            </Tile>
            <Tile size="w-1/3 h-full max-[600px]:w-9/9 max-[600px]:h-3/16" pos="top-0 left-0 max-[600px]:top-13/16" padding="p-0">
                <div className="overflow-hidden h-full p-6 pointer-events-auto flex gap-4 flex-col max-[600px]:flex-row flex-wrap max-[600px]:justify-evenly max-[600px]:p-2 max-[600px]:gap-0">
                    {myInfo.projects.map((project, index) => (
                        <ProjectCapsule
                            key={index}
                            project={project}
                            index={index}
                            isSelected={selectedProject === index}
                            onClick={() => setSelectedProject(index)}
                        />
                    ))}
                </div>
            </Tile>
        </SectionContainer>
    );
};

// Tech tag component with hover effects like SkillItem in Home
const TechTag: React.FC<{ tech: string }> = ({ tech }) => {
    return (
        <div className="px-3 py-1 border border-white/10 bg-white/10 rounded-full uppercase max-[600px]:text-[8px] max-[600px]:px-2">
            {tech}
        </div>
    );
};

// Project button component with consistent styling
const ProjectButton: React.FC<{
    href: string;
    icon: React.ReactNode;
    text: string;
    primary?: boolean
}> = ({ href, icon, text, primary = false }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2 border rounded-lg transition-transform duration-300 hover:scale-105 hover:-translate-y-1 
                ${primary
                    ? 'border-blue-500/50 bg-blue-500/20 hover:bg-blue-500/30'
                    : 'border-white/20 bg-white/10 hover:bg-white/20'
                }
                max-[600px]:text-xs max-[600px]:px-3
                `}
        >
            {icon}
            {text}
        </a>
    );
};

// Project capsule component styled like navigation buttons
const ProjectCapsule: React.FC<{
    project: any;
    index: number;
    isSelected: boolean;
    onClick: () => void;
}> = ({ project, isSelected, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full px-4 py-4 rounded-lg flex items-center text-left transition-all duration-300 hover:scale-105 pointer-events-auto ${isSelected
                ? 'bg-white/90 text-gray-900 shadow-lg'
                : 'bg-transparent text-white hover:bg-white/20'
                }
                max-[600px]:py-2 max-[600px]:mb-2 max-[600px]:px-2 max-[600px]:w-fit 
                `}
        >
            {/* <span className="text-xl flex-shrink-0">{project.icon}</span> */}
            <div className="flex-1 min-w-0">
                <h4 className={`font-semibold text-xs uppercase tracking-wider truncate  max-[600px]:text-[9px] ${isSelected ? 'text-gray-900' : 'text-white'
                    }`}>
                    {project.title}
                </h4>
            </div>
        </button>
    );
};

export default Projects;