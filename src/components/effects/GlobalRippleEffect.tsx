import React, { useRef, useEffect } from 'react';
import { useTheme } from '../../hooks/useTheme';

interface RippleProps {
  ripples: Array<{ id: number; x: number; y: number; size: number }>;
}

const GlobalRippleEffect: React.FC<RippleProps> = ({ ripples }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const { theme } = useTheme();
  
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    
    const ctx = canvas.getContext('2d');
    if (!ctx) return;
    
    // Set canvas size to match window
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };
    
    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);
    
    // Animation loop
    let animationId: number;
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);
      
      // Draw each ripple
      ripples.forEach(ripple => {
        const elapsed = (Date.now() - ripple.id) / 1000;
        const progress = Math.min(1, elapsed);
        const opacity = Math.max(0, 1 - progress);
        const size = ripple.size * progress;
        
        // Set ripple style based on theme
        if (theme === 'light') {
          ctx.strokeStyle = `rgba(59, 130, 246, ${opacity * 0.4})`;
          ctx.fillStyle = `rgba(59, 130, 246, ${opacity * 0.1})`;
        } else {
          ctx.strokeStyle = `rgba(129, 140, 248, ${opacity * 0.4})`;
          ctx.fillStyle = `rgba(129, 140, 248, ${opacity * 0.1})`;
        }
        
        ctx.beginPath();
        ctx.arc(ripple.x, ripple.y, size, 0, Math.PI * 2);
        ctx.closePath();
        ctx.fill();
        ctx.stroke();
      });
      
      animationId = requestAnimationFrame(animate);
    };
    
    animate();
    
    return () => {
      window.removeEventListener('resize', resizeCanvas);
      cancelAnimationFrame(animationId);
    };
  }, [ripples, theme]);
  
  return (
    <canvas 
      ref={canvasRef} 
      className="fixed inset-0 pointer-events-none z-40"
      aria-hidden="true"
    />
  );
};

export default GlobalRippleEffect;