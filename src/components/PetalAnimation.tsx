import { useEffect, useRef } from 'react';

const PETAL_COLORS = ['#ffb7c5', '#ff8da1', '#ff9eb5', '#f8a4b8', '#e4717a', '#ffc1cc'];
const PETALS_COUNT = 20;

interface Petal {
  el: HTMLDivElement;
  reset: () => void;
}

export default function PetalAnimation() {
  const containerRef = useRef<HTMLDivElement>(null);
  const petalsRef = useRef<Petal[]>([]);

  useEffect(() => {
    if (!containerRef.current) return;
    const container = containerRef.current;

    for (let i = 0; i < PETALS_COUNT; i++) {
      const el = document.createElement('div');
      el.className = 'petal';

      // 随机花瓣颜色
      const color = PETAL_COLORS[Math.floor(Math.random() * PETAL_COLORS.length)];

      // 花瓣形状（CSS 椭圆形 + 旋转）
      const w = 8 + Math.random() * 10;
      const h = w * 1.4;
      el.style.width = `${w}px`;
      el.style.height = `${h}px`;
      el.style.background = color;
      el.style.borderRadius = `${w * 0.2}px ${w}px ${w * 0.2}px ${w * 0.2}px`;
      el.style.opacity = '0';
      el.style.left = `${Math.random() * 100}vw`;

      const reset = () => {
        const duration = 8 + Math.random() * 10;
        const delay = Math.random() * 15;
        const drift = -60 + Math.random() * 120;
        const rotation = 360 + Math.random() * 720;
        const left = Math.random() * 100;

        el.style.setProperty('--duration', `${duration}s`);
        el.style.setProperty('--delay', `${delay}s`);
        el.style.setProperty('--drift', `${drift}px`);
        el.style.setProperty('--rotation', `${rotation}deg`);
        el.style.left = `${left}vw`;
        el.style.animation = 'none';

        // 强制重排
        void el.offsetWidth;
        el.style.animation = `petalFall ${duration}s linear ${delay}s infinite`;
      };

      reset();
      const petal: Petal = { el, reset };
      petalsRef.current.push(petal);
      container.appendChild(el);
    }

    return () => {
      petalsRef.current.forEach((p) => p.el.remove());
      petalsRef.current = [];
    };
  }, []);

  return (
    <div
      ref={containerRef}
      className="fixed inset-0 pointer-events-none overflow-hidden"
      style={{ zIndex: 10 }}
      aria-hidden="true"
    />
  );
}
