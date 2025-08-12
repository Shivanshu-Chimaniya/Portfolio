import React from 'react';

const SectionContainer: React.FC<{ bg?: string; children?: React.ReactNode }> = ({ bg = "transparent", children }) => {
    return <div className={`absolute w-full h-full bg-${bg}}`}>
        {children}
    </div>
}

export default SectionContainer