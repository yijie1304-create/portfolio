'use client';

import { useState, useEffect, useCallback, useRef } from 'react';
import Link from 'next/link';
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
  link: string;
  label: string;
  labelEn: string;
}

export default function Home() {
  const { t, lang, setLang } = useLanguage();
  const [isAssembled, setIsAssembled] = useState(false);
  const [showQuote, setShowQuote] = useState(false);
  const [fallingChars, setFallingChars] = useState<{id: number, char: string, x: number}[]>([]);
  const [showContactModal, setShowContactModal] = useState(false);
  const [typingText, setTypingText] = useState('');
  const [cards, setCards] = useState<{id: number, text: string, x: number, y: number, name: string}[]>([]);
  const [cardName, setCardName] = useState('');
  const [draggedCard, setDraggedCard] = useState<number | null>(null);
  const [showSecretPanel, setShowSecretPanel] = useState(false);

  // Initial scattered positions - more scattered look
  const initialPieces: PuzzlePiece[] = [
    { id: 0, x: -80, y: -100, rotate: -12, link: '/about', label: '关于', labelEn: 'About' },
    { id: 1, x: 100, y: -80, rotate: 8, link: '/experience', label: '经历', labelEn: 'Experience' },
    { id: 2, x: -120, y: 60, rotate: 6, link: '/project', label: '项目', labelEn: 'Project' },
    { id: 3, x: 80, y: 100, rotate: -6, link: '/now', label: '现在', labelEn: 'Now' },
  ];

  const [pieces, setPieces] = useState(initialPieces);

  // Toggle puzzle assembly
  const toggleAssembly = useCallback(() => {
    if (isAssembled) {
      // Scatter
      setPieces(initialPieces);
      setShowQuote(false);
    } else {
      // Assemble
      setPieces(pieces.map(p => ({ ...p, x: 0, y: 0, rotate: 0 })));
      setTimeout(() => setShowQuote(true), 600);
    }
    setIsAssembled(!isAssembled);
  }, [isAssembled]);

  // Click on piece to navigate
  const handlePieceClick = (e: React.MouseEvent, piece: PuzzlePiece) => {
    if (!isAssembled) {
      e.preventDefault();
      // First click assembles the puzzle
      setPieces(pieces.map(p => ({ ...p, x: 0, y: 0, rotate: 0 })));
      setIsAssembled(true);
      setTimeout(() => setShowQuote(true), 600);
    }
    // If already assembled, navigate
  };

  // Generate falling letters
  useEffect(() => {
    const interval = setInterval(() => {
      const newChar = fallingLetters[Math.floor(Math.random() * fallingLetters.length)];
      setFallingChars(prev => [...prev.slice(-15), {
        id: Date.now() + Math.random(),
        char: newChar,
        x: Math.random() * 100
      }]);
    }, 1000);

    return () => clearInterval(interval);
  }, []);

  // Remove falling characters after animation
  useEffect(() => {
    const timer = setTimeout(() => {
      setFallingChars(prev => prev.slice(1));
    }, 5000);
    return () => clearTimeout(timer);
  }, [fallingChars]);

  // Handle typing in contact modal
  const handleTyping = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === 'Enter' && typingText.trim()) {
      setCards(prev => [...prev, {
        id: Date.now(),
        text: typingText,
        x: Math.random() * 200 + 100,
        y: Math.random() * 100 + 100,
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

    const handleMouseUp = () => setDraggedCard(null);

    window.addEventListener('mousemove', handleMouseMove);
    window.addEventListener('mouseup', handleMouseUp);

    return () => {
      window.removeEventListener('mousemove', handleMouseMove);
      window.removeEventListener('mouseup', handleMouseUp);
    };
  }, [draggedCard]);

  const getPieceStyle = (index: number) => {
    // Each piece shows correct quadrant of the photo
    const positions = ['0% 0%', '50% 0%', '0% 50%', '50% 50%'];
    return {
      backgroundImage: 'url(/photo.jpg)',
      backgroundPosition: positions[index],
      backgroundSize: '200% 200%',
    };
  };

  return (
    <main className="min-h-screen bg-[#FAF7F2] relative overflow-hidden grain-texture">
      {/* 复古网格背景 */}
      <div className="absolute inset-0 opacity-[0.04] pointer-events-none"
        style={{
          backgroundImage: `
            linear-gradient(#8B7355 1px, transparent 1px),
            linear-gradient(90deg, #8B7355 1px, transparent 1px)
          `,
          backgroundSize: '24px 24px'
        }}
      />

      {/* 顶部导航 */}
      <nav className="absolute top-4 right-6 z-50 flex items-center gap-4">
        <button
          onClick={() => setShowContactModal(true)}
          className="px-5 py-2 text-sm bg-[#FDF6E3] backdrop-blur-sm rounded-full border-2 border-[#8B7355] text-[#3D3D3D] hover:bg-[#E8D5B7] transition-all font-handwriting text-base shadow-sm"
          style={{ boxShadow: '2px 2px 0 #8B7355' }}
        >
          ✉ {lang === 'zh' ? '联系我' : 'Contact'}
        </button>
        <button
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          className="px-3 py-1 text-sm text-[#7A7A7A] hover:text-[#8B7355] transition-colors border border-[#8B7355]/30 rounded-full font-mono text-xs"
        >
          {lang === 'zh' ? 'EN' : '中文'}
        </button>
      </nav>

      {/* 拼图区域 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="relative cursor-pointer select-none"
          onClick={toggleAssembly}
          style={{ width: 'min(360px, 85vw)', height: 'min(360px, 85vw)' }}
        >
          {pieces.map((piece, i) => (
            <div
              key={piece.id}
              className="absolute transition-all duration-700 ease-out"
              style={{
                width: '50%',
                height: '50%',
                left: i % 2 === 0 ? 0 : '50%',
                top: i < 2 ? 0 : '50%',
                transform: `translate(${piece.x}px, ${piece.y}px) rotate(${piece.rotate}deg)`,
                zIndex: isAssembled ? 1 : 10 - i,
              }}
            >
              <Link
                href={piece.link}
                onClick={(e) => handlePieceClick(e, piece)}
                className="block w-full h-full relative overflow-hidden"
                style={getPieceStyle(i)}
              >
                {/* 拼图边缘效果 */}
                <div className="absolute inset-0 pointer-events-none"
                  style={{
                    clipPath: getPuzzleClipPath(i),
                    boxShadow: '0 2px 12px rgba(0,0,0,0.1)',
                  }}
                />

                {/* 标签 - 与图片融为一体 */}
                <div
                  className="absolute inset-0 flex items-center justify-center pointer-events-none"
                >
                  <span
                    className="text-white font-handwriting text-2xl md:text-3xl font-bold drop-shadow-lg"
                    style={{
                      textShadow: '2px 2px 4px rgba(0,0,0,0.5), 0 0 20px rgba(0,0,0,0.3)',
                      transform: `rotate(${-piece.rotate}deg)`,
                    }}
                  >
                    {lang === 'zh' ? piece.label : piece.labelEn}
                  </span>
                </div>
              </Link>
            </div>
          ))}

          {/* 组装后的引言 */}
          {showQuote && isAssembled && (
            <div className="absolute inset-0 flex items-center justify-center pointer-events-none">
              <p className="text-xl md:text-2xl font-handwriting italic text-white text-center px-4"
                style={{
                  textShadow: '2px 2px 8px rgba(0,0,0,0.6), 0 0 30px rgba(0,0,0,0.4)',
                  animation: 'fadeInScale 0.8s ease forwards'
                }}>
                I&apos;m rooted but I flow.
              </p>
            </div>
          )}
        </div>
      </div>

      {/* 掉落的字母 */}
      {fallingChars.map((fc) => (
        <div
          key={fc.id}
          className="absolute font-handwriting text-[#8B7355]/50 pointer-events-none"
          style={{
            left: `${fc.x}%`,
            top: '-20px',
            animation: `letterFall 5s linear forwards`,
            fontSize: '14px'
          }}
        >
          {fc.char}
        </div>
      ))}

      {/* 底部波动文字 */}
      <div className="absolute bottom-0 left-0 right-0 h-40 overflow-hidden pointer-events-none">
        <div className="absolute bottom-0 left-0 right-0 text-[11px] text-[#7A7A7A]/35 font-handwriting leading-[1.6] p-4"
          style={{ columnCount: 3, columnGap: '20px' }}>
          {[...quotes, ...quotes, ...quotes].map((q, qi) => (
            <span key={qi} className="inline-block mr-2" style={{ animation: `gentleWave 6s ease-in-out infinite`, animationDelay: `${(qi % quotes.length) * 0.4}s` }}>
              {q}
            </span>
          ))}
        </div>
      </div>

      {/* 联系方式弹窗 - 打字机样式 */}
      {showContactModal && (
        <div
          className="fixed inset-0 bg-black/60 z-50 flex items-center justify-center p-4 backdrop-blur-sm"
          onClick={() => setShowContactModal(false)}
        >
          <div
            className="bg-[#FDF6E3] p-8 rounded-lg max-w-lg w-full border-4 border-[#3D3D3D] shadow-2xl relative"
            onClick={(e) => e.stopPropagation()}
            style={{ boxShadow: '8px 8px 0 rgba(0,0,0,0.1)' }}
          >
            {/* 打字机装饰 */}
            <div className="absolute -top-4 left-8 bg-[#3D3D3D] text-[#FDF6E3] px-4 py-1 font-mono text-sm">
              ◆ Typewriter ◆
            </div>

            <h2 className="text-3xl font-handwriting text-[#3D3D3D] mb-2 mt-4">Leave a Message</h2>
            <p className="font-mono text-sm text-[#7A7A7A] mb-6">Your words will appear as cards</p>

            {/* 打字输入 */}
            <div className="bg-[#2D2D2D] p-6 rounded-lg mb-6 border-4 border-[#4A4A4A]">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-3 h-3 rounded-full bg-[#C9A7A7]"></div>
                <div className="w-3 h-3 rounded-full bg-[#B8C5D6]"></div>
                <div className="w-3 h-3 rounded-full bg-[#8B7355]"></div>
              </div>
              <input
                type="text"
                value={cardName}
                onChange={(e) => setCardName(e.target.value)}
                placeholder="Your name..."
                className="w-full bg-transparent text-[#E8D5B7] font-mono text-sm outline-none mb-3 border-b border-[#4A4A4A] pb-2 placeholder:text-[#7A7A7A]"
              />
              <input
                type="text"
                value={typingText}
                onChange={(e) => setTypingText(e.target.value)}
                onKeyDown={handleTyping}
                placeholder="write something fun... (press Enter)"
                className="w-full bg-transparent text-[#E8D5B7] font-mono text-base outline-none placeholder:text-[#7A7A7A]"
              />
              <div className="mt-4 text-[#8B7355] font-mono text-xs animate-pulse">
                ▌
              </div>
            </div>

            {/* 卡片展示区 */}
            <div className="min-h-[100px] relative">
              {cards.length === 0 ? (
                <p className="text-center text-[#7A7A7A] font-mono text-sm">No messages yet...</p>
              ) : (
                <div className="space-y-3">
                  {cards.map(card => (
                    <div key={card.id} className="bg-white p-4 rounded border-2 border-[#8B7355] font-mono">
                      <p className="text-[#3D3D3D]">{card.text}</p>
                      <p className="text-xs text-[#7A7A7A] mt-2">— {card.name}</p>
                    </div>
                  ))}
                </div>
              )}
            </div>

            {/* 管理员查看按钮 */}
            {cards.length > 0 && (
              <div className="mt-6 pt-4 border-t border-[#E8D5B7]">
                <button
                  onClick={() => setShowSecretPanel(!showSecretPanel)}
                  className="text-xs text-[#7A7A7A] hover:text-[#8B7355] font-mono underline"
                >
                  {showSecretPanel ? '▲ Hide all messages' : '▼ Show all messages'}
                </button>
              </div>
            )}

            <button
              onClick={() => setShowContactModal(false)}
              className="mt-6 px-6 py-2 bg-[#3D3D3D] text-[#FDF6E3] rounded font-mono text-sm hover:bg-[#4A4A4A] transition-colors"
            >
              Close ✕
            </button>
          </div>
        </div>
      )}

      <style jsx global>{`
        @keyframes letterFall {
          0% {
            transform: translateY(0) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.5;
          }
          90% {
            opacity: 0.3;
          }
          100% {
            transform: translateY(100vh) rotate(360deg);
            opacity: 0;
          }
        }

        @keyframes gentleWave {
          0%, 100% {
            transform: translateY(0);
          }
          50% {
            transform: translateY(-3px);
          }
        }

        @keyframes fadeInScale {
          from {
            opacity: 0;
            transform: scale(0.8);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }

        @keyframes blink {
          0%, 50% { opacity: 1; }
          51%, 100% { opacity: 0; }
        }
      `}</style>
    </main>
  );
}

// 拼图边缘路径 - 更自然的凹凸效果
function getPuzzleClipPath(index: number): string {
  const paths = [
    'polygon(0% 0%, 92% 0%, 100% 8%, 105% 20%, 100% 30%, 93% 50%, 100% 92%, 0% 100%, 0% 0%)',
    'polygon(8% 0%, 100% 0%, 100% 50%, 93% 70%, 100% 80%, 95% 100%, 0% 100%, 0% 92%, 8% 50%, 0% 8%)',
    'polygon(0% 8%, 7% 0%, 100% 0%, 100% 50%, 93% 50%, 100% 70%, 100% 100%, 0% 100%, 0% 50%, 7% 50%, 0% 30%)',
    'polygon(0% 0%, 100% 0%, 100% 92%, 93% 100%, 0% 100%, 0% 70%, 7% 50%, 0% 50%)',
  ];
  return paths[index] || paths[0];
}