
import React from 'react';

export const BackgroundParticles = () => {
    const particles = Array.from({ length: 30 }); // Create 30 particles

    return (
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0">
            {particles.map((_, i) => {
                const style = {
                    '--particle-size': `${Math.random() * 3 + 1}px`,
                    '--particle-left-start': `${Math.random() * 100}%`,
                    '--particle-left-end': `${Math.random() * 100}%`,
                    '--animation-duration': `${Math.random() * 20 + 15}s`,
                    '--animation-delay': `${Math.random() * -20}s`,
                };
                return (
                    <div
                        key={i}
                        className="particle"
                        style={style as React.CSSProperties}
                    ></div>
                );
            })}
            <style>{`
                @keyframes float {
                    0% {
                        transform: translateY(100vh) translateX(var(--particle-left-start));
                        opacity: 0;
                    }
                    25% {
                        opacity: 1;
                    }
                    75% {
                        opacity: 1;
                    }
                    100% {
                        transform: translateY(-100vh) translateX(var(--particle-left-end));
                        opacity: 0;
                    }
                }
                .particle {
                    position: absolute;
                    bottom: -100px;
                    width: var(--particle-size);
                    height: var(--particle-size);
                    background-color: rgba(139, 92, 246, 0.4);
                    border-radius: 50%;
                    animation: float var(--animation-duration) var(--animation-delay) linear infinite;
                    box-shadow: 0 0 10px rgba(139, 92, 246, 0.5), 0 0 20px rgba(59, 130, 246, 0.5);
                }
            `}</style>
        </div>
    );
};
