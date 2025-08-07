import React from 'react'

const TileContainer: React.FC<{ children?: React.ReactNode; pos: string; size: string }> = ({ pos, size, children }) => {
    return (
        <div className={`absolute ${pos} ${size} rounded-lg p-1`}>
            {children}
        </div>
    )
}

export default TileContainer