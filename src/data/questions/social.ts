// 社交风格相关问题 - 系列化风格
import type { Question } from './index';

const socialQuestions: Question[] = [
  {
    id: 'social-1',
    text: '你穿越到了一个充满修炼者的世界，加入了一个宗门。第一次参加宗门大会，大家都在讨论即将到来的秘境探险。你会？',
    category: 'social',
    options: [
      { id: 'social-1-leadership', text: '主动发言，提出自己的探险策略', scores: { social: { leadership: 2 } } },
      { id: 'social-1-collaboration', text: '认真听大家的讨论，适时发表意见', scores: { social: { collaboration: 2 } } },
      { id: 'social-1-independence', text: '默默听着，跟着大家行动就行', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-2',
    text: '宗门探险中，有一个新弟子操作失误，导致队伍陷入险境。其他弟子开始指责他，你会？',
    category: 'social',
    options: [
      { id: 'social-2-leadership', text: '站出来说："大家冷静，我们先解决眼前的问题"', scores: { social: { leadership: 2 } } },
      { id: 'social-2-collaboration', text: '安慰新弟子，鼓励他下次注意', scores: { social: { collaboration: 2 } } },
      { id: 'social-2-independence', text: '保持沉默，不参与争论', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-3',
    text: '宗门要参加大比，需要组建最强队伍。你被选为队长，需要选择队员。你会？',
    category: 'social',
    options: [
      { id: 'social-3-leadership', text: '根据实力和配合度选择队员', scores: { social: { leadership: 2 } } },
      { id: 'social-3-collaboration', text: '征求大家的意见，共同决定', scores: { social: { collaboration: 2 } } },
      { id: 'social-3-independence', text: '让副队长去处理，自己只负责指挥', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-4',
    text: '大比前，你发现一个队员和另一个队员之间有矛盾，影响了团队配合。这时你会？',
    category: 'social',
    options: [
      { id: 'social-4-leadership', text: '分别和他们谈话，调解矛盾', scores: { social: { leadership: 2 } } },
      { id: 'social-4-collaboration', text: '组织团队活动，促进大家的感情', scores: { social: { collaboration: 2 } } },
      { id: 'social-4-independence', text: '让他们自己解决，专注于比赛', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-5',
    text: '大比中，你们遇到了强大的对手，需要有人做出牺牲来争取胜利。这时你会？',
    category: 'social',
    options: [
      { id: 'social-5-leadership', text: '主动承担最危险的任务', scores: { social: { leadership: 2 } } },
      { id: 'social-5-collaboration', text: '和大家商量，共同决定', scores: { social: { collaboration: 2 } } },
      { id: 'social-5-independence', text: '让队长安排，自己执行', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-6',
    text: '你在宗门中遇到了一位前辈，他很欣赏你，想收你为徒。但你已经有师父了，这时你会？',
    category: 'social',
    options: [
      { id: 'social-6-leadership', text: '感谢前辈的赏识，但婉拒他的好意', scores: { social: { leadership: 2 } } },
      { id: 'social-6-collaboration', text: '和师父商量，看是否可以同时学习', scores: { social: { collaboration: 2 } } },
      { id: 'social-6-independence', text: '暂时不做决定，先了解更多信息', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-7',
    text: '宗门内有一个弟子被冤枉偷了东西，大家都在指责他。你觉得他可能是被冤枉的，这时你会？',
    category: 'social',
    options: [
      { id: 'social-7-leadership', text: '站出来为他说话，寻找证据证明他的清白', scores: { social: { leadership: 2 } } },
      { id: 'social-7-collaboration', text: '和其他相信他的弟子一起调查', scores: { social: { collaboration: 2 } } },
      { id: 'social-7-independence', text: '保持沉默，等待真相揭晓', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-8',
    text: '宗门要选择新的掌门，有两个候选人，各有支持者。你会？',
    category: 'social',
    options: [
      { id: 'social-8-leadership', text: '分析两个人的优缺点，提出自己的看法', scores: { social: { leadership: 2 } } },
      { id: 'social-8-collaboration', text: '和其他弟子讨论，了解大家的想法', scores: { social: { collaboration: 2 } } },
      { id: 'social-8-independence', text: '不参与讨论，等结果出来后支持新掌门', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-9',
    text: '新掌门上任后，要进行改革，触动了一些人的利益。你会？',
    category: 'social',
    options: [
      { id: 'social-9-leadership', text: '支持改革，提出自己的建议', scores: { social: { leadership: 2 } } },
      { id: 'social-9-collaboration', text: '和大家一起商量，寻找平衡点', scores: { social: { collaboration: 2 } } },
      { id: 'social-9-independence', text: '先观察一段时间，再做决定', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-10',
    text: '你在修炼上遇到了瓶颈，需要一位前辈的指点。但那位前辈性格古怪，很少见人。你会？',
    category: 'social',
    options: [
      { id: 'social-10-leadership', text: '主动去拜访前辈，用诚意打动他', scores: { social: { leadership: 2 } } },
      { id: 'social-10-collaboration', text: '通过其他前辈的介绍去拜访', scores: { social: { collaboration: 2 } } },
      { id: 'social-10-independence', text: '自己摸索，不麻烦别人', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-11',
    text: '你终于突破了瓶颈，实力大增。其他宗门想挖你过去，开出了很好的条件。你会？',
    category: 'social',
    options: [
      { id: 'social-11-leadership', text: '拒绝他们的好意，留在自己的宗门', scores: { social: { leadership: 2 } } },
      { id: 'social-11-collaboration', text: '和师父、师兄弟们商量', scores: { social: { collaboration: 2 } } },
      { id: 'social-11-independence', text: '自己考虑，权衡利弊', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'social-12',
    text: '你成为了宗门的中流砥柱，需要培养下一代弟子。你会？',
    category: 'social',
    options: [
      { id: 'social-12-leadership', text: '制定详细的培养计划，亲自教导', scores: { social: { leadership: 2 } } },
      { id: 'social-12-collaboration', text: '和其他前辈一起，共同培养', scores: { social: { collaboration: 2 } } },
      { id: 'social-12-independence', text: '让他们自己修炼，有问题再来问', scores: { social: { independence: 2 } } }
    ]
  }
];

export default socialQuestions;
