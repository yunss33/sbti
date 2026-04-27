'use client';

import { Footprints, BookOpen, Heart } from 'lucide-react';
import { gameTasks } from '@/lib/fortune-data';
import { useI18n } from '@/lib/i18n-context';

const taskTypeTranslations: Record<string, string> = {
  '登山修行': 'Mountain Practice',
  '文化解谜': 'Cultural Puzzle',
  '传愿接力': 'Blessing Relay',
};

export function GameContentSection() {
  const { language, t } = useI18n();
  
  const categories = [
    {
      icon: Footprints,
      title: { zh: '登山修行', en: 'Mountain Practice' },
      description: { 
        zh: '用户需要在真实山路中完成身体挑战和精神记录。', 
        en: 'Complete physical challenges and spiritual records on real mountain paths.' 
      },
      headerClass: 'bg-taishan-gold/10',
      iconBgClass: 'bg-taishan-gold/20',
      iconClass: 'text-taishan-gold',
      examples: {
        zh: [
          '在十八盘前写下你想跨过去的一件事',
          '用自己的节奏走完一段静默路程',
        ],
        en: [
          'Write down something you want to overcome before the Eighteen Bends',
          'Walk a silent section at your own pace',
        ],
      },
    },
    {
      icon: BookOpen,
      title: { zh: '文化解谜', en: 'Cultural Puzzles' },
      description: { 
        zh: '用户在石刻、庙宇、古道和传说中寻找答案。', 
        en: 'Find answers in stone inscriptions, temples, ancient paths and legends.' 
      },
      headerClass: 'bg-taishan-stone/10',
      iconBgClass: 'bg-taishan-stone/20',
      iconClass: 'text-taishan-stone',
      examples: {
        zh: [
          '找到一处最能代表泰山秩序感的建筑',
          '用一句现代话解释一块石刻为什么重要',
        ],
        en: [
          'Find a building that best represents Taishan\'s sense of order',
          'Explain in modern language why a stone inscription matters',
        ],
      },
    },
    {
      icon: Heart,
      title: { zh: '传愿接力', en: 'Blessing Relay' },
      description: { 
        zh: '用户把祝福、知识和任务分享给下一位参与者。', 
        en: 'Share blessings, knowledge and missions with the next participant.' 
      },
      headerClass: 'bg-taishan-vermilion/10',
      iconBgClass: 'bg-taishan-vermilion/20',
      iconClass: 'text-taishan-vermilion',
      examples: {
        zh: [
          '为朋友留一句"我替你登了一段泰山"',
          '把你学到的一条知识转发给下一位玩家',
        ],
        en: [
          'Leave a message for a friend: "I climbed part of Taishan for you"',
          'Share a piece of knowledge you learned with the next player',
        ],
      },
    },
  ];

  // 选取示例任务
  const sampleTasks = gameTasks.slice(0, 4);

  return (
    <section className="py-24 px-4 bg-background">
      <div className="max-w-6xl mx-auto">
        {/* 章节标题 */}
        <div className="text-center mb-16">
          <div className="inline-flex items-center gap-2 mb-4">
            <span className="w-8 h-[1px] bg-taishan-gold" />
            <span className="text-taishan-vermilion text-sm tracking-widest">{t('game.chapter')}</span>
            <span className="w-8 h-[1px] bg-taishan-gold" />
          </div>
          <h2 className="text-3xl md:text-4xl font-bold text-foreground tracking-wide mb-4">
            {t('game.title')}
          </h2>
          <p className="text-muted-foreground">
            {t('game.subtitle')}
          </p>
        </div>

        {/* 三大游戏内容卡 */}
        <div className="grid md:grid-cols-3 gap-6 mb-16">
          {categories.map((category, index) => (
            <div 
              key={index}
              className="group bg-card border border-border/50 rounded-sm overflow-hidden hover:border-taishan-gold/50 transition-all duration-300"
            >
              {/* 卡片头部 */}
              <div className={`px-6 py-5 ${category.headerClass} border-b border-border/50`}>
                <div className="flex items-center gap-3">
                  <div className={`w-10 h-10 rounded-full ${category.iconBgClass} flex items-center justify-center`}>
                    <category.icon className={`w-5 h-5 ${category.iconClass}`} />
                  </div>
                  <h3 className="text-xl font-semibold text-foreground">
                    {category.title[language]}
                  </h3>
                </div>
              </div>
              
              {/* 卡片内容 */}
              <div className="p-6">
                <p className="text-muted-foreground mb-4 leading-relaxed">
                  {category.description[language]}
                </p>
                
                {/* 示例任务 */}
                <ul className="space-y-2">
                  {category.examples[language].map((example, i) => (
                    <li key={i} className="flex items-start gap-2 text-sm">
                      <span className="text-taishan-gold mt-1">·</span>
                      <span className="text-foreground/80">{example}</span>
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          ))}
        </div>

        {/* 任务样例橱窗 */}
        <div>
          <h3 className="text-xl font-semibold text-center text-foreground mb-8">
            {language === 'zh' ? '任务样例橱窗' : 'Sample Missions'}
          </h3>
          
          <div className="grid md:grid-cols-2 gap-4">
            {sampleTasks.map((task) => (
              <div 
                key={task.id}
                className="bg-card border border-border/50 rounded-sm p-5 hover:border-taishan-gold/30 transition-colors"
              >
                <div className="flex items-start justify-between mb-3">
                  <div>
                    <h4 className="font-semibold text-foreground text-lg mb-1">
                      {task.name[language]}
                    </h4>
                    <div className="flex items-center gap-2 text-xs">
                      <span className="text-taishan-gold">{task.chapter[language]}</span>
                      <span className="text-muted-foreground">·</span>
                      <span className={`px-2 py-0.5 rounded-sm ${
                        task.type === '登山修行' ? 'bg-taishan-gold/10 text-taishan-gold' :
                        task.type === '文化解谜' ? 'bg-taishan-stone/30 text-foreground/80' :
                        'bg-taishan-vermilion/10 text-taishan-vermilion'
                      }`}>
                        {language === 'zh' ? task.type : taskTypeTranslations[task.type]}
                      </span>
                    </div>
                  </div>
                </div>
                
                <p className="text-sm text-muted-foreground mb-3 leading-relaxed">
                  {task.description[language]}
                </p>
                
                <div className="flex items-center gap-2 text-xs text-taishan-gold">
                  <span className="w-4 h-[1px] bg-taishan-gold/50" />
                  {task.reward[language]}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
