import React, { type MouseEventHandler } from 'react'

const ColoredSocialLink: React.FC<{ className?: string; children?: React.ReactNode; onClick: MouseEventHandler }> = ({ className, ...rest }) => {
    return (
        <div
            className={`w-full pointer-events-auto rounded flex items-center justify-center p-3 hover:-translate-y-1 hover:scale-110  transition-transform duration-300`}
            {...rest}
        />
    );
};

export default ColoredSocialLink