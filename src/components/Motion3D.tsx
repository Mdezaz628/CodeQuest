import React, { useRef, useState } from 'react';

interface Tilt3DCardProps {
  children: React.ReactNode;
  className?: string;
  onClick?: () => void;
  maxTilt?: number;
}

/**
 * Interactive 3D perspective hover card on fine-pointer desktop devices.
 * Never triggers unintended layout overflow on narrow touch viewports.
 */
export const Tilt3DCard: React.FC<Tilt3DCardProps> = ({
  children,
  className = '',
  onClick,
  maxTilt = 5,
}) => {
  const cardRef = useRef<HTMLDivElement | null>(null);
  const [style, setStyle] = useState<React.CSSProperties>({});

  const handleMove = (e: React.MouseEvent<HTMLDivElement>) => {
    if (typeof window !== 'undefined' && !window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
      return;
    }
    const el = cardRef.current;
    if (!el) return;
    const rect = el.getBoundingClientRect();
    const px = (e.clientX - rect.left) / rect.width;
    const py = (e.clientY - rect.top) / rect.height;
    const rotateY = (px - 0.5) * (maxTilt * 2);
    const rotateX = (0.5 - py) * (maxTilt * 2);

    setStyle({
      transform: `perspective(1000px) rotateX(${rotateX.toFixed(2)}deg) rotateY(${rotateY.toFixed(2)}deg) translateY(-2px)`,
    });
  };

  const handleLeave = () => {
    setStyle({
      transform: 'perspective(1000px) rotateX(0deg) rotateY(0deg) translateY(0px)',
    });
  };

  return (
    <div className="tilt-3d-wrap w-full min-w-0">
      <div
        ref={cardRef}
        onMouseMove={handleMove}
        onMouseLeave={handleLeave}
        onClick={onClick}
        style={style}
        className={`tilt-3d-surface studio-card studio-card-hover min-w-0 ${className}`}
      >
        {children}
      </div>
    </div>
  );
};

interface Scroll3DRevealProps {
  children: React.ReactNode;
  className?: string;
  delayMs?: number;
}

/**
 * Smooth 3D perspective entrance animation that always finishes visible (never stuck at opacity 0).
 */
export const Scroll3DReveal: React.FC<Scroll3DRevealProps> = ({
  children,
  className = '',
  delayMs = 0,
}) => {
  return (
    <div
      style={{ animationDelay: `${Math.min(delayMs, 240)}ms` }}
      className={`scroll-3d-enter min-w-0 ${className}`}
    >
      {children}
    </div>
  );
};
