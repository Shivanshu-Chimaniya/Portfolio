import React from 'react'

// Project capsule component styled like navigation buttons
const ProjectNavButton: React.FC<{
    project: any;
    index: number;
    isSelected: boolean;
    onClick: () => void;
}> = ({ project, isSelected, onClick }) => {
    return (
        <button
            onClick={onClick}
            className={`w-full px-4 py-4 flex items-center text-left transition-all duration-300 hover:scale-105 pointer-events-auto 
                ${isSelected
                    ? 'bg-text/90'
                    : 'bg-transparent text-text hover:bg-[var(--tile)]'
                }
                max-[600px]:py-2 max-[600px]:mb-2 max-[600px]:px-2 max-[600px]:w-fit 
                `}
            style={{ borderRadius: 'var(--rounded-element)' }}
        >
            <div className="flex-1 min-w-0">
                <h4 className={`font-semibold text-xs uppercase tracking-wider truncate  max-[600px]:text-[9px] 
                    ${isSelected ?
                        'text-bg' :
                        'text-text'
                    }`}>
                    {project.title}
                </h4>
            </div>
        </button>
    );
};

export default ProjectNavButton