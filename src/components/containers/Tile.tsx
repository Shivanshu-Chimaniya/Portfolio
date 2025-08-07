import React from 'react'
import TileContainer from './TileContainer';

const Tile: React.FC<{ children?: React.ReactNode; pos: string; size: string, padding?: string; classes?: string }> = ({ pos, size, padding = "p-4", classes = "", children }) => {
    return (
        <TileContainer pos={pos} size={size}>
            <div className={`${padding} w-full h-full rounded-lg border-white/10 bg-white/10 border-2 ${classes} overflow-scroll`} style={{ scrollbarWidth: "none" }}>
                {children}
            </div>
        </TileContainer>
    )
}

export default Tile