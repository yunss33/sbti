// 行为模式相关问题 - 系列化风格
import type { Question } from './index';

const behaviorQuestions: Question[] = [
  {
    id: 'behavior-1',
    text: '你进入了一个神秘的游戏世界，系统提示："欢迎来到惊悚游戏，完成副本任务即可离开。" 第一个副本是"废弃医院"，你刚进入医院，就听到走廊尽头传来诡异的哭声。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-1-proactive', text: '握紧武器，朝着哭声的方向走去', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-1-reactive', text: '找个安全的地方躲起来，观察一下情况', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'behavior-2',
    text: '你在医院里遇到了其他玩家，他们组成了一个小队。队长说："我们分开搜索，效率更高。" 你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-2-adaptable', text: '同意队长的建议，和队友分开搜索', scores: { behavior: { adaptable: 2 } } },
      { id: 'behavior-2-persistent', text: '坚持要和队友一起行动，觉得更安全', scores: { behavior: { persistent: 2 } } }
    ]
  },
  {
    id: 'behavior-3',
    text: '你在搜索过程中遇到了一只怪物，它发现了你。你现在的装备不是很厉害，这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-3-proactive', text: '主动攻击，尝试击败怪物', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-3-reactive', text: '快速逃跑，寻找安全的地方', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'behavior-4',
    text: '你和队友找到了副本的关键线索，但需要一个人去引开守卫的怪物。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-4-proactive', text: '主动请缨，去引开怪物', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-4-reactive', text: '等待别人去引开怪物', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'behavior-5',
    text: '副本的BOSS是一个强大的怨灵，它会影响你的心智。你感到恐惧和绝望，这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-5-persistent', text: '坚持战斗，不被恐惧影响', scores: { behavior: { persistent: 2 } } },
      { id: 'behavior-5-adaptable', text: '调整战术，寻找BOSS的弱点', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  {
    id: 'behavior-6',
    text: '你成功击败了BOSS，获得了一个特殊道具，但它需要牺牲一个队友才能使用。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-6-adaptable', text: '和队友商量，寻找其他解决方案', scores: { behavior: { adaptable: 2 } } },
      { id: 'behavior-6-persistent', text: '坚持使用道具，认为这是完成任务的必要手段', scores: { behavior: { persistent: 2 } } }
    ]
  },
  {
    id: 'behavior-7',
    text: '你进入了第二个副本"迷失森林"，这里的地形会不断变化。你和队友走散了，这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-7-proactive', text: '主动寻找队友，使用信号弹', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-7-reactive', text: '原地等待，让队友来找你', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'behavior-8',
    text: '你在森林中遇到了一个神秘的商人，他愿意用稀有道具交换你的一部分记忆。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-8-adaptable', text: '考虑一下，询问道具的具体效果', scores: { behavior: { adaptable: 2 } } },
      { id: 'behavior-8-persistent', text: '拒绝交换，认为记忆比道具重要', scores: { behavior: { persistent: 2 } } }
    ]
  },
  {
    id: 'behavior-9',
    text: '你发现了森林的核心区域，但需要通过一个迷宫。迷宫里有很多陷阱，这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-9-proactive', text: '小心探索，标记陷阱位置', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-9-reactive', text: '跟着地上的脚印走，避免陷阱', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'behavior-10',
    text: '你在迷宫中遇到了一个受伤的NPC，他知道离开森林的方法，但需要你帮他治疗。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-10-adaptable', text: '帮助NPC治疗，然后一起离开', scores: { behavior: { adaptable: 2 } } },
      { id: 'behavior-10-persistent', text: '先问清楚离开的方法，再决定是否帮助', scores: { behavior: { persistent: 2 } } }
    ]
  },
  {
    id: 'behavior-11',
    text: '你终于找到了森林的出口，但出口被一道魔法屏障挡住了。你尝试了各种方法都无法突破，这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-11-persistent', text: '继续尝试，不放弃', scores: { behavior: { persistent: 2 } } },
      { id: 'behavior-11-adaptable', text: '寻找其他出口，或者等待队友', scores: { behavior: { adaptable: 2 } } }
    ]
  },
  {
    id: 'behavior-12',
    text: '你成功离开森林，完成了第二个副本。系统提示你可以选择留在游戏世界或者返回现实。这时你会？',
    category: 'behavior',
    options: [
      { id: 'behavior-12-proactive', text: '继续留在游戏世界，挑战更多副本', scores: { behavior: { proactive: 2 } } },
      { id: 'behavior-12-reactive', text: '返回现实，休息一下再继续', scores: { behavior: { reactive: 2 } } }
    ]
  }
];

export default behaviorQuestions;
