import React, { type MouseEventHandler } from 'react'

const ColoredSocialLink: React.FC<{ text?: string; className?: string; textColor?: string, iconColor?: string, bgColor?: string, children?: React.ReactNode; onClick: MouseEventHandler }> = ({ text, textColor, iconColor, bgColor, className, children, onClick}) => {
    return (
        <div
        onClick={onClick}
            className={`h-full group w-full relative pointer-events-auto rounded-lg flex items-center justify-center p-3 
                ${iconColor} ${bgColor} ${className}`}
        >
            <span className='group-hover:scale-110 transition-transform duration-300'>
                {children}
            </span>
            {text && <span className={`${className} ${textColor} group-hover:opacity-100 opacity-0 transition-opacity duration-300 uppercase absolute bottom-[5px] left-1/2 transform -translate-x-1/2 text-[10px]`}>
                {text}
            </span>}
        </div>
    );
};

export default ColoredSocialLink