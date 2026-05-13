'use client';

import { useState, useEffect, useRef, useCallback } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';

const quotes = [
  "Life is a journey, discover your way in the desired.",
  "What we gain is mere luck; what we lose is life itself.",
  "The rest of the world was black and white, but we were in screaming colour.",
  "Open yourself to all accidents.",
  "Good things take time; that's why I'm always late.",
  "A women needs a man like a fish needs a bicycle.",
  "To see the world, things dangerous to come to, to see behind walls,",
  "to draw closer, to find each other and to feel. That is the purpose of life.",
  "To strive, to seek, to find, and not to yield.",
  "I can do it with a broken heart.",
  "Everything you lose is a step you take.",
  "You're On Your Own, Kid.",
  "Pain is temporary.",
  "The world is my oyster, which I with sword will open."
];

const fallingLetters = "ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz".split('');

interface PuzzlePiece {
  id: number;
  x: number;
  y: number;
  rotate: number;
  backgroundPosition: string;
  link: string;
  label: string;
}

export default function Home() {
  const { t, lang, setLang } = useLanguage();
  const [isAssembled, setIsAssembled] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [fallingChars, setFallingChars] = useState<{id: number, char: string, x: number, delay: number}[]>([]);
  const [ripples, setRipples] = useState<{id: number, x: number, y: number, key: number}[]>([]);
  const [showContactModal, setShowContactModal] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [cards, setCards] = useState<{id: number, text: string, x: number, y: number, name: string}[]>([]);
  const [cardName, setCardName] = useState('');
  const [draggedCard, setDraggedCard] = useState<number | null>(null);
  const [showSecretPanel, setShowSecretPanel] = useState(false);
  const containerRef = useRef<HTMLDivElement>(null);

  // Initial scattered positions
  const initialPieces: PuzzlePiece[] = [
    { id: 0, x: -60, y: -80, rotate: -8, backgroundPosition: '0% 0%', link: '/about', label: 'About' },
    { id: 1, x: 60, y: -60, rotate: 6, backgroundPosition: '50% 0%', link: '/experience', label: 'Experience' },
    { id: 2, x: -80, y: 40, rotate: 4, backgroundPosition: '0% 50%', link: '/project', label: 'Project' },
    { id: 3, x: 80, y: 60, rotate: -5, backgroundPosition: '50% 50%', link: '/now', label: 'Now' },
  ];

  const [pieces, setPieces] = useState(initialPieces);

  // Toggle puzzle assembly
  const toggleAssembly = useCallback(() => {
    if (isAssembled) {
      setPieces(initialPieces);
      setShowQuote(false);
    } else {
      setPieces(pieces.map(p => ({ ...p, x: 0, y: 0, rotate: 0 })));
      setTimeout(() => setShowQuote(true), 500);
    }
    setIsAssembled(!isAssembled);
  }, [isAssembled]);

  // Click on piece to navigate
  const handlePieceClick = (e: React.MouseEvent, piece: PuzzlePiece) => {
    if (!isAssembled) return;
    e.preventDefault();
    window.location.href = piece.link;
  };

  // Generate falling letters
  useEffect(() => {
    const interval = setInterval(() => {
      const newChar = fallingLetters[Math.floor(Math.random() * fallingLetters.length)];
      setFallingChars(prev => [...prev.slice(-20), {
        id: Date.now(),
        char: newChar,
        x: Math.random() * 100,
        delay: 0
      }]);
    }, 800);

    return () => clearInterval(interval);
  }, []);

  // Remove falling characters after animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setFallingChars(prev => prev.slice(1));
    }, 4000);
    return () => clearTimeout(timer);
  }, [fallingChars]);

  // Handle typing
  const handleTyping = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && typingText.trim()) {
      const rect = (e.target as HTMLInputElement).getBoundingClientRect();
      setCards(prev => [...prev, {
        id: Date.now(),
        text: typingText,
        x: rect.left + Math.random() * 100 - 50,
        y: rect.top - 100,
        name: cardName || 'Anonymous'
      }]);
      setTypingText('');
    }
  };

  // Drag cards
  const handleCardDrag = (e: React.MouseEvent, cardId: number) => {
    e.preventDefault();
    setDraggedCard(cardId);
  };

  useEffect(() => {
    if (draggedCard === null) return;

    const handleMouseMove = (e: MouseEvent) => {
      setCards(prev => prev.map(c =>
        c.id === draggedCard ? { ...c, x: e.clientX, y: e.clientY } : c
      ));
    };

    const handleMouseUp = () => {
      setDraggedCard(null);
    };

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggedCard]);

  return (
    <main
      ref={containerRef}
      className="min-h-screen bg-[#F8F5F0] relative overflow-hidden cursor-custom"
      style={{
        cursor: `url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='24' height='24' viewBox='0 0 24 24'%3E%3Ccircle cx='12' cy='12' r='8' fill='none' stroke='%237BA3C9' stroke-width='2'/%3E%3Ccircle cx='12' cy='12' r='2' fill='%237BA3C9'/%3E%3C/svg%3E"), auto`
      }}
    >
      {/* 复古网格背景 */}
      <div className="absolute inset-0 opacity-[0.03] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#7BA3C9 1px, transparent 1px),
            linear-gradient(90deg, #7BA3C9 1px, transparent 1px)
          `,
          backgroundSize: '20px 20px'
        }}
      />

      {/* 顶部导航 */}
      <nav className="absolute top-4 right-6 z-50 flex items-center gap-4">
        <button
          onClick={() => setShowContactModal(true)}
          className="px-4 py-2 text-sm bg-white/60 backdrop-blur-sm rounded-full border border-[#E8B4B8] text-[#2D2D2D] hover:bg-[#E8B4B8] transition-all font-serif tracking-wide"
        >
          ✉ {lang === 'zh' ? '联系我' : 'Contact'}
        </button>
        <button
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          className="px-3 py-1 text-sm text-[#6B6B6B] hover:text-[#7BA3C9] transition-colors border border-[#7BA3C9]/30 rounded-full font-mono"
        >
          {lang === 'zh' ? 'EN' : '中文'}
        </button>
      </nav>

      {/* 拼图区域 */}
      <div
        className="absolute inset-0 flex items-center justify-center cursor-pointer"
        onClick={toggleAssembly}
      >
        <div className="relative w-[320px] h-[320px] md:w-[400px] md:h-[400px]">
          {pieces.map((piece, i) => (
            <Link
              key={piece.id}
              href={piece.link}
              onClick={(e) => handlePieceClick(e, piece)}
              className="absolute w-1/2 h-1/2 transition-all duration-700 ease-out"
              style={{
                left: piece.id % 2 === 0 ? 0 : '50%',
                top: piece.id < 2 ? 0 : '50%',
                transform: `translate(${piece.x}px, ${piece.y}px) rotate(${piece.rotate}deg)`,
                zIndex: isAssembled ? 1 : 10 - i,
              }}
            >
              {/* 拼图块 - 带拼图边缘 */}
              <div
                className="w-full h-full bg-cover bg-center overflow-hidden"
                style={{
                  backgroundImage: 'url(/photo.jpg)',
                  backgroundPosition: piece.backgroundPosition,
                  backgroundSize: '200% 200%',
                  clipPath: getPuzzleClipPath(i),
                  boxShadow: '0 4px 20px rgba(0,0,0,0.1)',
                  border: '2px solid rgba(255,255,255,0.8)',
                }}
              />
              {/* 标签 */}
              <div
                className="absolute bottom-2 left-1/2 -translate-x-1/2 px-3 py-1 bg-white/80 backdrop-blur-sm rounded-full text-xs font-serif whitespace-nowrap"
                style={{
                  transform: `translateX(-50%) rotate(${-piece.rotate}deg)`,
                }}
              >
                {piece.label}
              </div>
            </Link>
          ))}

          {/* 隐藏的引言 */}
          {showQuote && isAssembled && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-lg md:text-xl font-serif italic text-[#7BA3C9] text-center px-4 animate-fade-in">
                I'm rooted but I flow.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 打字机输入 */}
      <div className="absolute bottom-32 left-1/2 -translate-x-1/2 z-40">
        <div className="bg-[#2D2D2D] px-6 py-4 rounded-lg shadow-xl border-4 border-[#4A4A4A]">
          <p className="text-[#7BA3C9] text-xs mb-2 font-mono">◆ Typewriter v1.0 ◆</p>
          <input
            type="text"
            value={typingText}
            onChange={(e) => setTypingText(e.target.value)}
            onKeyDown={handleTyping}
            placeholder="write something fun..."
            className="bg-transparent text-[#E8B4B8] font-mono text-sm outline-none w-48 placeholder:text-[#6B6B6B]"
          />
        </div>
      </div>

      {/* 卡片区域 */}
      {cards.map(card => (
        <div
          key={card.id}
          onMouseDown={(e) => handleCardDrag(e, card.id)}
          className="absolute z-50 cursor-grab active:cursor-grabbing"
          style={{ left: card.x, top: card.y }}
        >
          <div className="bg-[#FFF5E6] p-4 rounded-lg shadow-lg border-2 border-[#E8B4B8] font-mono text-sm max-w-[200px]">
            <p className="text-[#2D2D2D]">{card.text}</p>
            <p className="text-xs text-[#6B6B6B] mt-2">— {card.name}</p>
          </div>
        </div>
      ))}

      {/* 掉落的字母 */}
      {fallingChars.map((fc, i) => (
        <div
          key={fc.id}
          className="absolute top-0 font-serif text-[#7BA3C9] opacity-60 pointer-events-none"
          style={{
            left: `${fc.x}%`,
            animation: `fall ${4}s linear forwards`,
          }}
        >
          {fc.char}
        </div>
      ))}

      {/* 底部波动文字 */}
      <div className="absolute bottom-0 left-0 right-0 h-32 overflow-hidden pointer-events-none">
        <div
          className="absolute bottom-0 left-0 right-0 text-xs text-[#6B6B6B]/40 font-serif leading-relaxed"
          style={{
            writingMode: 'horizontal-tb',
            wordSpacing: '0',
          }}
        >
          {quotes.map((q, qi) => (
            <span key={qi} className="animate-wave" style={{ animationDelay: `${qi * 0.5}s` }}>
              {q}{' '}
            </span>
          ))}
        </div>
      </div>

      {/* 联系方式弹窗 */}
      {showContactModal && (
        <div
          className="fixed inset-0 bg-black/50 z-50 flex items-center justify-center p-4"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="bg-[#F8F5F0] p-8 rounded-lg max-w-md w-full border-4 border-[#2D2D2D]"
            onClick={(e) => e.stopPropagation()}
          >
            <h2 className="text-2xl font-serif text-[#2D2D2D] mb-4">✉ Contact Me</h2>
            <p className="font-mono text-sm text-[#6B6B6B] mb-6">Email: 3155401978@qq.com</p>

            {showSecretPanel && (
              <div className="mt-4 p-4 bg-white rounded border border-[#E8B4B8]">
                <h3 className="font-mono text-sm mb-2">Visitor Messages:</h3>
                {cards.length === 0 ? (
                  <p className="text-xs text-[#6B6B6B]">No messages yet</p>
                ) : (
                  cards.map(c => (
                    <div key={c.id} className="border-b border-[#E8B4B8]/30 py-2">
                      <p className="font-mono text-sm">{c.text}</p>
                      <p className="text-xs text-[#6B6B6B]">from: {c.name}</p>
                    </div>
                  ))
                )}
              </div>
            )}

            <button
              onClick={() => setShowSecretPanel(!showSecretPanel)}
              className="mt-4 px-4 py-2 bg-[#7BA3C9] text-white rounded font-mono text-sm"
            >
              {showSecretPanel ? 'Hide Messages' : 'Show My Messages'}
            </button>

            <button
              onClick={() => setShowContactModal(false)}
              className="mt-4 ml-4 px-4 py-2 border border-[#2D2D2D] rounded font-mono text-sm"
            >
              Close
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes fall {
          0% {
            transform: translateY(-20px);
            opacity: 0;
          }
          10% {
            opacity: 0.6;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100vh);
            opacity: 0;
          }
        }

        @keyframes wave {
          0%, 100% {
            transform: translateY(0) translateX(0);
          }
          25% {
            transform: translateY(-3px) translateX(2px);
          }
          50% {
            transform: translateY(-6px) translateX(0);
          }
          75% {
            transform: translateY(-3px) translateX(-2px);
          }
        }

        .animate-wave {
          display: inline-block;
          animation: wave 8s ease-in-out infinite;
        }

        .animate-fade-in {
          animation: fadeIn 1s ease forwards;
        }

        @keyframes fadeIn {
          from { opacity: 0; transform: scale(0.9); }
          to { opacity: 1; transform: scale(1); }
        }

        .cursor-custom {
          cursor: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='32' height='32' viewBox='0 0 32 32'%3E%3Ccircle cx='16' cy='16' r='12' fill='none' stroke='%237BA3C9' stroke-width='2' stroke-dasharray='4 2'/%3E%3Ccircle cx='16' cy='16' r='4' fill='%237BA3C9'/%3E%3C/svg%3E"), auto;
        }
      `}</style>
    </main>
  );
}

