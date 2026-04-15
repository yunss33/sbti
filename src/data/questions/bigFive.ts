// 大五人格相关问题 - 系列化风格
import type { Question } from './index';

const bigFiveQuestions: Question[] = [
  {
    id: 'bigfive-1',
    text: '你来到了一个充满魔法的学院，成为了一名新生。第一天上课，教授介绍了一种全新的魔法体系，需要很高的天赋才能掌握。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-1-high', text: '跃跃欲试，想要尝试这种新魔法', scores: { bigFive: { openness: 2 } } },
      { id: 'bigfive-1-low', text: '先打好基础，等实力强了再尝试', scores: { bigFive: { openness: 0 } } }
    ]
  },
  {
    id: 'bigfive-2',
    text: '教授布置了一个复杂的魔法实验，要求下周交报告。这个实验步骤很多，需要仔细记录每一个细节。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-2-high', text: '每天花时间做实验，详细记录数据', scores: { bigFive: { conscientiousness: 2 } } },
      { id: 'bigfive-2-low', text: '最后几天集中做，大概记录一下', scores: { bigFive: { conscientiousness: 0 } } }
    ]
  },
  {
    id: 'bigfive-3',
    text: '学院举办了一场魔法比赛，获胜者可以获得稀有魔法材料。你报名参加了，比赛前需要组队。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-3-high', text: '主动和其他同学交流，组建最强队伍', scores: { bigFive: { extraversion: 2 } } },
      { id: 'bigfive-3-low', text: '等待别人邀请，或者自己单独参赛', scores: { bigFive: { extraversion: 0 } } }
    ]
  },
  {
    id: 'bigfive-4',
    text: '比赛中，你的队友因为紧张失误了，导致你们落后。这时你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-4-high', text: '安慰队友，鼓励大家继续努力', scores: { bigFive: { agreeableness: 2 } } },
      { id: 'bigfive-4-low', text: '指出队友的错误，要求他更认真', scores: { bigFive: { agreeableness: 0 } } }
    ]
  },
  {
    id: 'bigfive-5',
    text: '决赛中，你的对手是上届冠军，实力很强。你感到压力很大，这时你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-5-low', text: '深呼吸，专注于比赛，相信自己', scores: { bigFive: { neuroticism: 0 } } },
      { id: 'bigfive-5-high', text: '感到紧张，需要调整一下心态', scores: { bigFive: { neuroticism: 2 } } }
    ]
  },
  {
    id: 'bigfive-6',
    text: '你在图书馆发现了一本禁书，里面记载着禁忌魔法。使用这种魔法可能会有危险，但威力巨大。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-6-high', text: '偷偷研究，想要了解这种魔法', scores: { bigFive: { openness: 2 } } },
      { id: 'bigfive-6-low', text: '放回书架，不想冒险', scores: { bigFive: { openness: 0 } } }
    ]
  },
  {
    id: 'bigfive-7',
    text: '学院组织了一次野外实习，需要在森林中生存一周。出发前，你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-7-high', text: '准备详细的物资清单，做好充分准备', scores: { bigFive: { conscientiousness: 2 } } },
      { id: 'bigfive-7-low', text: '随便带点东西，到时候再说', scores: { bigFive: { conscientiousness: 0 } } }
    ]
  },
  {
    id: 'bigfive-8',
    text: '实习中，你们遇到了一群魔兽，大家都很害怕。这时你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-8-high', text: '冷静分析，带领大家一起应对', scores: { bigFive: { neuroticism: 0 } } },
      { id: 'bigfive-8-low', text: '感到害怕，但还是会尝试应对', scores: { bigFive: { neuroticism: 2 } } }
    ]
  },
  {
    id: 'bigfive-9',
    text: '实习结束后，教授要求写一份详细的报告。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-9-high', text: '认真撰写，详细记录所有经历', scores: { bigFive: { conscientiousness: 2 } } },
      { id: 'bigfive-9-low', text: '随便写一下，应付了事', scores: { bigFive: { conscientiousness: 0 } } }
    ]
  },
  {
    id: 'bigfive-10',
    text: '你在学院里认识了一个新朋友，他邀请你参加一个社团活动。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-10-high', text: '欣然接受，想要认识更多朋友', scores: { bigFive: { extraversion: 2 } } },
      { id: 'bigfive-10-low', text: '找借口推脱，喜欢一个人待着', scores: { bigFive: { extraversion: 0 } } }
    ]
  },
  {
    id: 'bigfive-11',
    text: '社团活动中，大家对活动内容有不同意见，你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-11-high', text: '耐心倾听，寻求大家都满意的方案', scores: { bigFive: { agreeableness: 2 } } },
      { id: 'bigfive-11-low', text: '坚持自己的想法，认为自己是对的', scores: { bigFive: { agreeableness: 0 } } }
    ]
  },
  {
    id: 'bigfive-12',
    text: '你发现一种新的魔法理论，可能会改变整个魔法体系。你会？',
    category: 'bigFive',
    options: [
      { id: 'bigfive-12-high', text: '深入研究，想要验证这个理论', scores: { bigFive: { openness: 2 } } },
      { id: 'bigfive-12-low', text: '认为这是异端邪说，不予理会', scores: { bigFive: { openness: 0 } } }
    ]
  }
];

export default bigFiveQuestions;
