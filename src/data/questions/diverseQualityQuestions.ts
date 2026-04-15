// 多样化高质量问题 - 包含搞笑、互动性强的问题
import type { Question } from './index';

const diverseQualityQuestions: Question[] = [
  // 搞笑类问题
  {
    id: 'fun-1',
    text: '你在斗罗大陆的世界中，唐三给了你一根蓝银草，告诉你它能变成任何东西。你最想让它变成什么？',
    category: 'values',
    options: [
      { id: 'fun-1-hedonism', text: '变成无限零食机，永远有吃不完的美食', scores: { values: { hedonism: 2 } } },
      { id: 'fun-1-achievement', text: '变成超级修炼加速器，快速提升实力', scores: { values: { achievement: 2 } } }
    ]
  },
  {
    id: 'fun-2',
    text: '你在哈利波特的世界中，收到了一封霍格沃茨的录取通知书，但猫头鹰把信送到了厕所。你会？',
    category: 'behavior',
    options: [
      { id: 'fun-2-proactive', text: '兴奋地捡起信，不管多脏都要去霍格沃茨', scores: { behavior: { proactive: 2 } } },
      { id: 'fun-2-reactive', text: '先洗干净信，再仔细阅读', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'fun-3',
    text: '你在西游记的世界中，孙悟空教了你一个法术，但只能变一种动物。你会选择变成什么？',
    category: 'behavior',
    options: [
      { id: 'fun-3-proactive', text: '变成龙，威风凛凛', scores: { behavior: { proactive: 2 } } },
      { id: 'fun-3-adaptable', text: '变成猫，自由自在', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  {
    id: 'fun-4',
    text: '你在魔戒的世界中，发现了一枚戒指，但它不是魔戒，而是一枚能让你永远不洗头的戒指。你会？',
    category: 'values',
    options: [
      { id: 'fun-4-hedonism', text: '立刻戴上，再也不用洗头了', scores: { values: { hedonism: 2 } } },
      { id: 'fun-4-tradition', text: '拒绝使用，保持良好卫生习惯', scores: { values: { tradition: 2 } } }
    ]
  },
  // 互动性强的问题
  {
    id: 'interactive-1',
    text: '你在斗破苍穹的世界中，萧炎邀请你一起去魔兽山脉。你会选择带什么装备？',
    category: 'behavior',
    options: [
      { id: 'interactive-1-proactive', text: '带足药品和武器，准备应对各种危险', scores: { behavior: { proactive: 2 } } },
      { id: 'interactive-1-adaptable', text: '轻装上阵，相信自己的应变能力', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  {
    id: 'interactive-2',
    text: '你在诡秘之主的世界中，加入了塔罗会。你会选择什么代号？',
    category: 'social',
    options: [
      { id: 'interactive-2-leadership', text: '选择霸气的代号，展现自己的实力', scores: { social: { leadership: 2 } } },
      { id: 'interactive-2-collaboration', text: '选择低调的代号，默默积累力量', scores: { social: { collaboration: 2 } } }
    ]
  },
  {
    id: 'interactive-3',
    text: '你在全职高手的世界中，加入了叶修的战队。你会选择什么职业？',
    category: 'behavior',
    options: [
      { id: 'interactive-3-proactive', text: '选择输出职业，冲锋在前', scores: { behavior: { proactive: 2 } } },
      { id: 'interactive-3-reactive', text: '选择辅助职业，支援队友', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'interactive-4',
    text: '你在剑来的世界中，陈平安教了你一套剑法。你会如何练习？',
    category: 'behavior',
    options: [
      { id: 'interactive-4-persistent', text: '每天刻苦练习，精益求精', scores: { behavior: { persistent: 2 } } },
      { id: 'interactive-4-adaptable', text: '根据自己的风格，灵活调整剑法', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  // 基于具体剧情细节的问题
  {
    id: 'detail-1',
    text: '你在傲慢与偏见的世界中，参加了彬格莱先生的舞会。达西先生邀请你跳舞，你会？',
    category: 'social',
    options: [
      { id: 'detail-1-collaboration', text: '接受邀请，给他一个机会', scores: { social: { collaboration: 2 } } },
      { id: 'detail-1-independence', text: '拒绝邀请，保持自己的骄傲', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'detail-2',
    text: '你在三体的世界中，罗辑成为了面壁者。他邀请你加入他的计划，你会？',
    category: 'behavior',
    options: [
      { id: 'detail-2-proactive', text: '全力支持，为人类的未来而战', scores: { behavior: { proactive: 2 } } },
      { id: 'detail-2-reactive', text: '保持距离，观察事态发展', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'detail-3',
    text: '你在红楼梦的世界中，林黛玉葬花时邀请你一起，你会？',
    category: 'social',
    options: [
      { id: 'detail-3-collaboration', text: '陪她一起葬花，安慰她的悲伤', scores: { social: { collaboration: 2 } } },
      { id: 'detail-3-independence', text: '理解她的心情，但选择独自离开', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'detail-4',
    text: '你在星球大战的世界中，卢克·天行者要去面对达斯·维达。他邀请你一起，你会？',
    category: 'behavior',
    options: [
      { id: 'detail-4-proactive', text: '勇敢跟随，共同面对黑暗面', scores: { behavior: { proactive: 2 } } },
      { id: 'detail-4-reactive', text: '在后方提供支援，确保安全', scores: { behavior: { reactive: 2 } } }
    ]
  },
  // 更多搞笑问题
  {
    id: 'fun-5',
    text: '你在夺宝奇兵的世界中，印第安纳·琼斯的帽子被风吹走了。你会？',
    category: 'behavior',
    options: [
      { id: 'fun-5-proactive', text: '立刻去追，那可是标志性的帽子', scores: { behavior: { proactive: 2 } } },
      { id: 'fun-5-reactive', text: '告诉他帽子不重要，宝藏更重要', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'fun-6',
    text: '你在爱丽丝梦游仙境的世界中，疯帽子邀请你参加茶会，但茶会已经持续了十年。你会？',
    category: 'values',
    options: [
      { id: 'fun-6-hedonism', text: '欣然参加，享受永远的茶会', scores: { values: { hedonism: 2 } } },
      { id: 'fun-6-achievement', text: '礼貌拒绝，继续自己的冒险', scores: { values: { achievement: 2 } } }
    ]
  },
  // 更多互动性问题
  {
    id: 'interactive-5',
    text: '你在我在惊悚游戏里封神的世界中，齐夏给了你一个游戏道具，你会选择？',
    category: 'behavior',
    options: [
      { id: 'interactive-5-proactive', text: '选择攻击型道具，主动出击', scores: { behavior: { proactive: 2 } } },
      { id: 'interactive-5-reactive', text: '选择防御型道具，确保安全', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'interactive-6',
    text: '你在凡人修仙传的世界中，韩立给了你一颗丹药。你会？',
    category: 'behavior',
    options: [
      { id: 'interactive-6-persistent', text: '仔细研究丹药的功效，再决定是否服用', scores: { behavior: { persistent: 2 } } },
      { id: 'interactive-6-adaptable', text: '相信韩立，直接服用', scores: { behavior: { adaptable: 2 } } }
    ]
  }
];

export default diverseQualityQuestions;