// 拼图边缘路径 - 简化版本
function getPuzzleClipPath(index: number): string {
  const paths = [
    // 左上 - 右边凸起，下边凹进
    'polygon(0% 0%, 85% 5%, 95% 0%, 100% 15%, 105% 25%, 100% 35%, 95% 40%, 100% 85%, 90% 90%, 100% 100%, 0% 100%, 0% 0%)',
    // 右上 - 左边凹进，下边凸起
    'polygon(5% 0%, 15% -5%, 10% 15%, 0% 25%, 5% 35%, 0% 40%, 5% 85%, 0% 90%, 5% 100%, 100% 100%, 100% 0%, 5% 0%)',
    // 左下 - 上边凸起，右边凹进
    'polygon(0% 0%, 100% 0%, 100% 15%, 95% 25%, 100% 35%, 95% 40%, 90% 60%, 95% 65%, 90% 100%, 0% 100%, 0% 65%, 5% 60%, 0% 55%)',
    // 右下 - 上边凹进，左边凸起
    'polygon(0% 0%, 100% 0%, 100% 65%, 95% 70%, 100% 75%, 100% 100%, 0% 100%, 5% 90%, 0% 85%, 5% 40%, 0% 35%, 5% 25%, 0% 15%)',
  ];
  return paths[index] || paths[0];
}