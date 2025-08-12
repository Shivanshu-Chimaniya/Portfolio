import React from 'react'

const TechTag: React.FC<{ tech: string }> = ({ tech }) => {
    return (
        <div className="px-3 py-1 border border-[var(--tech-tag)] bg-[var(--tech-tag)] uppercase max-[600px]:text-[8px] max-[600px]:px-2" style={{ borderRadius: 'var(--rounded-full)' }}>
            {tech}
        </div>
    );
};

export default TechTag