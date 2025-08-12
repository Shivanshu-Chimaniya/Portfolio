import React from 'react'

const SkillItem: React.FC<{
    name?: string, iconColor?: string, textColor?: string, bgColor?: string; className?: string; hasText?: boolean; children?: React.ReactNode
}> = ({ name, iconColor, textColor, bgColor, className, children, hasText }) => {
    return (
        <div className={`pointer-events-auto group w-15 h-15 p-2 relative flex items-center justify-center transform duration-200 ${hasText ? `transform hover:translate-y-[-1px] ${Math.random() > 0.5 ? 'hover:rotate-2' : 'hover:-rotate-2'} hover:scale-105` : `transform hover:-translate-y-2 ${Math.random() > 0.5 ? 'hover:rotate-12' : 'hover:-rotate-12'} hover:scale-105 mt-4`} ${className} ${iconColor} ${bgColor}`} style={{ borderRadius: 'var(--rounded-element)' }}>
            {children}
            {name && <span className={`${textColor} group-hover:opacity-100 opacity-0 transition-opacity duration-300 uppercase absolute bottom-[2px] left-1/2 transform -translate-x-1/2 text-[9px]`}>
                {name}
            </span>}
        </div>
    );
};


export default SkillItem
