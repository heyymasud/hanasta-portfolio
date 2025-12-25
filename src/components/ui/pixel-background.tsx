"use client";

import React, { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";

export const PixelBackground = () => {
    const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
    const containerRef = useRef<HTMLDivElement>(null);
    const [gridSize, setGridSize] = useState({ rows: 0, cols: 0 });

    useEffect(() => {
        const handleResize = () => {
            if (!containerRef.current) return;
            const { clientWidth, clientHeight } = containerRef.current;
            // Size of each pixel block in px
            const blockSize = 50;
            const cols = Math.ceil(clientWidth / blockSize);
            const rows = Math.ceil(clientHeight / blockSize);
            setGridSize({ rows, cols });
        };

        handleResize();
        window.addEventListener("resize", handleResize);
        return () => window.removeEventListener("resize", handleResize);
    }, []);

    useEffect(() => {
        const handleMouseMove = (e: MouseEvent) => {
            // Optimization: only update if within view or simple throttle if needed
            // For now, raw updates for smoothness, Framer Motion handles the interpolation well
            setMousePos({ x: e.clientX, y: e.clientY });
        };
        window.addEventListener("mousemove", handleMouseMove);
        return () => window.removeEventListener("mousemove", handleMouseMove);
    }, []);

    // Create grid
    const pixels = [];
    for (let r = 0; r < gridSize.rows; r++) {
        for (let c = 0; c < gridSize.cols; c++) {
            pixels.push(
                <Pixel
                    key={`${r}-${c}`}
                    x={c * 50}
                    y={r * 50}
                    mouseX={mousePos.x}
                    mouseY={mousePos.y}
                />
            );
        }
    }

    return (
        <div
            ref={containerRef}
            className="fixed inset-0 -z-10 overflow-hidden pointer-events-none"
        >
            <div className="w-full h-full relative">
                {pixels}
            </div>
        </div>
    );
};

const Pixel = ({ x, y, mouseX, mouseY }: { x: number, y: number, mouseX: number, mouseY: number }) => {
    const dx = x + 25 - mouseX; // Center of pixel
    const dy = y + 25 - mouseY;
    const distance = Math.sqrt(dx * dx + dy * dy);

    // Activation radius
    const radius = 300;
    const intensity = Math.max(0, 1 - distance / radius);

    // Only render/animate if within range to save performance
    if (intensity === 0) return null;

    return (
        <motion.div
            className="absolute bg-cyan-500/30"
            style={{
                left: x,
                top: y,
                width: 50,
                height: 50,
                opacity: intensity,
                scale: 0.8 + (intensity * 0.2), // Slight scale up
            }}
            initial={false}
            animate={{
                opacity: intensity * 0.5, // Max opacity 0.5
                scale: 0.8 + (intensity * 0.2)
            }}
            transition={{ duration: 0.1 }}
        />
    )
}
