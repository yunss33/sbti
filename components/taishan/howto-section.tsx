'use client';

import { Scroll, Mountain, Target, Share2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

interface HowToSectionProps {
  sectionRef?: React.RefObject<HTMLElement | null>;
}

export function HowToSection({ sectionRef }: HowToSectionProps) {
  const { language, t } = useI18n();
  
  const steps = [
    {
      icon: Scroll,
      number: language === 'zh' ? '壹' : '1',
      titleKey: 'howto.step1.title',
      descKey: 'howto.step1.desc',
    },
    {
      icon: Mountain,
      number: language === 'zh' ? '贰' : '2',
      titleKey: 'howto.step2.title',
      descKey: 'howto.step2.desc',
    },
    {
      icon: Target,
      number: language === 'zh' ? '叁' : '3',
      titleKey: 'howto.step3.title',
      descKey: 'howto.step3.desc',
    },
    {
      icon: Share2,
      number: language === 'zh' ? '肆' : '4',
      titleKey: 'howto.step4.title',
      descKey: 'howto.step4.desc',
    },
  ];

  return (
    <section ref={sectionRef} className="py-24 px-4 bg-secondary/30" id="howto">
      <div className="max-w-5xl mx-auto">
        {/* 章节标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-taishan-gold" />
            <span className="text-taishan-vermilion text-sm tracking-widest">{t('howto.chapter')}</span>
            <span className="w-8 h-[1px] bg-taishan-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide mb-4">
            {t('howto.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('howto.subtitle')}
          </p>
        </div>

        {/* 步骤时间线 - 桌面端横向，移动端纵向 */}
        <div className="hidden md:block">
          {/* 桌面端横向布局 */}
          <div className="relative">
            {/* 连接线 */}
            <div className="absolute top-12 left-0 right-0 h-[2px] bg-gradient-to-r from-transparent via-taishan-gold/30 to-transparent" />
            
            <div className="grid grid-cols-4 gap-6">
              {steps.map((step, index) => (
                <div key={index} className="relative flex flex-col items-center text-center">
                  {/* 步骤图标 */}
                  <div className="relative z-10 w-24 h-24 rounded-full bg-card border-2 border-taishan-gold/40 flex items-center justify-center mb-6 shadow-lg">
                    <step.icon className="w-10 h-10 text-taishan-gold" />
                    {/* 章节编号 */}
                    <span className="absolute -top-1 -right-1 w-7 h-7 bg-taishan-vermilion text-white text-xs rounded-full flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  
                  {/* 标题 */}
                  <h3 className="text-xl font-semibold text-foreground mb-3">
                    {t(step.titleKey)}
                  </h3>
                  
                  {/* 描述 */}
                  <p className="text-sm text-muted-foreground leading-relaxed">
                    {t(step.descKey)}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* 移动端纵向布局 */}
        <div className="md:hidden">
          <div className="relative">
            {/* 纵向连接线 */}
            <div className="absolute top-0 bottom-0 left-8 w-[2px] bg-gradient-to-b from-taishan-gold/30 via-taishan-gold/50 to-taishan-gold/30" />
            
            <div className="space-y-8">
              {steps.map((step, index) => (
                <div key={index} className="relative flex gap-6">
                  {/* 步骤图标 */}
                  <div className="relative z-10 flex-shrink-0 w-16 h-16 rounded-full bg-card border-2 border-taishan-gold/40 flex items-center justify-center shadow-lg">
                    <step.icon className="w-7 h-7 text-taishan-gold" />
                    {/* 章节编号 */}
                    <span className="absolute -top-1 -right-1 w-6 h-6 bg-taishan-vermilion text-white text-[10px] rounded-full flex items-center justify-center">
                      {step.number}
                    </span>
                  </div>
                  
                  {/* 内容 */}
                  <div className="flex-1 pt-2">
                    <h3 className="text-lg font-semibold text-foreground mb-2">
                      {t(step.titleKey)}
                    </h3>
                    <p className="text-sm text-muted-foreground leading-relaxed">
                      {t(step.descKey)}
                    </p>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
