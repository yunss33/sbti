import React, { useEffect, useRef } from 'react';

interface LiteratureElement {
  x: number;
  y: number;
  size: number;
  speed: number;
  opacity: number;
  text: string;
  color: string;
}

const AnimatedLiteratureElements: React.FC = () => {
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

    // 文学元素数组
    const elements: LiteratureElement[] = [];
    const literaryTerms = [
      '小说', '主角', '情节', '冲突', '高潮',
      '伏笔', '悬念', '人物', '背景', '主题',
      '意象', '象征', '隐喻', '拟人', '夸张',
      '伏笔', '照应', '反转', '悲剧', '喜剧',
      '爱情', '友情', '亲情', '勇气', '智慧'
    ];

    const colors = [
      '#6B46C1', // 深紫色
      '#FFD700', // 金色
      '#9F7AEA', // 浅紫色
      '#F6AD55', // 橙黄色
      '#805AD5'  // 紫色
    ];

    // 初始化元素
    const initElements = () => {
      elements.length = 0;
      for (let i = 0; i < 30; i++) {
        elements.push({
          x: Math.random() * canvas.width,
          y: Math.random() * canvas.height,
          size: Math.random() * 20 + 10,
          speed: Math.random() * 0.5 + 0.2,
          opacity: Math.random() * 0.7 + 0.3,
          text: literaryTerms[Math.floor(Math.random() * literaryTerms.length)],
          color: colors[Math.floor(Math.random() * colors.length)]
        });
      }
    };

    initElements();

    // 动画循环
    const animate = () => {
      ctx.clearRect(0, 0, canvas.width, canvas.height);

      elements.forEach((element, index) => {
        // 更新位置
        element.y -= element.speed;
        
        // 当元素移出画布时重新初始化
        if (element.y < -element.size) {
          elements[index] = {
            x: Math.random() * canvas.width,
            y: canvas.height + element.size,
            size: Math.random() * 20 + 10,
            speed: Math.random() * 0.5 + 0.2,
            opacity: Math.random() * 0.7 + 0.3,
            text: literaryTerms[Math.floor(Math.random() * literaryTerms.length)],
            color: colors[Math.floor(Math.random() * colors.length)]
          };
        }

        // 绘制元素
        ctx.save();
        ctx.globalAlpha = element.opacity;
        ctx.font = `${element.size}px serif`;
        ctx.fillStyle = element.color;
        ctx.textAlign = 'center';
        ctx.textBaseline = 'middle';
        ctx.fillText(element.text, element.x, element.y);
        ctx.restore();
      });

      requestAnimationFrame(animate);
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

export default AnimatedLiteratureElements;