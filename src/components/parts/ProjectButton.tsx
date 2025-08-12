import React from 'react'

const ProjectButton: React.FC<{
    href: string;
    icon: React.ReactNode;
    text: string;
    className: string;
}> = ({ href, icon, text,className }) => {
    return (
        <a
            href={href}
            target="_blank"
            rel="noopener noreferrer"
            className={`pointer-events-auto flex items-center gap-2 px-4 py-2 border transition-transform duration-300 hover:scale-105 hover:-translate-y-1 max-[600px]:text-xs max-[600px]:px-3 ${className}`}
            style={{ borderRadius: 'var(--rounded-element)' }}
        >
            {icon}
            {text}
        </a>
    );
};

export default ProjectButton