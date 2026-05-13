'use client';

import { useEffect, useState, useRef, useCallback, useMemo } from 'react';

const quote = "I'm rooted but I flow.Life is a journey, discover your way in the desired.What we gain is mere luck; what we lose is life itself.The rest of the world was black and white, but we were in screaming colour.Open yourself to all accidents.Good things take time; that's why I'm always late.A women needs a man like a fish needs a bicycle.To see the world, things dangerous to come to, to see behind walls, to draw closer, to find each other and to feel. That is the purpose of life.To strive, to seek, to find, and not to yield.i can do it with a broken heart.Everything you lose is a step you takeYou're On Your Own,Kid.Pain is temporary.The world is my oyster, which I with sword will open.";

interface Ripple {
  id: number;
  x: number;
  y: number;
  size: number;
  opacity: number;
}

export default function Poster() {
  const [ripples, setRipples] = useState<Ripple[]>([]);
  const [waveOffset, setWaveOffset] = useState(0);
  const [fallingChars, setFallingChars] = useState<{ char: string; x: number; targetX: number; id: number }[]>([]);
  const containerRef = useRef<HTMLDivElement>(null);
  const rippleIdRef = useRef(0);
  const charIdRef = useRef(0);
  const textRef = useRef<HTMLDivElement>(null);
  const charPositionsRef = useRef<Map<number, { x: number; y: number }>>(new Map());

  const updateCharPositions = useCallback(() => {
    if (!textRef.current) return;
    const chars = textRef.current.querySelectorAll('.bottom-char');
    const newPositions = new Map<number, { x: number; y: number }>();
    chars.forEach((char, i) => {
      const rect = char.getBoundingClientRect();
      const containerRect = containerRef.current?.getBoundingClientRect();
      if (containerRect) {
        newPositions.set(i, {
          x: rect.left + rect.width / 2 - containerRect.left,
          y: rect.top + rect.height / 2 - containerRect.top,
        });
      }
    });
    charPositionsRef.current = newPositions;
  }, []);

  const generateFallingLetter = useCallback(() => {
    const positions = charPositionsRef.current;
    if (positions.size === 0) return;

    const randomIndex = Math.floor(Math.random() * quote.length);
    const targetPos = positions.get(randomIndex);
    if (!targetPos) return;

    const startX = Math.random() * (window.innerWidth - 100) + 50;

    setFallingChars(prev => [
      ...prev,
      {
        char: quote[randomIndex],
        x: startX,
        targetX: targetPos.x,
        id: charIdRef.current++,
      }
    ]);

    // 创建涟漪
    const rippleId = rippleIdRef.current++;
    setTimeout(() => {
      setRipples(prev => [...prev, {
        id: rippleId,
        x: targetPos.x,
        y: targetPos.y,
        size: 0,
        opacity: 0.7,
      }]);
    }, 1800);
  }, []);

  const removeFallingChar = useCallback((id: number) => {
    setFallingChars(prev => prev.filter(c => c.id !== id));
  }, []);

  useEffect(() => {
    updateCharPositions();

    const handleResize = () => updateCharPositions();
    window.addEventListener('resize', handleResize);

    // 海浪波动动画
    let frame = 0;
    const waveInterval = setInterval(() => {
      frame += 0.025;
      setWaveOffset(Math.sin(frame) * 2 + Math.sin(frame * 1.5) * 1.2);
    }, 16);

    // 定期生成掉落字母
    const letterInterval = setInterval(() => {
      if (fallingChars.length < 8) {
        generateFallingLetter();
      }
    }, 300);

    return () => {
      window.removeEventListener('resize', handleResize);
      clearInterval(waveInterval);
      clearInterval(letterInterval);
    };
  }, [updateCharPositions, generateFallingLetter, fallingChars.length]);

  // 涟漪动画
  useEffect(() => {
    const interval = setInterval(() => {
      setRipples(prev => prev.map(r => ({
        ...r,
        size: r.size + 2.5,
        opacity: r.opacity - 0.015,
      })).filter(r => r.opacity > 0));
    }, 16);
    return () => clearInterval(interval);
  }, []);

  const charArray = useMemo(() => quote.split(''), []);

  return (
    <div ref={containerRef} className="w-screen h-screen bg-white relative overflow-hidden">
      {/* 丝印纹理背景 */}
      <div className="absolute inset-0" style={{
        backgroundImage: `url("data:image/svg+xml,%3Csvg viewBox='0 0 200 200' xmlns='http://www.w3.org/2000/svg'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='0.7' numOctaves='3' stitchTiles='stitch'/%3E%3C/filter%3E%3Crect width='100%25' height='100%25' filter='url(%23n)'/%3E%3C/svg%3E")`,
        opacity: 0.04,
        backgroundRepeat: 'repeat',
        backgroundSize: '100px 100px',
      }} />

      {/* 底部文字 - 波浪波动 */}
      <div
        className="absolute bottom-0 left-0 right-0"
        style={{
          transform: `translateY(${waveOffset}px)`,
          paddingBottom: '60px',
        }}
      >
        <div
          ref={textRef}
          className="text-center whitespace-nowrap px-8 py-6"
          style={{
            overflowX: 'auto',
            overflowY: 'hidden',
          }}
        >
          <span className="text-[#7EC8E3]" style={{
            fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
            fontFamily: 'Georgia, "Times New Roman", serif',
            letterSpacing: '0.03em',
            lineHeight: '2.2',
          }}>
            {charArray.map((char, i) => (
              <span
                key={i}
                className="bottom-char inline-block"
                style={{
                  textShadow: '0 0 6px rgba(126, 200, 227, 0.35)',
                }}
              >
                {char}
              </span>
            ))}
          </span>
        </div>
      </div>

      {/* 掉落字母 */}
      {fallingChars.map((item) => (
        <div
          key={item.id}
          className="absolute pointer-events-none text-[#7EC8E3] falling-char"
          style={{
            left: item.x,
            top: -30,
            fontSize: 'clamp(1rem, 1.8vw, 1.2rem)',
            fontFamily: 'Georgia, "Times New Roman", serif',
            textShadow: '0 0 12px rgba(126, 200, 227, 0.6)',
            animation: `fallDown 2s cubic-bezier(0.25, 0.46, 0.45, 0.94) forwards`,
            '--target-x': `${item.targetX - item.x}px`,
          } as React.CSSProperties}
          onAnimationEnd={() => removeFallingChar(item.id)}
        >
          {item.char}
        </div>
      ))}

      {/* 涟漪效果 */}
      {ripples.map((ripple) => (
        <div
          key={ripple.id}
          className="absolute rounded-full pointer-events-none"
          style={{
            left: ripple.x - ripple.size / 2,
            top: ripple.y - ripple.size / 2,
            width: ripple.size,
            height: ripple.size,
            border: `2px solid rgba(126, 200, 227, ${ripple.opacity})`,
            background: `radial-gradient(circle, rgba(126, 200, 227, ${ripple.opacity * 0.2}) 0%, transparent 70%)`,
          }}
        />
      ))}

      <style jsx global>{`
        .falling-char {
          animation-name: fallDown;
          animation-fill-mode: forwards;
        }

        @keyframes fallDown {
          0% {
            transform: translateY(0) translateX(0);
            opacity: 1;
          }
          80% {
            opacity: 0.9;
          }
          100% {
            transform: translateY(calc(100vh - 180px)) translateX(var(--target-x, 0));
            opacity: 0;
          }
        }

        .bottom-char {
          display: inline-block;
          transition: transform 0.3s ease, text-shadow 0.3s ease;
        }
      `}</style>
    </div>
  );
}
