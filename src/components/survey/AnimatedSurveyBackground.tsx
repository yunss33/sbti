import React, { useEffect, useRef, useState } from 'react';

interface Particle {
  x: number;
  y: number;
  size: number;
  speedX: number;
  speedY: number;
  color: string;
  opacity: number;
}

const AnimatedSurveyBackground: React.FC = () => {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [questionIndex, setQuestionIndex] = useState(0);

  // 模拟问题索引变化，实际应用中可以从props获取
  useEffect(() => {
    const interval = setInterval(() => {
      setQuestionIndex(prev => (prev + 1) % 10);
    }, 10000);

    return () => clearInterval(interval);
  }, []);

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
      for (let i = 0; i < 50; i++) {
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
      gradient.addColorStop(0, 'rgba(10, 10, 20, 0.8)');
      gradient.addColorStop(1, 'rgba(20, 10, 30, 0.9)');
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

      // 根据问题索引绘制不同的背景效果
      drawQuestionSpecificEffect(ctx, canvas.width, canvas.height, questionIndex);

      requestAnimationFrame(animate);
    };

    // 根据问题索引绘制特定效果
    const drawQuestionSpecificEffect = (ctx: CanvasRenderingContext2D, width: number, height: number, index: number) => {
      ctx.save();
      
      switch (index % 5) {
        case 0:
          // 绘制放射状线条
          for (let i = 0; i < 12; i++) {
            const angle = (i / 12) * Math.PI * 2;
            const startX = width / 2;
            const startY = height / 2;
            const endX = startX + Math.cos(angle) * 200;
            const endY = startY + Math.sin(angle) * 200;
            
            ctx.globalAlpha = 0.2;
            ctx.strokeStyle = colors[i % colors.length];
            ctx.lineWidth = 2;
            ctx.beginPath();
            ctx.moveTo(startX, startY);
            ctx.lineTo(endX, endY);
            ctx.stroke();
          }
          break;
        case 1:
          // 绘制旋转的多边形
          ctx.globalAlpha = 0.1;
          ctx.fillStyle = colors[0];
          ctx.translate(width / 2, height / 2);
          ctx.rotate(Date.now() * 0.0005);
          ctx.beginPath();
          for (let i = 0; i < 6; i++) {
            const angle = (i / 6) * Math.PI * 2;
            const x = Math.cos(angle) * 150;
            const y = Math.sin(angle) * 150;
            if (i === 0) {
              ctx.moveTo(x, y);
            } else {
              ctx.lineTo(x, y);
            }
          }
          ctx.closePath();
          ctx.fill();
          break;
        case 2:
          // 绘制脉冲效果
          const pulseSize = 100 + Math.sin(Date.now() * 0.001) * 50;
          ctx.globalAlpha = 0.1;
          ctx.fillStyle = colors[1];
          ctx.beginPath();
          ctx.arc(width / 2, height / 2, pulseSize, 0, Math.PI * 2);
          ctx.fill();
          break;
        case 3:
          // 绘制网格
          ctx.globalAlpha = 0.05;
          ctx.strokeStyle = colors[2];
          ctx.lineWidth = 1;
          for (let x = 0; x < width; x += 50) {
            ctx.beginPath();
            ctx.moveTo(x, 0);
            ctx.lineTo(x, height);
            ctx.stroke();
          }
          for (let y = 0; y < height; y += 50) {
            ctx.beginPath();
            ctx.moveTo(0, y);
            ctx.lineTo(width, y);
            ctx.stroke();
          }
          break;
        case 4:
          // 绘制流动的线条
          ctx.globalAlpha = 0.2;
          ctx.strokeStyle = colors[3];
          ctx.lineWidth = 2;
          for (let i = 0; i < 5; i++) {
            ctx.beginPath();
            for (let x = 0; x < width; x += 10) {
              const y = height / 2 + Math.sin(x * 0.01 + i + Date.now() * 0.0005) * 100;
              if (x === 0) {
                ctx.moveTo(x, y);
              } else {
                ctx.lineTo(x, y);
              }
            }
            ctx.stroke();
          }
          break;
      }
      
      ctx.restore();
    };

    animate();

    return () => {
      window.removeEventListener('resize', resizeCanvas);
    };
  }, [questionIndex]);

  return (
    <canvas
      ref={canvasRef}
      className="absolute top-0 left-0 w-full h-full pointer-events-none"
      style={{ zIndex: 1 }}
    />
  );
};

export default AnimatedSurveyBackground;