// 角色剧情问题3 - 为更多网络文学角色添加测试题
import type { Question } from './index';

const characterScenarios3Questions: Question[] = [
  // 问题21：惊悚游戏（网络文学 - 我在惊悚游戏里封神）
  {
    id: 'char-21',
    text: '你意外进入了一个惊悚游戏世界，只有完成游戏才能活着离开。每个游戏副本都充满了死亡陷阱，但也隐藏着巨大的机缘。在第一个副本中，你遇到了一个看起来很可靠的队友，他想和你组队。但你无意中听到他在和别人商量，想要在关键时刻牺牲你。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-21-a', 
        text: '假装不知道，在他之前先下手', 
        scores: { values: { power: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-21-b', 
        text: '找个借口离开他，自己完成副本', 
        scores: { social: { independence: 3 }, values: { hedonism: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-21-c', 
        text: '继续和他组队，但时刻提防他', 
        scores: { social: { collaboration: 2, independence: 1 }, behavior: { persistent: 2 } } 
      },
      { 
        id: 'char-21-d', 
        text: '想办法反利用他，让他为你所用', 
        scores: { values: { power: 2, achievement: 3 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 问题22：恐怖屋经营（网络文学 - 我有一座恐怖屋）
  {
    id: 'char-22',
    text: '你继承了一座恐怖屋，发现里面真的有各种灵异存在。但这些灵异存在大多都有悲惨的过去，并不是纯粹的恶鬼。你可以选择利用他们吓走顾客，也可以选择帮助他们完成心愿。但如果恐怖屋经营不善，你就会失去它。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-22-a', 
        text: '帮助这些灵异存在完成心愿', 
        scores: { values: { benevolence: 3, universalism: 2 }, social: { collaboration: 2 } } 
      },
      { 
        id: 'char-22-b', 
        text: '利用他们吓走顾客，经营好恐怖屋', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-22-c', 
        text: '两者兼顾，一边帮助他们一边经营', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-22-d', 
        text: '想办法摆脱这些灵异存在，重新装修恐怖屋', 
        scores: { values: { hedonism: 3, tradition: 1 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题23：大墟探索（网络文学 - 牧神记）
  {
    id: 'char-23',
    text: '你生活在一个叫做大墟的神秘地方，这里充满了各种危险和机缘。你天生残疾，但却拥有非凡的智慧。村子里的人都很照顾你，但你也知道，他们其实也在利用你。最近你发现了一个可以恢复身体的方法，但需要付出巨大的代价。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-23-a', 
        text: '不惜一切代价恢复身体', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-23-b', 
        text: '接受现在的自己，用智慧改变命运', 
        scores: { values: { tradition: 2, universalism: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'char-23-c', 
        text: '寻找其他方法，不想付出太大代价', 
        scores: { values: { hedonism: 2, universalism: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-23-d', 
        text: '利用村子里的人，让他们帮你恢复', 
        scores: { values: { power: 3, hedonism: 1 }, social: { leadership: 2 } } 
      }
    ]
  },
  // 问题24：宇宙武者（网络文学 - 吞噬星空）
  {
    id: 'char-24',
    text: '你是一位地球武者，在一次战斗中发现了宇宙的秘密。原来地球只是宇宙中一个微不足道的星球，而人类也面临着外星生物的威胁。你获得了一个快速变强的机会，但需要离开地球很长时间。而你在地球上还有家人和朋友。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-24-a', 
        text: '快速变强，然后回来保护地球', 
        scores: { values: { achievement: 3, universalism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-24-b', 
        text: '留在地球，和家人朋友在一起', 
        scores: { values: { benevolence: 3, tradition: 2 }, social: { collaboration: 2 } } 
      },
      { 
        id: 'char-24-c', 
        text: '想办法兼顾两者，定期回来看看', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-24-d', 
        text: '带着家人朋友一起走', 
        scores: { values: { benevolence: 3, hedonism: 2 }, social: { collaboration: 3 } } 
      }
    ]
  },
  // 问题25：部落少年（网络文学 - 莽荒纪）
  {
    id: 'char-25',
    text: '你是一个部落少年，在一次偶然的机会中获得了一个神秘的传承。这个传承可以让你快速变强，但也会让你逐渐失去人性。你的部落正面临着其他部落的威胁，急需一位强者来保护部落。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-25-a', 
        text: '接受传承，哪怕失去人性也要保护部落', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-25-b', 
        text: '不接受传承，寻找其他方法变强', 
        scores: { values: { universalism: 2, hedonism: 1 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'char-25-c', 
        text: '部分接受传承，控制使用的程度', 
        scores: { values: { universalism: 2, tradition: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-25-d', 
        text: '利用传承让自己变强，然后离开部落', 
        scores: { values: { achievement: 3, power: 2 }, social: { independence: 3 } } 
      }
    ]
  },
  // 问题26：弃少崛起（网络文学 - 最强弃少）
  {
    id: 'char-26',
    text: '你是一个被家族抛弃的少爷，在最落魄的时候意外获得了一个神秘的传承。这个传承可以让你快速变强，但也会引来无数麻烦。你的家族听说你获得了传承，又想把你找回去。而你以前喜欢的人也来找你了。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-26-a', 
        text: '不回家族，自己打拼出一片天地', 
        scores: { values: { achievement: 3, independence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-26-b', 
        text: '回到家族，利用家族的资源发展', 
        scores: { values: { tradition: 2, achievement: 2 }, social: { collaboration: 2 } } 
      },
      { 
        id: 'char-26-c', 
        text: '想办法和家族达成合作关系', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-26-d', 
        text: '先看以前喜欢的人是什么态度', 
        scores: { values: { hedonism: 2, benevolence: 2 }, behavior: { reactive: 2 } } 
      }
    ]
  },
  // 问题27：长生界（网络文学 - 长生界）
  {
    id: 'char-27',
    text: '你从人间界来到了长生界，发现这里充满了各种神话传说中的人物。你一直在寻找自己的身世之谜，但每次接近真相都会遇到危险。有人告诉你，知道真相后你可能会后悔，但你也可能会获得巨大的力量。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-27-a', 
        text: '不顾一切寻找真相', 
        scores: { values: { achievement: 3, universalism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-27-b', 
        text: '暂时放下，先在长生界站稳脚跟', 
        scores: { values: { tradition: 2, hedonism: 1 }, behavior: { persistent: 2 } } 
      },
      { 
        id: 'char-27-c', 
        text: '想办法在不冒太大风险的情况下寻找', 
        scores: { values: { universalism: 2, hedonism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-27-d', 
        text: '利用别人帮你寻找真相', 
        scores: { values: { power: 3, achievement: 1 }, social: { leadership: 2 } } 
      }
    ]
  },
  // 问题28：剑来江湖（网络文学 - 剑来）
  {
    id: 'char-28',
    text: '你是一个来自小镇的少年，虽然出身平凡但心怀正义。你在江湖中历练，遇到了各种各样的人。有人告诉你，要在江湖中生存下去，就必须心狠手辣，不能太讲原则。但你也看到了，那些遵守原则的人虽然过得艰难，但都问心无愧。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-28-a', 
        text: '坚守自己的原则，哪怕过得艰难', 
        scores: { values: { tradition: 3, universalism: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'char-28-b', 
        text: '适应江湖规则，变得心狠手辣', 
        scores: { values: { power: 3, hedonism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-28-c', 
        text: '在两者之间找到平衡', 
        scores: { values: { universalism: 2, tradition: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-28-d', 
        text: '离开江湖，找个地方安静生活', 
        scores: { values: { hedonism: 3, benevolence: 1 }, stress: { avoidance: 2 } } 
      }
    ]
  }
];

export default characterScenarios3Questions;
