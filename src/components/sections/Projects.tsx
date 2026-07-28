import React, { useState } from 'react';
import { myInfo } from '../../assets/data';
import SectionContainer from '../containers/SectionContainer';
import Tile from '../containers/Tile';
import ProjectButton from '../parts/ProjectButton';
import ProjectNavButton from '../parts/ProjectNavButton';
import TechTag from '../parts/TechTag';


const Projects: React.FC = () => {
    const [selectedProject, setSelectedProject] = useState(0);

    const getStatusColor = (status: string) => {
        switch (status) {
            case 'Live': return 'bg-green-500/80 text-white';
            case 'Beta': return 'bg-yellow-500/80 text-black';
            case 'Development': return 'bg-blue-500/80 text-white';
            default: return 'bg-text/20 text-text';
        }
    };

    const currentProject = myInfo.projects[selectedProject];

    return (
        <SectionContainer>
            <Tile size="w-2/3 h-full max-[600px]:w-9/9 max-[600px]:h-13/16" pos="top-0 right-0" classes="flex flex-col" id={"1"}>
                <div className="flex items-center gap-3 mb-4">
                    <span className="text-2xl max-[600px]:text-xl size-8 flex items-center justify-center">{currentProject.icon}</span>
                    <h2 className="text-2xl  font-bold max-[600px]:text-xl">{currentProject.title}</h2>
                    {currentProject.status && (
                        <span className={`px-2 py-1 text-xs font-medium ${getStatusColor(currentProject.status)}`} style={{ borderRadius: 'var(--rounded-full)' }}>
                            {currentProject.status}
                        </span>
                    )}
                </div>
                <div className='flex-1 flex flex-col justify-start'>{/* Project image/preview */}
                    <div className="w-full border-[var(--tile)] bg-[var(--tile)] border mb-4 overflow-hidden aspect-video" style={{ borderRadius: 'var(--rounded-tile)' }}>
                        {currentProject.image ? (
                            < img
                                src={currentProject.image.url}
                                alt={currentProject.image.alt}
                                className="w-full h-full object-cover"
                                style={{ borderRadius: 'var(--rounded-tile)' }}
                            />
                        ) : (
                            <div className="w-full h-full flex items-center justify-center opacity-50">
                                <span className="text-4xl">{currentProject.icon}</span>
                            </div>
                        )}
                    </div>
                    <p className="text-text/80 mb-6 leading-relaxed  max-[600px]:text-xs  max-[600px]:mb-2">
                        {currentProject.description}
                    </p>

                </div>
                <div className="mb-4 max-[600px]:mb-2">
                    <div className="flex flex-wrap gap-2">
                        {currentProject.technologies.map((tech, index) => (
                            <TechTag key={index} tech={tech} />
                        ))}
                    </div>
                </div>
                <div className="flex gap-3">
                    {
                        currentProject.links.map((link, index) =>
                            <ProjectButton
                                key={index}
                                href={link.link}
                                icon={link.icon}
                                text={link.name}
                                className={link.className}
                            />)
                    }
                </div>
            </Tile>

            <Tile size="w-1/3 h-full max-[600px]:w-9/9 max-[600px]:h-3/16" pos="top-0 left-0 max-[600px]:top-13/16" padding="p-0"  id={"2"}>
                <div className="overflow-hidden h-full p-6 flex gap-4 flex-col max-[600px]:flex-row flex-wrap max-[600px]:justify-evenly max-[600px]:p-2 max-[600px]:gap-0">
                    {myInfo.projects.map((project, index) => (
                        <ProjectNavButton
                            key={index}
                            project={project}
                            index={index}
                            isSelected={selectedProject === index}
                            onClick={() => setSelectedProject(index)}
                        />
                    ))}
                </div>
            </Tile>
            <div className="absolute right-0 bottom-0 text-right opacity-50 text-sm m-4">
                {selectedProject + 1} / {myInfo.projects.length}
            </div>
        </SectionContainer>
    );
};



export default Projects;