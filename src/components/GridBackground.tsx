import React, { useState, useEffect, useCallback } from 'react';



const GridBackground: React.FC = () => {
    const [dimensions, setDimensions] = useState({ cols: 20, rows: 15 });
    const [cellSize, setCellSize] = useState(80);

    const gridOpacity = 0.1;
    const hoverOpacity = 0.5;

    const calculateGridDimensions = useCallback(() => {
        let cols = 0, rows = 0;
        if (window.innerWidth >= 600) {
            const totalPixels = window.innerWidth * window.innerHeight;
            const targetCells = 300;
            const idealCellArea = totalPixels / targetCells;
            let newCellSize = Math.round(Math.max(40, Math.sqrt(idealCellArea)) / 10) * 10;
            setCellSize(newCellSize);
            cols = Math.ceil(window.innerWidth / newCellSize);
            rows = Math.ceil(window.innerHeight / newCellSize);
        }
        return { cols, rows };
    }, [cellSize]);

    useEffect(() => {
        // Set initial dimensions
        setDimensions(calculateGridDimensions());

        // Handle window resize
        const handleResize = () => {
            setDimensions(calculateGridDimensions());
        };

        window.addEventListener('resize', handleResize);

        // Cleanup
        return () => {
            window.removeEventListener('resize', handleResize);
        };
    }, [calculateGridDimensions]);

    // Generate grid cells array based on current dimensions
    const cells = Array.from({ length: dimensions.rows * dimensions.cols }, (_, i) => i);
    if (window.innerWidth < 600) return <></>;
    return (
        <div
            className="absolute inset-0 pointer-events-none overflow-hidden grid-background"
            style={{
                '--grid-opacity': gridOpacity,
                '--cell-size': `${cellSize}px`
            } as React.CSSProperties}
        >
            <div
                className="grid pointer-events-auto w-full h-full"
                style={{
                    gridTemplateColumns: `repeat(${dimensions.cols}, ${cellSize}px)`,
                    gridTemplateRows: `repeat(${dimensions.rows}, ${cellSize}px)`,
                }}
            >
                {cells.map((i) => (
                    <div
                        key={i}
                        className="bg-transparent hover:bg-grid-cell-hover transition-colors duration-1800 ease-out hover:duration-300"
                        style={{
                            '--tw-bg-opacity': hoverOpacity
                        } as React.CSSProperties}
                    />
                ))}
            </div>
        </div>
    );
};

export default GridBackground;