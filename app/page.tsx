'use client';
// v5 - using game-drawer
import { useState } from 'react';
import { I18nProvider, useI18n } from '@/lib/i18n-context';
import { HeroSection } from '@/components/taishan/hero-section';
import { GameDrawer } from '@/components/taishan/game-drawer';
import { LanguageSwitcher } from '@/components/taishan/language-switcher';

function TaishanApp() {
  const { t } = useI18n();
  const [showGame, setShowGame] = useState(false);

  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* 语言切换 */}
      <div className="fixed top-4 right-4 z-50">
        <LanguageSwitcher />
      </div>

      {/* 首屏 */}
      <HeroSection 
        onDrawFortune={() => setShowGame(true)}
      />

      {/* 游戏抽屉 */}
      <GameDrawer 
        open={showGame} 
        onClose={() => setShowGame(false)} 
      />

      {/* 底部固定按钮 - 移动端 */}
      <div className="fixed bottom-0 left-0 right-0 p-4 bg-gradient-to-t from-background via-background to-transparent pb-safe md:hidden z-40">
        <button
          onClick={() => setShowGame(true)}
          className="w-full py-4 px-4 bg-taishan-gold hover:bg-taishan-gold/90 text-background font-semibold rounded-lg active:scale-95 transition-all text-base"
        >
          {t('drawFortune', '开始求签')}
        </button>
      </div>
    </main>
  );
}

export default function Page() {
  return (
    <I18nProvider>
      <TaishanApp />
    </I18nProvider>
  );
}
