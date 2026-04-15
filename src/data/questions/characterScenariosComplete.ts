// 角色剧情问题 - 完整覆盖剩余20个角色
import type { Question } from './index';

const characterScenariosCompleteQuestions: Question[] = [
  // 类型文学 - 未覆盖角色
  {
    id: 'char-21',
    text: '你在摆渡人的世界中，穿越到了生死之间的荒原。崔斯坦作为你的摆渡人，你会如何与他相处？',
    category: 'social',
    options: [
      { id: 'char-21-collaboration', text: '与他建立信任，共同面对荒原的挑战', scores: { social: { collaboration: 2 } } },
      { id: 'char-21-independence', text: '保持独立，依靠自己的力量穿越', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'char-22',
    text: '你在魔戒的世界中，遇到了莱戈拉斯。他邀请你一起前往瑞文戴尔，你会？',
    category: 'behavior',
    options: [
      { id: 'char-22-proactive', text: '欣然前往，欣赏沿途的风景', scores: { behavior: { proactive: 2 } } },
      { id: 'char-22-reactive', text: '先了解目的地的情况，再做决定', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-23',
    text: '你在白夜行的世界中，遇到了桐原亮司。他向你展示了他的剪纸艺术，你会？',
    category: 'values',
    options: [
      { id: 'char-23-benevolence', text: '欣赏他的才华，给予鼓励', scores: { values: { benevolence: 2 } } },
      { id: 'char-23-tradition', text: '保持距离，不介入他的生活', scores: { values: { tradition: 2 } } }
    ]
  },
  {
    id: 'char-24',
    text: '你在心理罪的世界中，遇到了方木。他邀请你协助调查一起连环杀人案，你会？',
    category: 'stress',
    options: [
      { id: 'char-24-problem', text: '积极参与，帮助分析线索', scores: { stress: { problemFocused: 2 } } },
      { id: 'char-24-emotion', text: '支持他，但不直接参与案件', scores: { stress: { emotionFocused: 2 } } }
    ]
  },
  {
    id: 'char-25',
    text: '你在招魂的世界中，遇到了沃伦夫妇。他们邀请你协助调查一起超自然事件，你会？',
    category: 'behavior',
    options: [
      { id: 'char-25-proactive', text: '勇敢参与，相信科学与信念', scores: { behavior: { proactive: 2 } } },
      { id: 'char-25-reactive', text: '谨慎考虑，确保自身安全', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-26',
    text: '你在三体的世界中，遇到了叶文洁。她向你讲述了三体文明的存在，你会？',
    category: 'values',
    options: [
      { id: 'char-26-universalism', text: '相信她，希望与三体文明和平交流', scores: { values: { universalism: 2 } } },
      { id: 'char-26-tradition', text: '怀疑她的说法，保持警惕', scores: { values: { tradition: 2 } } }
    ]
  },
  {
    id: 'char-27',
    text: '你在何以笙箫默的世界中，遇到了何以琛。他向你倾诉对赵默笙的思念，你会？',
    category: 'social',
    options: [
      { id: 'char-27-collaboration', text: '倾听他的烦恼，给予安慰', scores: { social: { collaboration: 2 } } },
      { id: 'char-27-leadership', text: '鼓励他主动寻找赵默笙', scores: { social: { leadership: 2 } } }
    ]
  },
  {
    id: 'char-28',
    text: '你在何以笙箫默的世界中，遇到了赵默笙。她向你讲述在美国的经历，你会？',
    category: 'social',
    options: [
      { id: 'char-28-collaboration', text: '倾听她的故事，给予支持', scores: { social: { collaboration: 2 } } },
      { id: 'char-28-leadership', text: '鼓励她面对过去，回到何以琛身边', scores: { social: { leadership: 2 } } }
    ]
  },
  {
    id: 'char-29',
    text: '你在微微一笑很倾城的世界中，遇到了肖奈。他邀请你加入他的游戏团队，你会？',
    category: 'behavior',
    options: [
      { id: 'char-29-proactive', text: '欣然加入，发挥自己的特长', scores: { behavior: { proactive: 2 } } },
      { id: 'char-29-reactive', text: '先了解团队情况，再做决定', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-30',
    text: '你在夺宝奇兵的世界中，遇到了印第安纳·琼斯。他邀请你一起寻找失落的圣杯，你会？',
    category: 'behavior',
    options: [
      { id: 'char-30-proactive', text: '立即出发，享受冒险的乐趣', scores: { behavior: { proactive: 2 } } },
      { id: 'char-30-reactive', text: '准备充分后再出发，确保安全', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-31',
    text: '你在爱丽丝梦游仙境的世界中，遇到了爱丽丝。她邀请你一起探索仙境，你会？',
    category: 'behavior',
    options: [
      { id: 'char-31-proactive', text: '充满好奇地跟随她，探索未知', scores: { behavior: { proactive: 2 } } },
      { id: 'char-31-reactive', text: '谨慎跟随，保持警惕', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-32',
    text: '你在彼得·潘的世界中，遇到了彼得·潘。他邀请你前往永无岛，你会？',
    category: 'values',
    options: [
      { id: 'char-32-hedonism', text: '欣然前往，享受永远的童年', scores: { values: { hedonism: 2 } } },
      { id: 'char-32-achievement', text: '婉拒邀请，选择继续成长', scores: { values: { achievement: 2 } } }
    ]
  },
  // 网络文学 - 未覆盖角色
  {
    id: 'char-33',
    text: '你在我有一座恐怖屋的世界中，遇到了林七夜。他邀请你参观他的恐怖屋，你会？',
    category: 'behavior',
    options: [
      { id: 'char-33-proactive', text: '勇敢进入，体验刺激', scores: { behavior: { proactive: 2 } } },
      { id: 'char-33-reactive', text: '谨慎参观，保持距离', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-34',
    text: '你在轮回乐园的世界中，遇到了苏晓。他邀请你加入他的队伍，一起完成任务，你会？',
    category: 'social',
    options: [
      { id: 'char-34-collaboration', text: '加入队伍，配合他的行动', scores: { social: { collaboration: 2 } } },
      { id: 'char-34-independence', text: '选择独自行动，保持自由', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'char-35',
    text: '你在牧神记的世界中，遇到了秦牧。他邀请你一起探索大墟的秘密，你会？',
    category: 'behavior',
    options: [
      { id: 'char-35-proactive', text: '兴奋地加入，共同探索', scores: { behavior: { proactive: 2 } } },
      { id: 'char-35-reactive', text: '谨慎跟随，确保安全', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-36',
    text: '你在吞噬星空的世界中，遇到了罗峰。他邀请你一起修炼，共同保护地球，你会？',
    category: 'values',
    options: [
      { id: 'char-36-achievement', text: '努力修炼，成为强者', scores: { values: { achievement: 2 } } },
      { id: 'char-36-benevolence', text: '尽自己所能，保护身边的人', scores: { values: { benevolence: 2 } } }
    ]
  },
  {
    id: 'char-37',
    text: '你在莽荒纪的世界中，遇到了纪宁。他邀请你一起修行，追求更高的境界，你会？',
    category: 'behavior',
    options: [
      { id: 'char-37-persistent', text: '坚持不懈地修行，追求极致', scores: { behavior: { persistent: 2 } } },
      { id: 'char-37-adaptable', text: '根据自身情况，灵活修行', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  {
    id: 'char-38',
    text: '你在最强弃少的世界中，遇到了叶默。他向你展示了他的修炼成果，你会？',
    category: 'social',
    options: [
      { id: 'char-38-leadership', text: '向他学习，努力提升自己', scores: { social: { leadership: 2 } } },
      { id: 'char-38-collaboration', text: '与他建立友谊，互相帮助', scores: { social: { collaboration: 2 } } }
    ]
  },
  {
    id: 'char-39',
    text: '你在长生界的世界中，遇到了萧晨。他邀请你一起寻找身世之谜，你会？',
    category: 'behavior',
    options: [
      { id: 'char-39-proactive', text: '主动参与，共同探索', scores: { behavior: { proactive: 2 } } },
      { id: 'char-39-reactive', text: '跟随他的脚步，提供支持', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'char-40',
    text: '你在诸界末日在线的世界中，遇到了顾青山。他邀请你加入他的队伍，一起对抗末日，你会？',
    category: 'values',
    options: [
      { id: 'char-40-universalism', text: '加入队伍，保护更多的人', scores: { values: { universalism: 2 } } },
      { id: 'char-40-achievement', text: '提升自己的实力，成为队伍的核心', scores: { values: { achievement: 2 } } }
    ]
  }
];

export default characterScenariosCompleteQuestions;