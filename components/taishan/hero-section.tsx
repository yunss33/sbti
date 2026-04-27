'use client';

import { useI18n } from '@/lib/i18n-context';
import { Mountain, Scroll, ChevronDown } from 'lucide-react';

interface HeroSectionProps {
  onDrawFortune: () => void;
}

export function HeroSection({ onDrawFortune }: HeroSectionProps) {
  const { t, lang } = useI18n();

  return (
    <section className="relative min-h-screen flex flex-col justify-center items-center px-6 py-12 overflow-hidden">
      {/* 背景装饰 */}
      <div className="absolute inset-0 overflow-hidden">
        {/* 山的轮廓 */}
        <div className="absolute bottom-0 left-0 right-0 h-1/2">
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
            <path 
              fill="currentColor" 
              className="text-taishan-mist/30"
              d="M0,192L60,186.7C120,181,240,171,360,181.3C480,192,600,224,720,224C840,224,960,192,1080,181.3C1200,171,1320,181,1380,186.7L1440,192L1440,320L1380,320C1320,320,1200,320,1080,320C960,320,840,320,720,320C600,320,480,320,360,320C240,320,120,320,60,320L0,320Z"
            />
          </svg>
          <svg viewBox="0 0 1440 320" className="absolute bottom-0 w-full h-full" preserveAspectRatio="none">
            <path 
              fill="currentColor" 
              className="text-taishan-stone/20"
              d="M0,256L48,240C96,224,192,192,288,181.3C384,171,480,181,576,197.3C672,213,768,235,864,229.3C960,224,1056,192,1152,181.3C1248,171,1344,181,1392,186.7L1440,192L1440,320L1392,320C1344,320,1248,320,1152,320C1056,320,960,320,864,320C768,320,672,320,576,320C480,320,384,320,288,320C192,320,96,320,48,320L0,320Z"
            />
          </svg>
        </div>

        {/* 云雾效果 */}
        <div className="absolute top-1/4 left-0 w-72 h-32 bg-gradient-to-r from-muted/20 to-transparent blur-3xl animate-pulse" style={{ animationDuration: '8s' }} />
        <div className="absolute top-1/3 right-0 w-64 h-24 bg-gradient-to-l from-muted/15 to-transparent blur-3xl animate-pulse" style={{ animationDuration: '10s', animationDelay: '2s' }} />
      </div>

      {/* 主内容 */}
      <div className="relative z-10 text-center max-w-lg mx-auto">
        {/* 图标 */}
        <div className="w-16 h-16 rounded-full bg-taishan-gold/20 flex items-center justify-center mx-auto mb-6">
          <Mountain className="w-8 h-8 text-taishan-gold" />
        </div>

        {/* 主标题 */}
        <h1 className="text-5xl md:text-6xl font-bold text-foreground mb-4 tracking-wider leading-tight">
          {lang === 'zh' ? '岱岳传灯' : 'Taishan'}
        </h1>
        <h2 className="text-2xl md:text-3xl font-semibold text-taishan-gold mb-4">
          {lang === 'zh' ? '传灯接力' : 'Pilgrimage'}
        </h2>

        {/* 副标题 */}
        <p className="text-base md:text-lg text-muted-foreground mb-2">
          {lang === 'zh' ? '泰山实景文化游戏' : 'A Cultural Journey Game'}
        </p>

        {/* 描述 */}
        <p className="text-base md:text-lg text-muted-foreground/80 leading-relaxed mb-10 max-w-md mx-auto">
          {lang === 'zh' 
            ? '求一支签，领一个身份，带着任务登山，把祝福与知识传给下一位有缘人。' 
            : 'Draw a fortune, receive an identity, climb with a mission, pass blessings and knowledge to the next traveler.'}
        </p>

        {/* 三个特色卡片 */}
        <div className="grid grid-cols-3 gap-2 md:gap-3 mb-8">
          <div className="bg-card/50 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-3 border border-border/50">
            <Scroll className="w-4 md:w-5 h-4 md:h-5 text-taishan-gold mx-auto mb-1" />
            <p className="text-xs md:text-sm text-foreground font-medium">{lang === 'zh' ? '吉凶签文' : 'Fortune'}</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-3 border border-border/50">
            <div className="text-lg md:text-xl mb-1">⚔️</div>
            <p className="text-xs md:text-sm text-foreground font-medium">{lang === 'zh' ? '历史身份' : 'Role'}</p>
          </div>
          <div className="bg-card/50 backdrop-blur-sm rounded-lg md:rounded-xl p-2 md:p-3 border border-border/50">
            <div className="text-lg md:text-xl mb-1">💡</div>
            <p className="text-xs md:text-sm text-foreground font-medium">{lang === 'zh' ? '泰山知识' : 'Knowledge'}</p>
          </div>
        </div>

        {/* CTA 按钮 - 桌面端 */}
        <button
          onClick={onDrawFortune}
          className="hidden md:inline-flex items-center gap-2 px-8 py-4 bg-taishan-gold hover:bg-taishan-gold/90 text-background font-semibold rounded-xl transition-all active:scale-95 text-base"
        >
          <Scroll className="w-5 h-5" />
          {t('startJourney', '开始求签')}
        </button>

        {/* 滚动提示 */}
        <div className="mt-12 animate-bounce">
          <ChevronDown className="w-6 h-6 text-muted-foreground/50 mx-auto" />
        </div>
      </div>

      {/* 今日签语浮层 */}
      <div className="absolute bottom-24 md:bottom-8 left-1/2 -translate-x-1/2 bg-card/80 backdrop-blur-sm rounded-full px-4 py-2 border border-border/50">
        <p className="text-xs text-muted-foreground">
          <span className="text-taishan-gold">✦</span>
          {' '}
          {lang === 'zh' ? '今日已有 ' : 'Today '}
          <span className="text-foreground font-medium">1,234</span>
          {lang === 'zh' ? ' 人完成传灯' : ' pilgrims passed it on'}
        </p>
      </div>
    </section>
  );
}
