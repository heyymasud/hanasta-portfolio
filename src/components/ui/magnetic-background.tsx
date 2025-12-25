"use client";

import { useEffect, useRef } from "react";

export function MagneticBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        let width = canvas.width = window.innerWidth;
        let height = canvas.height = window.innerHeight;

        let mouseX = width / 2;
        let mouseY = height / 2;

        const particles: Particle[] = [];
        const gridSize = 40; // Spacing between points

        class Particle {
            x: number;
            y: number;
            baseX: number;
            baseY: number;
            angle: number;
            distance: number;
            color: string;

            constructor(x: number, y: number) {
                this.x = x;
                this.y = y;
                this.baseX = x;
                this.baseY = y;
                this.angle = 0;
                this.distance = 0;
                // Randomly assign cyan or violet for that tech feel
                this.color = Math.random() > 0.5 ? "rgba(6, 182, 212, 0.5)" : "rgba(124, 58, 237, 0.5)";
            }

            update() {
                const dx = mouseX - this.baseX;
                const dy = mouseY - this.baseY;

                // Calculate distance and angle to mouse
                const distance = Math.sqrt(dx * dx + dy * dy);
                const angle = Math.atan2(dy, dx);

                // Physics: Pull mostly towards original position, but influence by mouse
                // "Antigravity" feel: Field lines orienting
                this.angle = angle;

                // Optional: Move slightly towards mouse if close
                const maxDistance = 300;
                const force = (maxDistance - distance) / maxDistance;
                const forceDirectionX = Math.cos(angle);
                const forceDirectionY = Math.sin(angle);

                if (distance < maxDistance) {
                    // Move slightly towards mouse
                    this.x -= forceDirectionX * force * 5;
                    this.y -= forceDirectionY * force * 5;
                } else {
                    // Return to base
                    if (this.x !== this.baseX) {
                        this.x -= (this.x - this.baseX) * 0.1;
                    }
                    if (this.y !== this.baseY) {
                        this.y -= (this.y - this.baseY) * 0.1;
                    }
                }
            }

            draw() {
                if (!ctx) return;
                ctx.save();
                ctx.translate(this.x, this.y);
                ctx.rotate(this.angle);

                // Draw a small dash/line like iron filings
                ctx.beginPath();
                ctx.moveTo(-6, 0); // Length of dash
                ctx.lineTo(6, 0);
                ctx.strokeStyle = this.color;
                ctx.lineWidth = 2;
                ctx.lineCap = "round";
                ctx.stroke();

                ctx.restore();
            }
        }

        const init = () => {
            particles.length = 0;
            const rows = Math.ceil(height / gridSize);
            const cols = Math.ceil(width / gridSize);

            for (let i = 0; i < rows; i++) {
                for (let j = 0; j < cols; j++) {
                    particles.push(new Particle(j * gridSize, i * gridSize));
                }
            }
        };

        const animate = () => {
            ctx.clearRect(0, 0, width, height);
            particles.forEach(p => {
                p.update();
                p.draw();
            });
            requestAnimationFrame(animate);
        };

        const handleResize = () => {
            width = canvas.width = window.innerWidth;
            height = canvas.height = window.innerHeight;
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            mouseX = e.clientX;
            mouseY = e.clientY;
        };

        window.addEventListener("resize", handleResize);
        window.addEventListener("mousemove", handleMouseMove);

        init();
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            window.removeEventListener("mousemove", handleMouseMove);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="fixed inset-0 -z-10 bg-black"
            style={{ pointerEvents: 'none' }}
        />
    );
}
