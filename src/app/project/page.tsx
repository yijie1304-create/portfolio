'use client';

import Link from 'next/link';
import { useLanguage } from '../LanguageContext';

export default function ProjectPage() {
  const { t, lang, setLang } = useLanguage();

  return (
    <main className="min-h-screen bg-[#F8F5F0] grain-texture">
      {/* 顶部导航 */}
      <nav className="absolute top-6 right-8 z-50 flex items-center gap-6">
        {['about', 'experience', 'project', 'now'].map((key) => (
          <Link
            key={key}
            href={key === 'about' ? '/' : `/${key}`}
            className={`text-sm tracking-wider ${lang === 'zh' ? '' : 'uppercase'} ${
              key === 'project'
                ? 'text-[#7BA3C9] font-medium'
                : 'text-[#6B6B6B] hover:text-[#7BA3C9] transition-colors'
            }`}
          >
            {t.nav[key as keyof typeof t.nav]}
          </Link>
        ))}
        <button
          onClick={() => setLang(lang === 'zh' ? 'en' : 'zh')}
          className="lang-toggle ml-4 px-3 py-1 text-sm text-[#6B6B6B] hover:text-[#7BA3C9] transition-colors border border-[#E8B4B8]"
        >
          {lang === 'zh' ? 'EN' : '中文'}
        </button>
      </nav>

      {/* 返回首页 */}
      <Link href="/" className="absolute top-6 left-8 text-[#6B6B6B] hover:text-[#7BA3C9] transition-colors">
        ← {lang === 'zh' ? '首页' : 'Home'}
      </Link>

      {/* 内容区域 */}
      <div className="pt-32 pb-20 px-8 max-w-3xl mx-auto">
        <h1 className="text-4xl font-bold text-[#2D2D2D] mb-2">{t.project.title}</h1>
        <div className="w-20 h-1 bg-[#E8B4B8] mb-12" />

        <div className="space-y-10">
          {t.project.items.map((item, i) => (
            <div key={i} className="section-card p-6 rounded-2xl">
              <div className="flex items-start gap-4 mb-4">
                <span className="text-3xl">{item.emoji}</span>
                <div className="flex-1">
                  <h3 className="text-xl font-semibold text-[#2D2D2D] mb-1">{item.title}</h3>
                  {item.period && (
                    <p className="text-sm text-[#7BA3C9]">{item.period}</p>
                  )}
                </div>
              </div>
              <p className="text-[#4A4A4A] leading-relaxed mb-4">{item.desc}</p>
              {item.quote && (
                <p className="text-sm italic text-[#7BA3C9] border-l-2 border-[#E8B4B8] pl-4">
                  {item.quote}
                </p>
              )}
            </div>
          ))}
        </div>
      </div>
    </main>
  );
}