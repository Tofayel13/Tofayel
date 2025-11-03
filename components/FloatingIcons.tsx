
import React from 'react';

const icons = [
    { icon: '📊', size: 'text-4xl', duration: '15s', delay: '0s', position: { top: '20%', left: '10%' } },
    { icon: '📈', size: 'text-3xl', duration: '20s', delay: '-5s', position: { top: '30%', left: '85%' } },
    { icon: '💬', size: 'text-5xl', duration: '18s', delay: '-2s', position: { top: '70%', left: '15%' } },
    { icon: '🤖', size: 'text-4xl', duration: '22s', delay: '-10s', position: { top: '60%', left: '90%' } },
    { icon: '🎯', size: 'text-3xl', duration: '16s', delay: '-7s', position: { top: '85%', left: '50%' } },
];

export const FloatingIcons = () => {
    return (
        <div className="absolute inset-0 w-full h-full pointer-events-none z-0">
            {icons.map((item, index) => (
                <div
                    key={index}
                    className="absolute opacity-20"
                    style={{
                        ...item.position,
                        animation: `float-icon ${item.duration} ${item.delay} infinite ease-in-out`,
                    }}
                >
                    <span className={item.size}>{item.icon}</span>
                </div>
            ))}
            <style>{`
                @keyframes float-icon {
                    0%, 100% { transform: translateY(0px) rotate(0deg); }
                    50% { transform: translateY(-20px) rotate(10deg); }
                }
            `}</style>
        </div>
    );
};
