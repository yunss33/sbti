// 经典文学问题 - 基于经典文学作品的剧情场景
import type { Question } from './index';

const classicLiteratureQuestions: Question[] = [
  // 1. 老人与海（老人视角）- 参考《老人与海》圣地亚哥与大马林鱼搏斗剧情
  {
    id: 'classic-1',
    text: '你是一位老渔夫，已经84天没有捕到鱼了。第85天，你终于钓到了一条巨大的马林鱼。它拖着你的小船在海上漂流了三天三夜，你累得精疲力尽，但它仍然没有放弃。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-1-a', 
        text: '继续坚持，说："人可以被毁灭，但不能被打败"', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'classic-1-b', 
        text: '放手，说："这条鱼太大了，我对付不了它"', 
        scores: { values: { hedonism: 2, security: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'classic-1-c', 
        text: '想办法智取，消耗鱼的体力', 
        scores: { values: { achievement: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'classic-1-d', 
        text: '向上帝祈祷，希望得到帮助', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      }
    ]
  },
  // 2. 老人与海（男孩视角）- 参考《老人与海》曼诺林与老人的关系剧情
  {
    id: 'classic-2',
    text: '你是一个小男孩，曾经和一位老渔夫一起出海捕鱼。但因为他太久没有捕到鱼，你的父母不让你再和他一起出海。有一天，老渔夫告诉你他要再次出海，希望你能和他一起去。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-2-a', 
        text: '偷偷和他一起出海，说："我相信你能捕到鱼"', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'classic-2-b', 
        text: '听从父母的话，不去出海', 
        scores: { values: { tradition: 3, security: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'classic-2-c', 
        text: '说服父母让你去，说："老渔夫需要我的帮助"', 
        scores: { values: { benevolence: 2, universalism: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'classic-2-d', 
        text: '给老渔夫准备一些食物和水，祝他好运', 
        scores: { values: { benevolence: 2, hedonism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 3. 福尔摩斯探案（福尔摩斯视角）- 参考《福尔摩斯探案集》福尔摩斯探案剧情
  {
    id: 'classic-3',
    text: '你是一位著名的侦探，接到了一个离奇的谋杀案。现场没有明显的线索，警方一筹莫展。你仔细观察现场，发现了一些细微的痕迹。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'classic-3-a', 
        text: '根据线索进行推理，锁定嫌疑人', 
        scores: { behavior: { proactive: 3, persistent: 3 }, values: { achievement: 3 } } 
      },
      { 
        id: 'classic-3-b', 
        text: '询问目击者，收集更多信息', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { universalism: 2 } } 
      },
      { 
        id: 'classic-3-c', 
        text: '分析现场的物理证据，寻找突破口', 
        scores: { behavior: { persistent: 3, adaptable: 2 }, values: { achievement: 2 } } 
      },
      { 
        id: 'classic-3-d', 
        text: '等待更多线索出现', 
        scores: { behavior: { reactive: 3, persistent: 1 }, values: { hedonism: 2 } } 
      }
    ]
  },
  // 4. 福尔摩斯探案（华生视角）- 参考《福尔摩斯探案集》华生医生的视角
  {
    id: 'classic-4',
    text: '你是一位医生，也是著名侦探的助手。他接到了一个离奇的谋杀案，邀请你一起调查。现场没有明显的线索，他却发现了一些你没有注意到的细节。此刻你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'classic-4-a', 
        text: '向他请教他发现了什么，学习他的推理方法', 
        scores: { social: { collaboration: 3 }, values: { achievement: 2 } } 
      },
      { 
        id: 'classic-4-b', 
        text: '按照自己的方式调查，寻找其他线索', 
        scores: { social: { independence: 2 }, values: { universalism: 2 } } 
      },
      { 
        id: 'classic-4-c', 
        text: '帮助他收集证据，做他的助手', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 2 } } 
      },
      { 
        id: 'classic-4-d', 
        text: '记录他的调查过程，准备写成故事', 
        scores: { social: { independence: 2 }, values: { hedonism: 2 } } 
      }
    ]
  },
  // 5. 哈姆雷特（哈姆雷特视角）- 参考《哈姆雷特》哈姆雷特复仇剧情
  {
    id: 'classic-5',
    text: '你是一位王子，发现你的父亲被你的叔叔谋杀，母亲改嫁了叔叔。你发誓要为父亲报仇，但你不确定是否应该立即行动。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-5-a', 
        text: '立即行动，杀死叔叔为父亲报仇', 
        scores: { values: { power: 3, achievement: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'classic-5-b', 
        text: '先收集证据，确保叔叔确实是凶手', 
        scores: { values: { universalism: 3, achievement: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'classic-5-c', 
        text: '假装疯癫，迷惑叔叔，寻找最佳时机', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'classic-5-d', 
        text: '放弃复仇，离开国家，开始新的生活', 
        scores: { values: { hedonism: 3, benevolence: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 6. 简·爱（简·爱视角）- 参考《简·爱》简·爱与罗切斯特的爱情剧情
  {
    id: 'classic-6',
    text: '你是一位家庭教师，爱上了你的雇主。但你发现他已经有了妻子，一个被关在阁楼里的疯女人。他向你求婚，说他会想办法解决这个问题。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-6-a', 
        text: '拒绝他的求婚，说："我不能做你的情妇"', 
        scores: { values: { universalism: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'classic-6-b', 
        text: '接受他的求婚，相信他会解决问题', 
        scores: { values: { hedonism: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'classic-6-c', 
        text: '要求他先离婚，再考虑结婚', 
        scores: { values: { universalism: 2, tradition: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'classic-6-d', 
        text: '离开他，寻找新的生活', 
        scores: { values: { selfDirection: 3, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 7. 格列佛游记（格列佛视角）- 参考《格列佛游记》格列佛在小人国的剧情
  {
    id: 'classic-7',
    text: '你是一位航海家，在一次航行中遇险，被冲到了一个小人国。小人们把你绑起来，对你充满敌意。你体型巨大，轻易就能摆脱束缚，但你不想伤害他们。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'classic-7-a', 
        text: '温和地与小人们沟通，表明自己没有恶意', 
        scores: { behavior: { proactive: 2, adaptable: 2 }, values: { benevolence: 3 } } 
      },
      { 
        id: 'classic-7-b', 
        text: '摆脱束缚，离开小人国', 
        scores: { behavior: { proactive: 3, adaptable: 1 }, values: { hedonism: 2 } } 
      },
      { 
        id: 'classic-7-c', 
        text: '帮助小人们解决问题，赢得他们的信任', 
        scores: { behavior: { proactive: 3, adaptable: 3 }, values: { universalism: 3 } } 
      },
      { 
        id: 'classic-7-d', 
        text: '保持不动，等待小人们改变态度', 
        scores: { behavior: { reactive: 3, adaptable: 1 }, values: { benevolence: 2 } } 
      }
    ]
  },
  // 8. 呼啸山庄（希斯克利夫视角）- 参考《呼啸山庄》希斯克利夫复仇剧情
  {
    id: 'classic-8',
    text: '你是一个被收养的孤儿，深爱着收养家庭的女儿。但她嫁给了一个富有的绅士，你发誓要复仇。多年后，你变得富有，回到了山庄，开始实施你的复仇计划。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-8-a', 
        text: '无情地复仇，摧毁所有伤害过你的人', 
        scores: { values: { power: 3, achievement: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'classic-8-b', 
        text: '放下仇恨，与过去和解', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'classic-8-c', 
        text: '报复那些伤害过你的人，但不伤及无辜', 
        scores: { values: { power: 2, universalism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'classic-8-d', 
        text: '专注于自己的生活，不再理会过去的恩怨', 
        scores: { values: { hedonism: 3, universalism: 1 }, behavior: { reactive: 2 } } 
      }
    ]
  },
  // 9. 傲慢与偏见（伊丽莎白视角）- 参考《傲慢与偏见》伊丽莎白与达西的爱情剧情
  {
    id: 'classic-9',
    text: '你是一位聪明独立的女性，遇到了一位傲慢的绅士。他最初对你有偏见，你也对他有误解。后来你发现他其实是一个善良的人，他向你求婚。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'classic-9-a', 
        text: '接受他的求婚，放下过去的误解', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'classic-9-b', 
        text: '拒绝他的求婚，坚持自己的原则', 
        scores: { values: { selfDirection: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'classic-9-c', 
        text: '要求他证明自己的诚意', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'classic-9-d', 
        text: '考虑一段时间，再做决定', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 10. 鲁滨逊漂流记（鲁滨逊视角）- 参考《鲁滨逊漂流记》鲁滨逊荒岛求生剧情
  {
    id: 'classic-10',
    text: '你是一位水手，在一次航行中遭遇海难，被冲到了一个荒岛上。你孤独一人，没有食物和水，也没有离开的希望。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'classic-10-a', 
        text: '积极寻找食物和水，搭建住所，生存下去', 
        scores: { behavior: { proactive: 3, persistent: 3 }, values: { achievement: 3 } } 
      },
      { 
        id: 'classic-10-b', 
        text: '等待救援，相信会有人来救你', 
        scores: { behavior: { reactive: 3, persistent: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'classic-10-c', 
        text: '制作工具，尝试离开荒岛', 
        scores: { behavior: { proactive: 3, adaptable: 3 }, values: { achievement: 2 } } 
      },
      { 
        id: 'classic-10-d', 
        text: '接受现实，在荒岛上生活，享受孤独', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { hedonism: 2 } } 
      }
    ]
  }
];

export default classicLiteratureQuestions;