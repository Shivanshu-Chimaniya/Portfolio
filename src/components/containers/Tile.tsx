import React from 'react'
import TileContainer from './TileContainer';

interface TileProps {
    children?: React.ReactNode;
    pos: string;
    size: string;
    padding?: string;
    classes?: string;
    animationDelay?: number;
}

const Tile: React.FC<TileProps> = ({ pos, size, padding = "p-4", classes = "", children, animationDelay = 0 }) => {
    return (
        <TileContainer pos={pos} size={size}>
            <div
                className={`${padding} w-full h-full border-[var(--tile)] bg-tile border-2 ${classes} overflow-scroll
                     shadow-(--tile-shadow)`}
                style={{
                    scrollbarWidth: "none",
                    animationDelay: `${animationDelay}ms`,
                    animationFillMode: 'forwards',
                    borderRadius: 'var(--rounded-tile)'
                }}
            >
                {children}
            </div>
        </TileContainer>
    )
}

export default Tile