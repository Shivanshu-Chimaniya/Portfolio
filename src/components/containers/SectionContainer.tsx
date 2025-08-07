import React from 'react'

const SectionContainer: React.FC<{ children?: React.ReactNode }> = ({ children }) => {
    return <div className="absolute w-full h-full overflow-hidden bg-transparent">
        {children}
    </div>
}

export default SectionContainer