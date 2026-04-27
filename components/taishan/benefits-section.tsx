'use client';

import { Mountain, Scroll, BookOpen, Share2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export function BenefitsSection() {
  const { t } = useI18n();
  
  const benefits = [
    {
      icon: Mountain,
      titleKey: 'benefits.item1.title',
      descKey: 'benefits.item1.desc',
    },
    {
      icon: Scroll,
      titleKey: 'benefits.item2.title',
      descKey: 'benefits.item2.desc',
    },
    {
      icon: BookOpen,
      titleKey: 'benefits.item3.title',
      descKey: 'benefits.item3.desc',
    },
    {
      icon: Share2,
      titleKey: 'benefits.item4.title',
      descKey: 'benefits.item4.desc',
    },
  ];

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-5xl mx-auto">
        {/* 章节标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-taishan-gold" />
            <span className="text-taishan-vermilion text-sm tracking-widest">{t('benefits.chapter')}</span>
            <span className="w-8 h-[1px] bg-taishan-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide mb-4">
            {t('benefits.title')}
          </h2>
        </div>

        {/* 收获卡片 */}
        <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {benefits.map((benefit, index) => (
            <div 
              key={index}
              className="group bg-card border border-border/50 rounded-sm p-6 text-center hover:border-taishan-gold/50 hover:bg-card/80 transition-all duration-300"
            >
              {/* 图标 */}
              <div className="w-16 h-16 mx-auto mb-5 rounded-full bg-taishan-gold/10 flex items-center justify-center group-hover:bg-taishan-gold/20 transition-colors">
                <benefit.icon className="w-8 h-8 text-taishan-gold" />
              </div>
              
              {/* 标题 */}
              <h3 className="text-lg font-semibold text-foreground mb-3">
                {t(benefit.titleKey)}
              </h3>
              
              {/* 描述 */}
              <p className="text-sm text-muted-foreground leading-relaxed">
                {t(benefit.descKey)}
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
