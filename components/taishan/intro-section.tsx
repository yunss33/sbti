'use client';

import { MapPin, Users, Share2 } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export function IntroSection() {
  const { t } = useI18n();
  
  const features = [
    {
      icon: MapPin,
      titleKey: 'intro.card1.title',
      descKey: 'intro.card1.desc',
    },
    {
      icon: Users,
      titleKey: 'intro.card2.title',
      descKey: 'intro.card2.desc',
    },
    {
      icon: Share2,
      titleKey: 'intro.card3.title',
      descKey: 'intro.card3.desc',
    },
  ];

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-5xl mx-auto">
        {/* 章节标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-taishan-gold" />
            <span className="text-taishan-vermilion text-sm tracking-widest">{t('intro.chapter')}</span>
            <span className="w-8 h-[1px] bg-taishan-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide">
            {t('intro.title')}
          </h2>
        </div>

        {/* 三张卡片 */}
        <div className="grid md:grid-cols-3 gap-6 md:gap-8">
          {features.map((feature, index) => (
            <div 
              key={index}
              className="group relative bg-card border border-border/50 rounded-sm p-8 hover:border-taishan-gold/50 transition-all duration-300"
            >
              {/* 装饰角标 */}
              <div className="absolute top-0 left-0 w-6 h-6 border-t-2 border-l-2 border-taishan-gold/30 rounded-tl-sm" />
              <div className="absolute bottom-0 right-0 w-6 h-6 border-b-2 border-r-2 border-taishan-gold/30 rounded-br-sm" />
              
              <div className="flex flex-col items-center text-center">
                <div className="w-14 h-14 rounded-full bg-taishan-gold/10 flex items-center justify-center mb-6 group-hover:bg-taishan-gold/20 transition-colors">
                  <feature.icon className="w-7 h-7 text-taishan-gold" />
                </div>
                <h3 className="text-xl font-semibold text-foreground mb-3">
                  {t(feature.titleKey)}
                </h3>
                <p className="text-muted-foreground leading-relaxed">
                  {t(feature.descKey)}
                </p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
