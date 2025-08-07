import React from 'react'


const SkillItem: React.FC<{ className?: string; children?: React.ReactNode }> = ({ className, ...rest }) => {
    return (
        <div
            className={`pointer-events-auto w-15 h-15 mt-4 rounded aspect-square flex items-center justify-center transition-transform duration-300 ${className} hover:scale-110 ${Math.random() > 0.5 ? "hover:-rotate-12" : "hover:rotate-12"} hover:-translate-y-2`}
            {...rest}
        />
    );
};


export default SkillItem