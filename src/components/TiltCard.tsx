import React, { useRef, useState } from 'react';

interface TiltCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  float?: boolean;
  floatDelay?: number;
}

export const TiltCard: React.FC<TiltCardProps> = ({
  children,
  className = '',
  onClick,
  float = false,
  floatDelay = 0,
}) => {
  const cardRef = useRef<HTMLDivElement>(null);
  const [glare, setGlare] = useState({ x: 50, y: 50, active: false });

  const handleMouseMove = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    setGlare({
      x: ((e.clientX - rect.left) / rect.width) * 100,
      y: ((e.clientY - rect.top) / rect.height) * 100,
      active: true,
    });
  };

  const handleMouseLeave = () => {
    setGlare({ x: 50, y: 50, active: false });
  };

  const cardBody = (
    <div
      ref={cardRef}
      role={onClick ? 'button' : undefined}
      tabIndex={onClick ? 0 : undefined}
      onClick={onClick}
      onKeyDown={
        onClick
          ? (e) => {
              if (e.key === 'Enter' || e.key === ' ') {
                e.preventDefault();
                onClick();
              }
            }
          : undefined
      }
      onMouseMove={handleMouseMove}
      onMouseLeave={handleMouseLeave}
      className={`zg-glass zg-card-lift relative h-full overflow-hidden ${
        onClick ? 'cursor-pointer text-left' : ''
      } ${className}`}
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 transition-opacity duration-200 z-10"
        style={{
          opacity: glare.active ? 1 : 0,
          background: `radial-gradient(circle 280px at ${glare.x}% ${glare.y}%, rgba(var(--plat-rgb), 0.14), rgba(var(--em2-rgb), 0.05) 48%, transparent 80%)`,
        }}
      />
      <div className="relative z-20 h-full">{children}</div>
    </div>
  );

  if (float) {
    return (
      <div
        className="zg-card-float-wrap h-full"
        style={{ animationDelay: `${floatDelay}s` }}
      >
        {cardBody}
      </div>
    );
  }

  return cardBody;
};
