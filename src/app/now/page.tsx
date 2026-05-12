'use client';

import Link from 'next/link';
import { useLanguage } from '../LanguageContext';

export default function NowPage() {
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
              key === 'now'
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
      <div className="pt-32 pb-20 px-8 max-w-2xl mx-auto">
        <h1 className="text-4xl font-bold text-[#2D2D2D] mb-2">{t.now.title}</h1>
        <div className="w-20 h-1 bg-[#E8B4B8] mb-12" />

        <div className="space-y-6">
          {t.now.items.map((item, i) => (
            <div key={i} className="section-card flex items-center gap-4 p-5 rounded-2xl">
              <span className="text-2xl">{item.emoji}</span>
              <p className="text-lg text-[#4A4A4A]">{item.text}</p>
            </div>
          ))}
        </div>

        {/* 联系方式卡片 */}
        <div className="mt-16 p-8 bg-white/50 rounded-2xl text-center">
          <p className="text-lg text-[#4A4A4A] mb-4">
            {lang === 'zh' ? '期待与你交流' : 'Looking forward to connecting'}
          </p>
          <a
            href="mailto:3155401978@qq.com"
            className="inline-block px-8 py-3 bg-[#7BA3C9] text-white rounded-full hover:bg-[#6B93B9] transition-colors"
          >
            {lang === 'zh' ? '发送邮件' : 'Send Email'}
          </a>
        </div>
      </div>
    </main>
  );
}