'use client';

import { Button } from '@/components/ui/button';
import { Scroll, Mountain } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export function CTASection({ onDrawFortune }: { onDrawFortune: () => void }) {
  const { language, t } = useI18n();
  
  return (
    <section className="py-24 px-4 bg-gradient-to-b from-secondary/30 to-taishan-ink/50">
      <div className="max-w-3xl mx-auto text-center">
        {/* 装饰山形 */}
        <div className="mb-8 flex justify-center">
          <div className="relative">
            <Mountain className="w-16 h-16 text-taishan-gold/30" />
            <Mountain className="absolute top-2 left-4 w-12 h-12 text-taishan-gold/50" />
          </div>
        </div>

        {/* 标题 */}
        <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide mb-6" style={{ fontFamily: 'var(--font-brush), var(--font-serif-sc), serif' }}>
          {t('cta.title')}
        </h2>

        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">
          {t('cta.subtitle')}
        </p>

        {/* CTA 按钮 */}
        <div className="flex flex-col sm:flex-row gap-4 justify-center mb-10">
          <Button 
            size="lg" 
            onClick={onDrawFortune}
            className="bg-taishan-gold hover:bg-taishan-gold/90 text-taishan-ink font-semibold text-lg px-10 py-6 rounded-sm shadow-lg"
          >
            <Scroll className="w-5 h-5 mr-2" />
            {t('cta.button')}
          </Button>
          <Button 
            size="lg" 
            variant="outline"
            onClick={onDrawFortune}
            className="border-foreground/30 text-foreground hover:bg-secondary/50 text-lg px-10 py-6 rounded-sm"
          >
            <Mountain className="w-5 h-5 mr-2" />
            {language === 'zh' ? '领取我的登岱任务' : 'Get My Mission'}
          </Button>
        </div>

        {/* 提示文字 */}
        <p className="text-sm text-muted-foreground">
          {language === 'zh' 
            ? '你可以一个人来，也可以带着家人、朋友、小队同行。每个人都会求得不同的一签。' 
            : 'Come alone or with family, friends, or a team. Everyone draws a unique fortune.'}
        </p>
      </div>
    </section>
  );
}
