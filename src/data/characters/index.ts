// 角色数据索引文件
export interface Character {
  id: string;
  name: string;
  novel: string;
  author: string;
  description: string;
  image: string;
  type: 'classic' | 'genre' | 'web';
  webPlatform?: 'qidian' | 'fanqie' | 'other';
  traits: {
    mbti: string;
    sbti?: string;
    horoscope: {
      sun?: string; // 太阳星座
      moon?: string; // 月亮星座
      ascendant?: string; // 上升星座
      element?: string; // 元素属性
    };
    bigFive?: {
      openness: number; // 开放性
      conscientiousness: number; // 责任心
      extraversion: number; // 外向性
      agreeableness: number; // 宜人性
      neuroticism: number; // 神经质
    };
    enneagram?: number; // 九型人格类型
    disk?: 'D' | 'I' | 'S' | 'C'; // DISK性格类型
    gallup?: string; // 盖洛普优势
    values?: {
      achievement: number; // 成就
      benevolence: number; //  benevolence
      tradition: number; // 传统
      hedonism: number; // 享乐
      power: number; // 权力
      universalism: number; // 普世主义
    };
    behavior?: {
      proactive: number; // 主动性
      reactive: number; // 反应性
      adaptable: number; // 适应性
      persistent: number; // 持久性
    };
    stress?: {
      problemFocused: number; // 问题聚焦
      emotionFocused: number; // 情绪聚焦
      avoidance: number; // 回避
    };
    social?: {
      leadership: number; // 领导力
      collaboration: number; // 合作性
      independence: number; // 独立性
      sociability: number; // 社交性
    };
    webLiteratureTraits?: {
      growth: number;
      goldenFinger: number;
      counterattack: number;
      luck: number;
    };
  };
  personality: {
    strengths: string[];
    weaknesses: string[];
  };
}

// 导入各分类角色
import classicCharacters from './classic';
import genreCharacters from './genre';
import webCharacters from './web';

// 合并所有角色
const characters: Character[] = [
  ...classicCharacters,
  ...genreCharacters,
  ...webCharacters
];

export default characters;