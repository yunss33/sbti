'use client';

import { useState, useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { knowledgePool, type Knowledge } from '@/lib/fortune-data';
import { useI18n } from '@/lib/i18n-context';
import { RefreshCw, Share2, Scroll } from 'lucide-react';

const categoryStyles: Record<Knowledge['category'], { bgClass: string; textClass: string; labelZh: string; labelEn: string }> = {
  '历史礼制': { bgClass: 'bg-taishan-gold/20', textClass: 'text-taishan-gold', labelZh: '礼', labelEn: 'H' },
  '石刻文化': { bgClass: 'bg-taishan-stone/20', textClass: 'text-taishan-stone', labelZh: '刻', labelEn: 'I' },
  '民俗信仰': { bgClass: 'bg-taishan-vermilion/20', textClass: 'text-taishan-vermilion', labelZh: '俗', labelEn: 'F' },
  '山岳自然': { bgClass: 'bg-emerald-500/20', textClass: 'text-emerald-500', labelZh: '岳', labelEn: 'N' },
};

const categoryTranslations: Record<Knowledge['category'], string> = {
  '历史礼制': 'History & Ritual',
  '石刻文化': 'Stone Inscriptions',
  '民俗信仰': 'Folk Beliefs',
  '山岳自然': 'Mountain Nature',
};

export function KnowledgeSection() {
  const { language, t } = useI18n();
  const [currentKnowledge, setCurrentKnowledge] = useState<Knowledge | null>(null);
  const [isFlipping, setIsFlipping] = useState(false);

  useEffect(() => {
    // 初始随机显示一条
    randomKnowledge();
  }, []);

  const randomKnowledge = () => {
    setIsFlipping(true);
    setTimeout(() => {
      const randomIndex = Math.floor(Math.random() * knowledgePool.length);
      setCurrentKnowledge(knowledgePool[randomIndex]);
      setIsFlipping(false);
    }, 300);
  };

  const shareKnowledge = async () => {
    if (!currentKnowledge) return;
    
    const shareText = language === 'zh' 
      ? `【泰山小知识】${currentKnowledge.title.zh}\n${currentKnowledge.content.zh}\n\n——来自岱岳传灯`
      : `[Taishan Knowledge] ${currentKnowledge.title.en}\n${currentKnowledge.content.en}\n\n— From Taishan Legacy`;
    
    if (navigator.share) {
      try {
        await navigator.share({
          title: language === 'zh' ? `泰山小知识 - ${currentKnowledge.title.zh}` : `Taishan Knowledge - ${currentKnowledge.title.en}`,
          text: shareText,
          url: window.location.href,
        });
      } catch {
        // 用户取消分享
      }
    } else {
      await navigator.clipboard.writeText(shareText);
      alert(language === 'zh' ? '知识已复制到剪贴板' : 'Copied to clipboard');
    }
  };

  return (
    <section className="py-24 px-4 bg-secondary/30">
      <div className="max-w-4xl mx-auto">
        {/* 章节标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-taishan-gold" />
            <span className="text-taishan-vermilion text-sm tracking-widest">{t('knowledge.chapter')}</span>
            <span className="w-8 h-[1px] bg-taishan-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide mb-4">
            {t('knowledge.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('knowledge.subtitle')}
          </p>
        </div>

        {/* 知识卡片 */}
        <div className="max-w-xl mx-auto">
          <div 
            className={`bg-card border border-taishan-gold/30 rounded-sm overflow-hidden shadow-lg transition-all duration-300 ${
              isFlipping ? 'opacity-0 transform scale-95' : 'opacity-100 transform scale-100'
            }`}
          >
            {currentKnowledge && (
              <>
                {/* 卡片头部 */}
                <div className="bg-gradient-to-r from-secondary/50 via-secondary to-secondary/50 px-6 py-4 border-b border-border/50">
                  <div className="flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-8 h-8 rounded-full ${categoryStyles[currentKnowledge.category].bgClass} flex items-center justify-center`}>
                        <span className={`text-sm ${categoryStyles[currentKnowledge.category].textClass}`}>
                          {language === 'zh' ? categoryStyles[currentKnowledge.category].labelZh : categoryStyles[currentKnowledge.category].labelEn}
                        </span>
                      </div>
                      <span className="text-sm text-muted-foreground">
                        {language === 'zh' ? currentKnowledge.category : categoryTranslations[currentKnowledge.category]}
                      </span>
                    </div>
                    <Scroll className="w-5 h-5 text-taishan-gold/50" />
                  </div>
                </div>

                {/* 卡片内容 */}
                <div className="p-8">
                  <h3 className="text-2xl font-bold text-taishan-gold mb-4 text-center" style={{ fontFamily: 'var(--font-brush), var(--font-serif-sc), serif' }}>
                    {currentKnowledge.title[language]}
                  </h3>
                  <p className="text-foreground/90 leading-relaxed text-center">
                    {currentKnowledge.content[language]}
                  </p>
                </div>

                {/* 卡片底部操作 */}
                <div className="px-6 py-4 border-t border-border/50 flex flex-col sm:flex-row gap-3 justify-center">
                  <Button
                    variant="outline"
                    onClick={randomKnowledge}
                    className="border-border hover:bg-secondary/50"
                  >
                    <RefreshCw className="w-4 h-4 mr-2" />
                    {t('knowledge.next')}
                  </Button>
                  <Button
                    onClick={shareKnowledge}
                    className="bg-taishan-gold hover:bg-taishan-gold/90 text-taishan-ink"
                  >
                    <Share2 className="w-4 h-4 mr-2" />
                    {language === 'zh' ? '把这条知识传给朋友' : 'Share this knowledge'}
                  </Button>
                </div>
              </>
            )}
          </div>
        </div>

        {/* 分类标签展示 */}
        <div className="mt-12 flex flex-wrap justify-center gap-3">
          {Object.entries(categoryStyles).map(([category, style]) => (
            <div 
              key={category}
              className="flex items-center gap-2 px-3 py-1.5 bg-card border border-border/50 rounded-sm text-sm"
            >
              <span className={`w-5 h-5 rounded-full ${style.bgClass} flex items-center justify-center text-xs ${style.textClass}`}>
                {language === 'zh' ? style.labelZh : style.labelEn}
              </span>
              <span className="text-muted-foreground">
                {language === 'zh' ? category : categoryTranslations[category as Knowledge['category']]}
              </span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
