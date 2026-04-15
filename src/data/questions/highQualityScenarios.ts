// 高质量角色剧情问题 - 基于具体角色特点和剧情细节
import type { Question } from './index';

const highQualityScenariosQuestions: Question[] = [
  // 经典文学
  {
    id: 'hq-1',
    text: '你在傲慢与偏见的世界中，参加了尼日斐花园的舞会。达西先生傲慢地拒绝与你跳舞，你会如何回应？',
    category: 'mbti',
    options: [
      { id: 'hq-1-f', text: '感到愤怒，决定不再理他，寻找其他舞伴', scores: { mbti: { F: 2 } } },
      { id: 'hq-1-t', text: '保持礼貌，分析他的行为，可能有什么误会', scores: { mbti: { T: 2 } } }
    ]
  },
  {
    id: 'hq-2',
    text: '你在三体的世界中，被选为面壁者。罗辑找到你，建议你利用宇宙社会学的原理制定战略，你会？',
    category: 'stress',
    options: [
      { id: 'hq-2-problem', text: '深入研究宇宙社会学，制定详细的威慑计划', scores: { stress: { problemFocused: 2 } } },
      { id: 'hq-2-emotion', text: '感到巨大压力，但相信人类的智慧', scores: { stress: { emotionFocused: 2 } } }
    ]
  },
  {
    id: 'hq-3',
    text: '你在红楼梦的世界中，林黛玉因葬花而伤感。她邀请你一起葬花，你会？',
    category: 'social',
    options: [
      { id: 'hq-3-collaboration', text: '和她一起葬花，安慰她的情绪', scores: { social: { collaboration: 2 } } },
      { id: 'hq-3-independence', text: '理解她的心情，但更希望她振作起来', scores: { social: { independence: 2 } } }
    ]
  },
  // 类型文学
  {
    id: 'hq-4',
    text: '你在哈利波特的世界中，霍格沃茨的魁地奇比赛中，哈利的飞天扫帚被黑魔法控制。你会？',
    category: 'behavior',
    options: [
      { id: 'hq-4-proactive', text: '勇敢地冲上去，试图帮助哈利', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-4-reactive', text: '寻找邓布利多教授，寻求帮助', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-5',
    text: '你在星球大战的世界中，卢克·天行者邀请你一起前往达戈巴星寻找尤达大师。你会？',
    category: 'behavior',
    options: [
      { id: 'hq-5-proactive', text: '和他一起去，接受尤达的训练', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-5-reactive', text: '担心危险，但支持他的决定', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-6',
    text: '你在魔戒的世界中，佛罗多决定将魔戒扔进末日火山。甘道夫让你加入护戒小队，你会？',
    category: 'values',
    options: [
      { id: 'hq-6-universalism', text: '加入护戒小队，为了中土世界的和平', scores: { values: { universalism: 2 } } },
      { id: 'hq-6-achievement', text: '提升自己的实力，在关键时刻提供帮助', scores: { values: { achievement: 2 } } }
    ]
  },
  // 网络文学
  {
    id: 'hq-7',
    text: '你在斗破苍穹的世界中，萧炎要去云岚宗挑战纳兰嫣然。他邀请你一起去，你会？',
    category: 'behavior',
    options: [
      { id: 'hq-7-proactive', text: '和他一起去，共同面对云岚宗', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-7-reactive', text: '为他准备好疗伤丹药，在后方支持', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-8',
    text: '你在诡秘之主的世界中，克莱恩·莫雷蒂在贝克兰德遭遇了非凡者袭击。你会？',
    category: 'behavior',
    options: [
      { id: 'hq-8-proactive', text: '冲上去帮助他，共同对抗敌人', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-8-reactive', text: '寻找安全的地方，通知其他塔罗会成员', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-9',
    text: '你在我在惊悚游戏里封神的世界中，齐夏要进入一个危险的副本。他邀请你一起，你会？',
    category: 'stress',
    options: [
      { id: 'hq-9-problem', text: '做好充分准备，和他一起挑战', scores: { stress: { problemFocused: 2 } } },
      { id: 'hq-9-emotion', text: '相信他的实力，勇敢跟随', scores: { stress: { emotionFocused: 2 } } }
    ]
  },
  // 趣味搞笑问题
  {
    id: 'hq-10',
    text: '你在西游记的世界中，孙悟空变成一只苍蝇飞到你耳边说："小子，想不想学筋斗云？但要先帮我偷个桃子！" 你会？',
    category: 'behavior',
    options: [
      { id: 'hq-10-proactive', text: '大喊："想！偷桃就偷桃！"', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-10-reactive', text: '淡定地说："先让我考虑考虑，偷桃可是要被抓的"', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-11',
    text: '你在斗破苍穹的世界中，萧炎递给你一颗筑基丹说："这颗丹药给你，吃了能提升实力！不过可能会放屁三天..." 你会？',
    category: 'behavior',
    options: [
      { id: 'hq-11-proactive', text: '毫不犹豫地吃掉，实力最重要！', scores: { behavior: { proactive: 2 } } },
      { id: 'hq-11-reactive', text: '先问清楚有没有其他副作用', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'hq-12',
    text: '你在全职高手的世界中，叶修邀请你加入他的战队。但他说："每天要训练12小时，没有假期" 你会？',
    category: 'values',
    options: [
      { id: 'hq-12-achievement', text: '答应他，为了荣耀拼了！', scores: { values: { achievement: 2 } } },
      { id: 'hq-12-hedonism', text: '讨价还价，每天训练8小时就够了', scores: { values: { hedonism: 2 } } }
    ]
  }
];

export default highQualityScenariosQuestions;
