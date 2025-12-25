"use client";

import { useEffect, useRef } from "react";

export function ParticleBackground() {
    const canvasRef = useRef<HTMLCanvasElement>(null);

    useEffect(() => {
        const canvas = canvasRef.current;
        if (!canvas) return;

        const ctx = canvas.getContext("2d");
        if (!ctx) return;

        // Use parent container dimensions if possible, or window if fixed
        let width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
        let height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;

        // Mouse state
        const mouse = { x: width / 2, y: height / 2, active: false };

        const particles: Particle[] = [];
        const particleCount = 100;

        class Particle {
            x: number;
            y: number;
            vx: number;
            vy: number;
            size: number;
            color: string;
            baseX: number;
            baseY: number;
            density: number;

            constructor() {
                this.x = Math.random() * width;
                this.y = Math.random() * height;
                this.baseX = this.x;
                this.baseY = this.y;
                this.vx = (Math.random() - 0.5) * 0.5;
                this.vy = (Math.random() - 0.5) * 0.5;
                this.size = Math.random() * 2 + 1;
                this.density = (Math.random() * 30) + 1;
                this.color = Math.random() > 0.5
                    ? "rgba(6, 182, 212, 0.8)"
                    : "rgba(124, 58, 237, 0.8)";
            }

            update() {
                this.x += this.vx;
                this.y += this.vy;

                if (this.x < 0 || this.x > width) this.vx *= -1;
                if (this.y < 0 || this.y > height) this.vy *= -1;

                if (mouse.active) {
                    const dx = mouse.x - this.x;
                    const dy = mouse.y - this.y;
                    const distance = Math.sqrt(dx * dx + dy * dy);
                    const forceDirectionX = dx / distance;
                    const forceDirectionY = dy / distance;

                    const maxDistance = 250;
                    if (distance < maxDistance) {
                        const force = (maxDistance - distance) / maxDistance;
                        const directionX = forceDirectionX * force * this.density * 0.5;
                        const directionY = forceDirectionY * force * this.density * 0.5;

                        this.x += directionX;
                        this.y += directionY;
                    }
                }
            }

            draw() {
                if (!ctx) return;
                ctx.beginPath();
                ctx.arc(this.x, this.y, this.size, 0, Math.PI * 2);
                ctx.fillStyle = this.color;
                ctx.fill();
            }
        }

        const init = () => {
            particles.length = 0;
            const count = width < 768 ? 50 : 100; // Adjusted based on container width
            for (let i = 0; i < count; i++) {
                particles.push(new Particle());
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
            width = canvas.width = canvas.parentElement?.clientWidth || window.innerWidth;
            height = canvas.height = canvas.parentElement?.clientHeight || window.innerHeight;
            init();
        };

        const handleMouseMove = (e: MouseEvent) => {
            // Adjust mouse pos relative to canvas if inside a container
            const rect = canvas.getBoundingClientRect();
            mouse.x = e.clientX - rect.left;
            mouse.y = e.clientY - rect.top;
            mouse.active = true;
        };

        const handleMouseLeave = () => {
            mouse.active = false;
        }

        window.addEventListener("resize", handleResize);
        // Attach listeners to canvas/window. 
        // Since we want cursor effect inside the hero, attaching to window is okay or container. 
        // But Hero is usually full screen. Let's keep it simple.
        // Actually, distinct from visual, if it's ONLY hero, we should listen to mouse relative to the hero section?
        // The previous implementation was fixed inset-0.
        // If I put it in Hero, it will be absolute inset-0 of Hero.
        // And mouse coordinates need to be correct.

        // Better to attach to the canvas parent or window but map coordinates correctly.
        // I'll attach to window but calculate offset in the handler if needed, 
        // BUT since it's "follow cursor", user probably expects it to work when they are over the hero section.

        // Let's attach to the canvas element itself or its parent? No, mousemove on canvas only fires when over it.
        // That's what we want.
        canvas.addEventListener("mousemove", handleMouseMove);
        canvas.addEventListener("mouseleave", handleMouseLeave);

        init();
        animate();

        return () => {
            window.removeEventListener("resize", handleResize);
            canvas.removeEventListener("mousemove", handleMouseMove);
            canvas.removeEventListener("mouseleave", handleMouseLeave);
        };
    }, []);

    return (
        <canvas
            ref={canvasRef}
            className="absolute inset-0 z-0 bg-transparent"
            style={{ pointerEvents: 'auto' }} // Needs events for mouse interaction
        />
    );
}
