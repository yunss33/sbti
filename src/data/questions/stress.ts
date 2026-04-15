// 应对压力方式相关问题 - 系列化风格
import type { Question } from './index';

const stressQuestions: Question[] = [
  {
    id: 'stress-1',
    text: '你在游戏世界中遇到了第一个BOSS，它的实力远超你的想象。你已经尝试了几次，都失败了，装备也损坏了不少。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-1-problem', text: '分析BOSS的攻击模式，寻找弱点', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-1-emotion', text: '休息一下，调整心态，然后再尝试', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-1-avoidance', text: '先去其他地方升级，等实力强了再来', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-2',
    text: '你终于击败了BOSS，得到了重要的线索。但你的队友却因为分赃不均和你发生了争执，气氛很紧张。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-2-problem', text: '提出一个公平的分配方案', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-2-emotion', text: '耐心解释，安抚队友的情绪', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-2-avoidance', text: '随便他们怎么分，自己拿点就行', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-3',
    text: '你按照线索找到了副本的出口，但出口被一道强大的魔法屏障挡住了。你尝试了各种方法都无法突破，时间不多了，这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-3-problem', text: '仔细研究屏障的魔法结构，寻找突破口', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-3-emotion', text: '深呼吸，让自己冷静下来，重新思考', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-3-avoidance', text: '放弃这个副本，寻找其他出口', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-4',
    text: '你进入了一个新的副本，发现里面的怪物等级比你高很多，你感到压力很大。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-4-problem', text: '制定详细的战斗计划，逐个击败怪物', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-4-emotion', text: '给自己加油打气，相信自己能行', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-4-avoidance', text: '先离开副本，提升实力后再来', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-5',
    text: '你在副本中遇到了一个谜题，怎么都解不开，已经浪费了很多时间。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-5-problem', text: '仔细分析谜题的线索，寻找规律', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-5-emotion', text: '暂时放下谜题，去做其他事情，然后再回来', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-5-avoidance', text: '跳过这个谜题，继续前进', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-6',
    text: '你的装备突然损坏了，这是你最强大的装备，没有它你很难继续冒险。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-6-problem', text: '寻找材料，尝试修复装备', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-6-emotion', text: '接受现实，调整自己的战斗策略', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-6-avoidance', text: '返回城镇，重新购买装备', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-7',
    text: '你被一个强大的敌人追杀，已经跑了很久，体力快耗尽了。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-7-problem', text: '寻找有利地形，准备反击', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-7-emotion', text: '保持冷静，寻找逃脱的机会', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-7-avoidance', text: '继续逃跑，直到摆脱敌人', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-8',
    text: '你发现自己的技能点分配错了，这会影响你的战斗力。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-8-problem', text: '寻找重置技能点的方法', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-8-emotion', text: '接受错误，尝试适应新的技能组合', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-8-avoidance', text: '重新创建角色，从头开始', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-9',
    text: '你在游戏中遇到了一个bug，导致你无法完成任务。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-9-problem', text: '尝试各种方法，寻找解决bug的途径', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-9-emotion', text: '向游戏客服报告bug，等待修复', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-9-avoidance', text: '放弃这个任务，去做其他任务', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-10',
    text: '你在PVP对战中连续输了很多次，自信心受到打击。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-10-problem', text: '分析失败的原因，改进自己的战术', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-10-emotion', text: '休息一下，调整心态，然后再继续', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-10-avoidance', text: '暂时不玩PVP，去玩PVE模式', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-11',
    text: '你需要在有限的时间内完成一个复杂的任务，时间越来越紧。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-11-problem', text: '制定时间计划，优先完成重要的部分', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-11-emotion', text: '保持冷静，专注于当前的任务', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-11-avoidance', text: '请求队友的帮助，分担任务', scores: { stress: { avoidance: 2 } } }
    ]
  },
  {
    id: 'stress-12',
    text: '你在游戏中遇到了一个非常难的挑战，已经尝试了很多次都失败了。这时你会？',
    category: 'stress',
    options: [
      { id: 'stress-12-problem', text: '研究攻略，学习其他人的经验', scores: { stress: { problemFocused: 2 } } },
      { id: 'stress-12-emotion', text: '相信自己，继续尝试，直到成功', scores: { stress: { emotionFocused: 2 } } },
      { id: 'stress-12-avoidance', text: '暂时放下这个挑战，去做其他事情', scores: { stress: { avoidance: 2 } } }
    ]
  }
];

export default stressQuestions;
