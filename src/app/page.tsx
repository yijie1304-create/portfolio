'use client';

import { useState, useEffect } from 'react';
import Link from 'next/link';
import Image from 'next/image';
import { useLanguage } from './LanguageContext';

const fallingQuotes = [
  "I'm rooted but I flow",
  "Life is a journey",
  "Discover your way",
  "Everything you lose is a step you take",
  "To see the world",
  "To find each other and to feel",
  "That is the purpose of life",
  "To strive, to seek, to find",
  "And not to yield",
  "Good things take time",
  "You're on your own, kid",
  "Pain is temporary",
  "I can do it with a broken heart",
  "The world is my oyster",
];

interface FallingWord {
  id: number;
  text: string;
  x: number;
  delay: number;
  duration: number;
  fontSize: number;
  opacity: number;
}

export default function Home() {
  const { t, lang, setLang } = useLanguage();
  const [words, setWords] = useState<FallingWord[]>([]);

  useEffect(() => {
    const generateWords = () => {
      return fallingQuotes.slice(0, 12).map((text, i) => ({
        id: i,
        text,
        x: Math.random() * 100,
        delay: i * 1.2 + Math.random() * 3,
        duration: 15 + Math.random() * 10,
        fontSize: 10 + Math.random() * 14,
        opacity: 0.15 + Math.random() * 0.25,
      }));
    };
    setWords(generateWords());
  }, []);

  const sections = [
    { key: 'about', label: t.nav.about, image: '/photo.jpg', gridArea: '1 / 1' },
    { key: 'experience', label: t.nav.experience, image: '/photo.jpg', gridArea: '1 / 2' },
    { key: 'project', label: t.nav.project, image: '/photo.jpg', gridArea: '2 / 1' },
    { key: 'now', label: t.nav.now, image: '/photo.jpg', gridArea: '2 / 2' },
  ];

  const rotations = ['-2deg', '1.5deg', '-1deg', '2deg'];
  const offsets = [
    { x: 8, y: -6 },
    { x: -6, y: 4 },
    { x: 4, y: 6 },
    { x: -4, y: -4 },
  ];

  return (
    <main className="min-h-screen bg-[#F8F5F0] relative overflow-hidden grain-texture">
      {/* 顶部导航 */}
      <nav className="absolute top-6 right-8 z-50 flex items-center gap-4">
        <button
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          className="lang-toggle px-4 py-2 text-sm text-[#6B6B6B] hover:text-[#7BA3C9] transition-colors"
        >
          {lang === 'zh' ? 'EN' : '中文'}
        </button>
      </nav>

      {/* 飘落文字动画 */}
      <div className="absolute inset-0 overflow-hidden pointer-events-none">
        {words.map((word) => (
          <div
            key={word.id}
            className="floating-letter absolute whitespace-nowrap font-serif text-[#7BA3C9]"
            style={{
              left: `${word.x}%`,
              top: '-20px',
              fontSize: `${word.fontSize}px`,
              opacity: word.opacity,
              animation: `float ${word.duration}s linear ${word.delay}s infinite`,
            }}
          >
            {word.text}
          </div>
        ))}
      </div>

      {/* 中心拼图区域 */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div
          className="grid w-[480px] h-[480px] gap-2"
          style={{ gridTemplateColumns: '1fr 1fr', gridTemplateRows: '1fr 1fr' }}
        >
          {sections.map((section, i) => (
            <Link
              key={section.key}
              href={`/${section.key}`}
              className="puzzle-piece relative overflow-hidden"
              style={{
                transform: `rotate(${rotations[i]})`,
                boxShadow: '4px 4px 20px rgba(0,0,0,0.08)',
              }}
            >
              {/* 照片块 - 使用 background 裁切实现拼图效果 */}
              <div
                className="absolute inset-0 bg-cover bg-center grayscale"
                style={{
                  backgroundImage: 'url(/photo.jpg)',
                  backgroundPosition: i === 0 ? '0 0' : i === 1 ? '-50% 0' : i === 2 ? '0 -50%' : '-50% -50%',
                  backgroundSize: '200% 200%',
                }}
              />
              {/* 标签 */}
              <div
                className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-white/80 px-4 py-2 text-sm font-medium text-[#2D2D2D]"
                style={{
                  transform: `translateX(-50%) rotate(${-rotations[i]})`,
                }}
              >
                {section.label}
              </div>
            </Link>
          ))}
        </div>
      </div>

      {/* 底部提示 */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 text-center">
        <p className="text-xs text-[#6B6B6B] tracking-widest uppercase">{t.home.scrollHint}</p>
        <div className="mt-4 text-4xl text-[#E8B4B8] animate-bounce">↓</div>
      </div>

      <style jsx global>{`
        @keyframes float {
          0% {
            transform: translateY(-100px) rotate(0deg);
            opacity: 0;
          }
          10% {
            opacity: 0.4;
          }
          100% {
            transform: translateY(110vh) rotate(360deg);
            opacity: 0;
          }
        }
      `}</style>
    </main>
  );
}