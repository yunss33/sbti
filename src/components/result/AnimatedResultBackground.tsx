import React, { useEffect, useRef } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
}

const AnimatedResultBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    // 设置画布大小
    const resizeCanvas = () => {
      canvas.width = window.innerWidth;
      canvas.height = window.innerHeight;
    };

    resizeCanvas();
    window.addEventListener('resize', resizeCanvas);

    // 粒子数组
    const particles: Particle[] = [];
    const colors = [
      '#6B46C1', // 深紫色
      '#FFD700', // 金色
      '#9F7AEA', // 浅紫色
      '#F6AD55', // 橙黄色
      '#805AD5'  // 紫色
    ];

    // 初始化粒子
    const initParticles = () => {
      particles.length = 0;
      for (let i = 0; i < 100; i++) {
        particles.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 5 + 2,
          speedX: Math.random() * 0.5 - 0.25,
          speedY: Math.random() * 0.5 - 0.25,
          color: colors[Math.floor(Math.random() * colors.length)],
          opacity: Math.random() * 0.7 + 0.3
        });
      }
    };

    initParticles();

    // 动画循环
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      // 绘制背景渐变
      const gradient = ctx.createLinearGradient(0, 0, 0, canvas.height);
      gradient.addColorStop(0, 'rgba(10, 10, 30, 0.9)');
      gradient.addColorStop(1, 'rgba(30, 10, 40, 1)');
      ctx.fillStyle = gradient;
      ctx.fillRect(0, 0, canvas.width, canvas.height);

      // 绘制粒子
      particles.forEach((particle, index) => {
        // 更新位置
        particle.x += particle.speedX;
        particle.y += particle.speedY;
        
        // 边界检测
        if (particle.x < 0 || particle.x > canvas.width) {
          particle.speedX *= -1;
        }
        if (particle.y < 0 || particle.y > canvas.height) {
          particle.speedY *= -1;
        }

        // 绘制粒子
        ctx.save();
        ctx.globalAlpha = particle.opacity;
        ctx.fillStyle = particle.color;
        ctx.beginPath();
        ctx.arc(particle.x, particle.y, particle.size, 0, Math.PI * 2);
        ctx.fill();
        ctx.restore();
      });

      // 绘制胜利效果
      drawVictoryEffect(ctx, canvas.width, canvas.height);

      requestAnimationFrame(animate);
    };

    // 绘制胜利效果
    const drawVictoryEffect = (ctx: CanvasRenderingContext2D, width: number, height: number) => {
      ctx.save();
      
      // 绘制放射状光芒
      const centerX = width / 2;
      const centerY = height / 2;
      const time = Date.now() * 0.001;
      
      for (let i = 0; i < 20; i++) {
        const angle = (i / 20) * Math.PI * 2 + time * 0.5;
        const length = 150 + Math.sin(time * 2 + i) * 50;
        const startX = centerX;
        const startY = centerY;
        const endX = centerX + Math.cos(angle) * length;
        const endY = centerY + Math.sin(angle) * length;
        
        const opacity = 0.3 + Math.sin(time * 3 + i) * 0.2;
        
        ctx.globalAlpha = opacity;
        ctx.strokeStyle = colors[i % colors.length];
        ctx.lineWidth = 2;
        ctx.beginPath();
        ctx.moveTo(startX, startY);
        ctx.lineTo(endX, endY);
        ctx.stroke();
      }
      
      // 绘制中心光环
      const pulseSize = 100 + Math.sin(time * 2) * 30;
      ctx.globalAlpha = 0.2;
      ctx.fillStyle = colors[0];
      ctx.beginPath();
      ctx.arc(centerX, centerY, pulseSize, 0, Math.PI * 2);
      ctx.fill();
      
      // 绘制第二个光环
      const pulseSize2 = 150 + Math.sin(time * 2 + Math.PI) * 30;
      ctx.globalAlpha = 0.1;
      ctx.fillStyle = colors[1];
      ctx.beginPath();
      ctx.arc(centerX, centerY, pulseSize2, 0, Math.PI * 2);
      ctx.fill();
      
      ctx.restore();
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, []);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default AnimatedResultBackground;