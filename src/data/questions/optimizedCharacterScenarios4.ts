// 优化后的角色剧情问题4 - 基于具体小说剧情记忆点
import type { Question } from './index';

const optimizedCharacterScenarios4: Question[] = [
  // 31. 废柴逆袭（参考《斗破苍穹》萧炎剧情）
  {
    id: 'optimized-31',
    text: '你曾经是家族的天才，却突然失去了修炼能力，成为人人嘲笑的废柴。三年后，你意外获得了一个神秘的戒指，里面有一位强大的灵魂。他可以帮助你恢复实力，但要求你帮他完成一件危险的事情。此刻你会怎么做？',
    category: 'behavior',
    options: [
      {
        id: 'optimized-31-a',
        text: '接受帮助，说："我要重新成为天才"',
        scores: { behavior: { proactive: 3, persistent: 3 }, values: { achievement: 3 } }
      },
      {
        id: 'optimized-31-b',
        text: '拒绝帮助，说："我要靠自己的力量"',
        scores: { behavior: { persistent: 2, reactive: 2 }, values: { tradition: 2 } }
      },
      {
        id: 'optimized-31-c',
        text: '先接受帮助，以后再决定是否帮他',
        scores: { behavior: { adaptable: 3, proactive: 2 }, values: { achievement: 2 } }
      },
      {
        id: 'optimized-31-d',
        text: '询问具体是什么危险的事情，再做决定',
        scores: { behavior: { adaptable: 2, persistent: 2 }, values: { universalism: 1 } }
      }
    ]
  },
  // 32. 盗墓探险（参考《盗墓笔记》吴邪剧情）
  {
    id: 'optimized-32',
    text: '你是一个古董店老板，收到了一封来自三叔的神秘信件，邀请你去探索一个古墓。信中说里面有你家族的秘密，但古墓中危险重重，可能有去无回。此刻你会怎么做？',
    category: 'behavior',
    options: [
      {
        id: 'optimized-32-a',
        text: '立刻出发，说："我要查明家族的秘密"',
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { tradition: 3 } }
      },
      {
        id: 'optimized-32-b',
        text: '拒绝邀请，说："安全最重要"',
        scores: { behavior: { reactive: 2, persistent: 2 }, values: { hedonism: 2 } }
      },
      {
        id: 'optimized-32-c',
        text: '找朋友一起去，增加安全系数',
        scores: { behavior: { adaptable: 3, proactive: 2 }, values: { benevolence: 2 } }
      },
      {
        id: 'optimized-32-d',
        text: '先调查古墓的情况，再做决定',
        scores: { behavior: { adaptable: 2, persistent: 3 }, values: { universalism: 2 } }
      }
    ]
  },
  // 33. 修真界的选择（参考《凡人修仙传》韩立剧情）
  {
    id: 'optimized-33',
    text: '你是一个普通的山村少年，偶然得到了一本修真功法。修炼需要大量的资源，你可以选择加入一个门派获得资源，或者独自修炼自由但艰难。此刻你会怎么做？',
    category: 'values',
    options: [
      {
        id: 'optimized-33-a',
        text: '加入门派，说："资源更重要"',
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 2 } }
      },
      {
        id: 'optimized-33-b',
        text: '独自修炼，说："自由更重要"',
        scores: { values: { hedonism: 3, universalism: 1 }, behavior: { reactive: 3 } }
      },
      {
        id: 'optimized-33-c',
        text: '先加入门派，获得资源后再离开',
        scores: { values: { achievement: 2, power: 2 }, behavior: { adaptable: 3 } }
      },
      {
        id: 'optimized-33-d',
        text: '寻找一个小门派，平衡资源和自由',
        scores: { values: { universalism: 2, achievement: 1 }, behavior: { adaptable: 2 } }
      }
    ]
  },
  // 34. 异世界穿越（参考《庆余年》范闲剧情）
  {
    id: 'optimized-34',
    text: '你是一个现代青年，意外穿越到了一个陌生的古代世界。你发现自己是一个权贵家庭的私生子，身份尴尬。你可以选择低调生活，或者利用现代知识在这个世界闯出一片天地。此刻你会怎么做？',
    category: 'behavior',
    options: [
      {
        id: 'optimized-34-a',
        text: '利用现代知识，说："我要改变这个世界"',
        scores: { behavior: { proactive: 3, adaptable: 3 }, values: { achievement: 3 } }
      },
      {
        id: 'optimized-34-b',
        text: '低调生活，说："安全最重要"',
        scores: { behavior: { reactive: 2, persistent: 2 }, values: { hedonism: 2 } }
      },
      {
        id: 'optimized-34-c',
        text: '选择性地使用现代知识，平衡风险和收益',
        scores: { behavior: { adaptable: 3, proactive: 2 }, values: { universalism: 2 } }
      },
      {
        id: 'optimized-34-d',
        text: '寻找回到现代的方法',
        scores: { behavior: { persistent: 3, reactive: 1 }, values: { tradition: 3 } }
      }
    ]
  },
  // 35. 魔法世界的成长（参考《哈利波特》哈利剧情）
  {
    id: 'optimized-35',
    text: '你是一个普通的孩子，突然发现自己是一个巫师，被邀请到魔法学校学习。但你也发现自己是一个被预言选中的人，将面临强大的黑暗势力。此刻你会怎么做？',
    category: 'values',
    options: [
      {
        id: 'optimized-35-a',
        text: '勇敢面对，说："这是我的责任"',
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-35-b',
        text: '拒绝预言，说："我只是个普通学生"',
        scores: { values: { hedonism: 3, universalism: 1 }, behavior: { reactive: 2 } }
      },
      {
        id: 'optimized-35-c',
        text: '一边学习魔法，一边准备应对黑暗势力',
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 3 } }
      },
      {
        id: 'optimized-35-d',
        text: '寻找其他有能力的人一起对抗黑暗势力',
        scores: { values: { benevolence: 2, universalism: 2 }, behavior: { adaptable: 2 } }
      }
    ]
  },
  // 36. 科幻世界的危机（参考《三体》叶文洁剧情）
  {
    id: 'optimized-36',
    text: '你是一名科学家，在研究中意外接收到了来自外星文明的信号。你可以选择回应这个信号，可能会带来先进的科技，但也可能引来侵略者。此刻你会怎么做？',
    category: 'values',
    options: [
      {
        id: 'optimized-36-a',
        text: '回应信号，说："人类需要先进科技"',
        scores: { values: { universalism: 3, achievement: 2 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-36-b',
        text: '不回应信号，说："安全最重要"',
        scores: { values: { tradition: 3, hedonism: 1 }, behavior: { reactive: 2 } }
      },
      {
        id: 'optimized-36-c',
        text: '与其他科学家商量，共同决定',
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 2 } }
      },
      {
        id: 'optimized-36-d',
        text: '先研究信号，了解外星文明的意图',
        scores: { values: { achievement: 2, universalism: 1 }, behavior: { persistent: 3 } }
      }
    ]
  },
  // 37. 江湖恩怨（参考《笑傲江湖》令狐冲剧情）
  {
    id: 'optimized-37',
    text: '你是一个门派的弟子，发现师父竟然是一个伪君子，做了许多坏事。你可以选择揭露师父的真面目，但会被门派追杀；或者保持沉默，继续做一个普通弟子。此刻你会怎么做？',
    category: 'values',
    options: [
      {
        id: 'optimized-37-a',
        text: '揭露真相，说："正义最重要"',
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-37-b',
        text: '保持沉默，说："门派重要"',
        scores: { values: { tradition: 3, hedonism: 1 }, behavior: { reactive: 2 } }
      },
      {
        id: 'optimized-37-c',
        text: '离开门派，不再参与门派事务',
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } }
      },
      {
        id: 'optimized-37-d',
        text: '暗中收集证据，寻找合适的时机揭露',
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } }
      }
    ]
  },
  // 38. 商业帝国（参考《大江东去》宋运辉剧情）
  {
    id: 'optimized-38',
    text: '你是一个工厂的技术员，发现了一种可以提高生产效率的方法。但实施这个方法需要大量的资金，你可以选择向领导建议，可能会得到重用；或者自己筹集资金创业，可能会获得更大的回报。此刻你会怎么做？',
    category: 'behavior',
    options: [
      {
        id: 'optimized-38-a',
        text: '向领导建议，说："为工厂做贡献"',
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { proactive: 2 } }
      },
      {
        id: 'optimized-38-b',
        text: '自己创业，说："我要实现自己的价值"',
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-38-c',
        text: '与领导合作，共同创业',
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 3 } }
      },
      {
        id: 'optimized-38-d',
        text: '先在工厂实施，积累经验后再创业',
        scores: { values: { achievement: 2, tradition: 1 }, behavior: { persistent: 3 } }
      }
    ]
  },
  // 39. 军事战争（参考《亮剑》李云龙剧情）
  {
    id: 'optimized-39',
    text: '你是一名军事指挥官，接到上级命令要进攻一个坚固的据点。你的部队装备落后，人员不足，但如果不进攻，会影响整个战役的进展。此刻你会怎么做？',
    category: 'behavior',
    options: [
      {
        id: 'optimized-39-a',
        text: '坚决进攻，说："服从命令是军人的天职"',
        scores: { values: { tradition: 3, achievement: 2 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-39-b',
        text: '向上级申请更多资源',
        scores: { values: { universalism: 2, power: 1 }, behavior: { adaptable: 2 } }
      },
      {
        id: 'optimized-39-c',
        text: '制定灵活的战术，减少伤亡',
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { adaptable: 3 } }
      },
      {
        id: 'optimized-39-d',
        text: '拒绝执行命令，说："不能让士兵白白牺牲"',
        scores: { values: { benevolence: 3, tradition: 1 }, behavior: { reactive: 3 } }
      }
    ]
  },
  // 40. 爱情与责任（参考《红楼梦》贾宝玉剧情）
  {
    id: 'optimized-40',
    text: '你是一个富家子弟，深爱着一个女子，但家族安排你与另一个门当户对的女子结婚。如果你拒绝结婚，会影响家族的利益；如果接受结婚，会伤害你爱的人。此刻你会怎么做？',
    category: 'values',
    options: [
      {
        id: 'optimized-40-a',
        text: '拒绝结婚，说："爱情最重要"',
        scores: { values: { benevolence: 3, hedonism: 2 }, behavior: { proactive: 3 } }
      },
      {
        id: 'optimized-40-b',
        text: '接受结婚，说："家族责任重要"',
        scores: { values: { tradition: 3, power: 2 }, behavior: { reactive: 2 } }
      },
      {
        id: 'optimized-40-c',
        text: '与家族协商，寻找其他解决方案',
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 3 } }
      },
      {
        id: 'optimized-40-d',
        text: '先结婚，再想办法与爱人在一起',
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { adaptable: 2 } }
      }
    ]
  }
];

export default optimizedCharacterScenarios4;