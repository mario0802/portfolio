import { useEffect, useRef } from "react";
import { usePrefersReducedMotion } from "@/hooks";

interface Particle {
    x: number;
    y: number;
    radius: number;
    speedX: number;
    speedY: number;
    opacity: number;
    color: string;
}

const PARTICLE_COUNT = 40;
const RED = "239,68,68";
const WHITE = "255,255,255";

const createParticle = (width: number, height: number): Particle => ({
    x: Math.random() * width,
    y: Math.random() * height,
    radius: Math.random() * 120 + 40,
    speedX: (Math.random() - 0.5) * 0.6,
    speedY: (Math.random() - 0.5) * 0.6,
    opacity: Math.random() * 0.15 + 0.05,
    color: Math.random() > 0.7 ? RED : WHITE,
});

const drawParticle = (ctx: CanvasRenderingContext2D, p: Particle) => {
    const gradient = ctx.createRadialGradient(p.x, p.y, 0, p.x, p.y, p.radius);
    gradient.addColorStop(0, `rgba(${p.color}, ${p.opacity})`);
    gradient.addColorStop(1, `rgba(${p.color}, 0)`);
    ctx.fillStyle = gradient;
    ctx.beginPath();
    ctx.arc(p.x, p.y, p.radius, 0, Math.PI * 2);
    ctx.fill();
};

/** Soft drifting light blobs behind the whole site. Static when motion is reduced. */
export const AnimatedBackground = () => {
    const canvasRef = useRef<HTMLCanvasElement>(null);
    const reducedMotion = usePrefersReducedMotion();

    useEffect(() => {
        const canvas = canvasRef.current;
        const ctx = canvas?.getContext("2d");
        if (!canvas || !ctx) return;

        let animationId = 0;
        const resize = () => {
            canvas.width = window.innerWidth;
            canvas.height = window.innerHeight;
        };
        resize();

        const particles = Array.from({ length: PARTICLE_COUNT }, () => createParticle(canvas.width, canvas.height));

        const render = () => {
            ctx.clearRect(0, 0, canvas.width, canvas.height);
            particles.forEach((p) => drawParticle(ctx, p));
        };

        const animate = () => {
            particles.forEach((p) => {
                p.x += p.speedX;
                p.y += p.speedY;
                const outOfBounds =
                    p.x < -p.radius || p.x > canvas.width + p.radius || p.y < -p.radius || p.y > canvas.height + p.radius;
                if (outOfBounds) Object.assign(p, createParticle(canvas.width, canvas.height));
            });
            render();
            animationId = requestAnimationFrame(animate);
        };

        const onResize = () => {
            resize();
            if (reducedMotion) render();
        };
        window.addEventListener("resize", onResize);

        if (reducedMotion) render();
        else animate();

        return () => {
            cancelAnimationFrame(animationId);
            window.removeEventListener("resize", onResize);
        };
    }, [reducedMotion]);

    return <canvas ref={canvasRef} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
};
