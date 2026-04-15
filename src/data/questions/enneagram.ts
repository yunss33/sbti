// 九型人格相关问题 - 系列化风格
import type { Question } from './index';

const enneagramQuestions: Question[] = [
  {
    id: 'enneagram-1',
    text: '你穿越到了一个武侠世界，成为了一个小门派的弟子。门派面临被大派吞并的危机，掌门召集大家商量对策。这时你最关心的是？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-1-3', text: '如何提升门派实力，避免被吞并', scores: { enneagram: 3 } },
      { id: 'enneagram-1-4', text: '门派的传承和精神是否能延续', scores: { enneagram: 4 } },
      { id: 'enneagram-1-6', text: '自己和师兄弟们的安全', scores: { enneagram: 6 } },
      { id: 'enneagram-1-8', text: '如何反击，保护门派的尊严', scores: { enneagram: 8 } }
    ]
  },
  {
    id: 'enneagram-2',
    text: '掌门决定派你去寻找传说中的神兵来拯救门派。你踏上了冒险之旅，途中遇到了一位受伤的老人，他说他知道神兵的位置，但需要你帮他完成一个心愿。这时你最在意的是？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-2-2', text: '老人的心愿是什么，我能否帮助他', scores: { enneagram: 2 } },
      { id: 'enneagram-2-5', text: '老人知道的信息是否准确', scores: { enneagram: 5 } },
      { id: 'enneagram-2-7', text: '这次冒险会有什么有趣的经历', scores: { enneagram: 7 } },
      { id: 'enneagram-2-9', text: '如何平衡帮助老人和完成任务', scores: { enneagram: 9 } }
    ]
  },
  {
    id: 'enneagram-3',
    text: '你找到了神兵，但它被一个强大的守护者看守。守护者说，只有通过考验的人才能拿走神兵。考验可能会有生命危险，这时你最看重的是？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-3-1', text: '考验是否公正，是否符合道义', scores: { enneagram: 1 } },
      { id: 'enneagram-3-3', text: '能否成功通过考验，拿到神兵', scores: { enneagram: 3 } },
      { id: 'enneagram-3-6', text: '考验的风险有多大，是否值得', scores: { enneagram: 6 } },
      { id: 'enneagram-3-8', text: '如何战胜守护者，证明自己的实力', scores: { enneagram: 8 } }
    ]
  },
  {
    id: 'enneagram-4',
    text: '你通过了考验，拿到了神兵。但守护者告诉你，使用神兵会付出代价。这时你最在意的是？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-4-1', text: '代价是否符合道义', scores: { enneagram: 1 } },
      { id: 'enneagram-4-2', text: '是否值得为了门派付出这个代价', scores: { enneagram: 2 } },
      { id: 'enneagram-4-4', text: '使用神兵后自己会变成什么样', scores: { enneagram: 4 } },
      { id: 'enneagram-4-7', text: '使用神兵会带来什么新的体验', scores: { enneagram: 7 } }
    ]
  },
  {
    id: 'enneagram-5',
    text: '你带着神兵回到门派，发现大派已经开始进攻。掌门让你带领弟子们抵抗，这时你最看重的是？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-5-3', text: '如何有效地组织抵抗', scores: { enneagram: 3 } },
      { id: 'enneagram-5-5', text: '分析敌人的弱点', scores: { enneagram: 5 } },
      { id: 'enneagram-5-6', text: '如何确保弟子们的安全', scores: { enneagram: 6 } },
      { id: 'enneagram-5-8', text: '如何击退敌人，保护门派', scores: { enneagram: 8 } }
    ]
  },
  {
    id: 'enneagram-6',
    text: '你成功击退了大派的进攻，门派得以保全。掌门要对你进行奖励，这时你最希望得到什么？',
    category: 'enneagram',
    options: [
      { id: 'enneagram-6-1', text: '得到公正的评价和认可', scores: { enneagram: 1 } },
      { id: 'enneagram-6-2', text: '看到门派的繁荣和稳定', scores: { enneagram: 2 } },
      { id: 'enneagram-6-3', text: '获得更高的地位和权力', scores: { enneagram: 3 } },
      { id: 'enneagram-6-7', text: '有更多的时间和机会去冒险', scores: { enneagram: 7 } }
    ]
  }
];

export default enneagramQuestions;
