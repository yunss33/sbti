'use client';

import { createContext, useContext, useState, useCallback, ReactNode } from 'react';

export type Language = 'zh' | 'en';

interface I18nContextType {
  language: Language;
  lang: Language; // alias
  setLanguage: (lang: Language) => void;
  t: (key: string, fallback?: string) => string;
}

const translations: Record<Language, Record<string, string>> = {
  zh: {
    // Hero
    'hero.badge': '泰山 · 实景文化游戏',
    'hero.title': '岱岳传灯',
    'hero.subtitle': '一场真实发生在泰山古道上的文化游戏',
    'hero.description': '你将求得一签，带着任务登山，在途中理解泰山、完成挑战，并把祝福与知识传给下一位同行者。',
    'hero.cta.fortune': '开始求签',
    'hero.cta.guide': '如何参与',
    'hero.dailySign': '今日山签',
    'hero.signType': '行路签',
    'hero.signPoem': '今日宜缓步登高，不争快慢',
    
    // Intro
    'intro.chapter': '壹',
    'intro.title': '这是什么',
    'intro.subtitle': '这是一场发生在泰山真实山道上的文化跑团游戏',
    'intro.card1.title': '线下实景',
    'intro.card1.desc': '在真实的泰山古道上完成任务，用脚步丈量历史',
    'intro.card2.title': '文化跑团',
    'intro.card2.desc': '融合传统文化与现代玩法，让登山成为一场冒险',
    'intro.card3.title': '线上传灯',
    'intro.card3.desc': '把祝福与知识传递给下一位玩家，善意在山间流动',
    
    // Fortune
    'fortune.chapter': '贰',
    'fortune.title': '求签入口',
    'fortune.subtitle': '静心 · 许意 · 求签',
    'fortune.cta': '请山赐一签',
    'fortune.drawing': '请静心片刻...',
    'fortune.hint': '闭上眼睛，在心中默念你的愿望或问题，然后点击求签。',
    'fortune.interpretation': '签解',
    'fortune.task': '今日任务',
    'fortune.identity': '今日身份',
    'fortune.redraw': '换一签',
    'fortune.share': '分享此签',
    'fortune.copied': '签文已复制到剪贴板',
    
    // Identity
    'identity.title': '你的泰山身份',
    'identity.desc': '根据签文，你今日将以此身份登山',
    
    // HowTo
    'howto.chapter': '叁',
    'howto.title': '游戏怎么玩',
    'howto.subtitle': '四步开启你的泰山之旅',
    'howto.step1.title': '求签',
    'howto.step1.desc': '在山脚静心求得一签，获取你的身份与任务',
    'howto.step2.title': '启程',
    'howto.step2.desc': '带着签文指引，开始你的登山之旅',
    'howto.step3.title': '完成',
    'howto.step3.desc': '在途中完成任务，理解泰山的文化与精神',
    'howto.step4.title': '传灯',
    'howto.step4.desc': '把祝福与知识传给下一位玩家',
    
    // Game Content
    'game.chapter': '肆',
    'game.title': '游戏内容',
    'game.subtitle': '三种维度的山间修行',
    'game.cat1.title': '登山修行',
    'game.cat1.desc': '用户需要在真实山路中完成身体挑战和精神记录。',
    'game.cat2.title': '文化解谜',
    'game.cat2.desc': '用户在石刻、庙宇、古道和传说中寻找答案。',
    'game.cat3.title': '传愿接力',
    'game.cat3.desc': '用户把祝福、知识和任务分享给下一位参与者。',
    
    // Knowledge
    'knowledge.chapter': '伍',
    'knowledge.title': '泰山知识',
    'knowledge.subtitle': '每次翻开都是一次与山的对话',
    'knowledge.reveal': '点击揭开',
    'knowledge.next': '换一张',
    
    // Benefits
    'benefits.chapter': '陆',
    'benefits.title': '玩家会获得什么',
    'benefits.item1.title': '一次真正的文化体验',
    'benefits.item1.desc': '不是走马观花，而是带着任务深入理解泰山',
    'benefits.item2.title': '独一无二的签文',
    'benefits.item2.desc': '你的签文将成为这趟旅程的专属纪念',
    'benefits.item3.title': '传递善意的机会',
    'benefits.item3.desc': '把祝福传给他人，让爱在山间流动',
    'benefits.item4.title': '泰山文化知识',
    'benefits.item4.desc': '在游戏中自然地学习历史、民俗、地理知识',
    
    // CTA
    'cta.title': '准备好开始了吗？',
    'cta.subtitle': '今日登山，今日求签，今日传灯',
    'cta.button': '立即求签',
    
    // Footer
    'footer.copyright': '岱岳传灯 · 泰山实景文化游戏',
    'footer.desc': '让每一次登山都成为一次文化传承',
    
    // Language
    'lang.zh': '中文',
    'lang.en': 'English',
  },
  en: {
    // Hero
    'hero.badge': 'Mount Tai · Cultural Journey Game',
    'hero.title': 'Taishan Legacy',
    'hero.subtitle': 'A cultural game on the ancient paths of Mount Tai',
    'hero.description': 'Draw a fortune slip, climb with a mission, understand Taishan along the way, complete challenges, and pass blessings and knowledge to the next traveler.',
    'hero.cta.fortune': 'Draw Fortune',
    'hero.cta.guide': 'How to Play',
    'hero.dailySign': "Today's Sign",
    'hero.signType': 'Journey Sign',
    'hero.signPoem': 'Today is for slow ascent, not racing',
    
    // Intro
    'intro.chapter': 'I',
    'intro.title': 'What Is This',
    'intro.subtitle': 'A cultural adventure game on the real paths of Mount Tai',
    'intro.card1.title': 'Real Location',
    'intro.card1.desc': 'Complete missions on authentic ancient paths, measuring history with your footsteps',
    'intro.card2.title': 'Cultural Quest',
    'intro.card2.desc': 'Blending traditional culture with modern gameplay, turning climbing into an adventure',
    'intro.card3.title': 'Pass the Light',
    'intro.card3.desc': 'Share blessings and knowledge with the next player, spreading kindness through the mountain',
    
    // Fortune
    'fortune.chapter': 'II',
    'fortune.title': 'Draw Your Fortune',
    'fortune.subtitle': 'Calm · Focus · Draw',
    'fortune.cta': 'Draw a Fortune Slip',
    'fortune.drawing': 'Please wait...',
    'fortune.hint': 'Close your eyes, focus on your wish or question, then draw.',
    'fortune.interpretation': 'Interpretation',
    'fortune.task': "Today's Mission",
    'fortune.identity': "Today's Identity",
    'fortune.redraw': 'Draw Again',
    'fortune.share': 'Share',
    'fortune.copied': 'Copied to clipboard',
    
    // Identity
    'identity.title': 'Your Taishan Identity',
    'identity.desc': 'Based on your fortune, this is your role today',
    
    // HowTo
    'howto.chapter': 'III',
    'howto.title': 'How to Play',
    'howto.subtitle': 'Four steps to begin your journey',
    'howto.step1.title': 'Draw',
    'howto.step1.desc': 'Draw a fortune slip at the base, receive your identity and mission',
    'howto.step2.title': 'Begin',
    'howto.step2.desc': 'Start your climb guided by your fortune',
    'howto.step3.title': 'Complete',
    'howto.step3.desc': 'Finish missions and understand Taishan culture',
    'howto.step4.title': 'Pass On',
    'howto.step4.desc': 'Share blessings and knowledge with the next player',
    
    // Game Content
    'game.chapter': 'IV',
    'game.title': 'Game Content',
    'game.subtitle': 'Three dimensions of mountain practice',
    'game.cat1.title': 'Mountain Practice',
    'game.cat1.desc': 'Complete physical challenges and spiritual records on real mountain paths.',
    'game.cat2.title': 'Cultural Puzzles',
    'game.cat2.desc': 'Find answers in stone inscriptions, temples, ancient paths and legends.',
    'game.cat3.title': 'Blessing Relay',
    'game.cat3.desc': 'Share blessings, knowledge and missions with the next participant.',
    
    // Knowledge
    'knowledge.chapter': 'V',
    'knowledge.title': 'Taishan Knowledge',
    'knowledge.subtitle': 'Each card reveals a dialogue with the mountain',
    'knowledge.reveal': 'Tap to Reveal',
    'knowledge.next': 'Next Card',
    
    // Benefits
    'benefits.chapter': 'VI',
    'benefits.title': 'What You Will Gain',
    'benefits.item1.title': 'A True Cultural Experience',
    'benefits.item1.desc': 'Not just sightseeing, but deep understanding with missions',
    'benefits.item2.title': 'Your Unique Fortune',
    'benefits.item2.desc': 'Your fortune slip becomes a unique souvenir',
    'benefits.item3.title': 'Opportunity to Spread Kindness',
    'benefits.item3.desc': 'Pass blessings to others, let love flow through the mountain',
    'benefits.item4.title': 'Taishan Cultural Knowledge',
    'benefits.item4.desc': 'Naturally learn history, folklore, and geography through play',
    
    // CTA
    'cta.title': 'Ready to Begin?',
    'cta.subtitle': 'Climb today, draw today, pass the light today',
    'cta.button': 'Draw Now',
    
    // Footer
    'footer.copyright': 'Taishan Legacy · Cultural Journey Game',
    'footer.desc': 'Making every climb a cultural heritage experience',
    
    // Language
    'lang.zh': '中文',
    'lang.en': 'English',
  },
};

const I18nContext = createContext<I18nContextType | undefined>(undefined);

export function I18nProvider({ children }: { children: ReactNode }) {
  const [language, setLanguageState] = useState<Language>('zh');

  const setLanguage = useCallback((lang: Language) => {
    setLanguageState(lang);
  }, []);

  const t = useCallback((key: string, fallback?: string): string => {
    return translations[language][key] || fallback || key;
  }, [language]);

  return (
    <I18nContext.Provider value={{ language, lang: language, setLanguage, t }}>
      {children}
    </I18nContext.Provider>
  );
}

export function useI18n() {
  const context = useContext(I18nContext);
  if (!context) {
    throw new Error('useI18n must be used within an I18nProvider');
  }
  return context;
}
