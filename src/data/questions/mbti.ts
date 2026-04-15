// MBTI 相关问题 - 系列化风格
import type { Question } from './index';

const mbtiQuestions: Question[] = [
  {
    id: 'mbti-1',
    text: '你穿越到了一个充满修炼者的世界，成为了一个普通家族的子弟。今天是家族的天赋测试日，你站在测试石前，周围的族人都在议论纷纷。测试开始了，你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-1-e', text: '自信地走到测试石前，接受大家的注视', scores: { mbti: { E: 2 } } },
      { id: 'mbti-1-i', text: '默默等待，直到轮到自己', scores: { mbti: { I: 2 } } }
    ]
  },
  {
    id: 'mbti-2',
    text: '测试结果出来了，你的天赋并不理想，族人们开始窃窃私语。这时，一位衣着华丽的少女走过来，她是家族中最有天赋的子弟。她看着你说："看来你的天赋也就这样了。" 你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-2-s', text: '低头看着自己的手，默默地握紧拳头', scores: { mbti: { S: 2 } } },
      { id: 'mbti-2-n', text: '抬起头，眼神坚定地说："等着瞧，我会证明自己的。"', scores: { mbti: { N: 2 } } }
    ]
  },
  {
    id: 'mbti-3',
    text: '你在家族的藏书阁中发现了一本古老的功法，封面上写着"焚诀"二字。书里提到，修炼此功法需要吞噬异火，九死一生，但威力无穷。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-3-t', text: '分析利弊：虽然危险，但这是改变命运的机会', scores: { mbti: { T: 2 } } },
      { id: 'mbti-3-f', text: '感觉这是冥冥中的缘分，决定冒险一试', scores: { mbti: { F: 2 } } }
    ]
  },
  {
    id: 'mbti-4',
    text: '你决定修炼焚诀，需要寻找第一团异火。你打听到魔兽山脉中有一团二阶异火，但那里危险重重。出发前，你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-4-j', text: '制定详细计划，准备好各种物资', scores: { mbti: { J: 2 } } },
      { id: 'mbti-4-p', text: '简单收拾一下，打算随机应变', scores: { mbti: { P: 2 } } }
    ]
  },
  {
    id: 'mbti-5',
    text: '在魔兽山脉中，你遇到了一位受伤的少女，她被一只一阶魔兽追赶。你现在的实力还不够强，但少女看起来很危险。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-5-e', text: '大喊一声，吸引魔兽的注意力', scores: { mbti: { E: 2 } } },
      { id: 'mbti-5-i', text: '悄悄绕到魔兽身后，寻找机会攻击', scores: { mbti: { I: 2 } } }
    ]
  },
  {
    id: 'mbti-6',
    text: '你成功救了少女，她告诉你她知道异火的位置。但她要求你帮她找一样东西作为交换。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-6-s', text: '先问清楚是什么东西，再决定', scores: { mbti: { S: 2 } } },
      { id: 'mbti-6-n', text: '答应她，相信她不会提出过分的要求', scores: { mbti: { N: 2 } } }
    ]
  },
  {
    id: 'mbti-7',
    text: '你找到了异火，但它的力量远超你的想象。你感觉自己可能会被它吞噬，但这是唯一的机会。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-7-t', text: '分析异火的规律，寻找吞噬的最佳时机', scores: { mbti: { T: 2 } } },
      { id: 'mbti-7-f', text: '凭借信念，直接冲上去尝试吞噬', scores: { mbti: { F: 2 } } }
    ]
  },
  {
    id: 'mbti-8',
    text: '你成功吞噬了异火，实力大幅提升。回到家族后，族人们对你刮目相看。这时，那个曾经嘲笑你的少女过来道歉。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-8-j', text: '接受她的道歉，但保持距离', scores: { mbti: { J: 2 } } },
      { id: 'mbti-8-p', text: '一笑置之，过去的事就让它过去', scores: { mbti: { P: 2 } } }
    ]
  },
  {
    id: 'mbti-9',
    text: '家族举办了一场宴会，庆祝你的成就。很多人过来敬酒，你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-9-e', text: '热情地和大家交流，享受这个时刻', scores: { mbti: { E: 2 } } },
      { id: 'mbti-9-i', text: '礼貌地回应，但找机会离开热闹的地方', scores: { mbti: { I: 2 } } }
    ]
  },
  {
    id: 'mbti-10',
    text: '你听说附近的城池有一位炼药师在招收徒弟，你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-10-s', text: '先了解炼药师的实力和名声，再决定', scores: { mbti: { S: 2 } } },
      { id: 'mbti-10-n', text: '直接去尝试，这可能是一个提升的机会', scores: { mbti: { N: 2 } } }
    ]
  },
  {
    id: 'mbti-11',
    text: '炼药师考验你，让你在规定时间内炼出一种丹药。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-11-t', text: '严格按照配方，一步一步来', scores: { mbti: { T: 2 } } },
      { id: 'mbti-11-f', text: '根据经验，适当调整配方', scores: { mbti: { F: 2 } } }
    ]
  },
  {
    id: 'mbti-12',
    text: '你成为了炼药师的徒弟，他给了你很多任务。你会？',
    category: 'mbti',
    options: [
      { id: 'mbti-12-j', text: '制定计划，按顺序完成任务', scores: { mbti: { J: 2 } } },
      { id: 'mbti-12-p', text: '根据心情和难度，灵活安排任务', scores: { mbti: { P: 2 } } }
    ]
  }
];

export default mbtiQuestions;
