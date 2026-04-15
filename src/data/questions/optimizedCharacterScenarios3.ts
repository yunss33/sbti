// 优化后的角色剧情问题3 - 基于经典剧情记忆点
import type { Question } from './index';

const optimizedCharacterScenarios3: Question[] = [
  // 21. 复仇抉择（主角视角）- 参考《基督山伯爵》基督山伯爵复仇剧情
  {
    id: 'optimized-21',
    text: '你全家被仇人杀害，你侥幸逃脱。多年后你终于找到仇人，他已经成为一方霸主，身边有众多护卫。你有机会在他独处时暗杀他，但这样会暴露自己，可能无法全身而退。此刻你会怎么做？',
    category: 'stress',
    options: [
      { 
        id: 'optimized-21-a', 
        text: '果断暗杀，说："为了家人，我不惜一切"', 
        scores: { stress: { problemFocused: 3 }, values: { power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-21-b', 
        text: '放弃暗杀，继续隐藏，等待更好的机会', 
        scores: { stress: { problemFocused: 2 }, values: { tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-21-c', 
        text: '设计让他的敌人对付他，坐收渔利', 
        scores: { stress: { emotionFocused: 2 }, values: { power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-21-d', 
        text: '当众挑战他，说："我要光明正大报仇"', 
        scores: { stress: { emotionFocused: 3 }, values: { achievement: 2 }, behavior: { proactive: 2 } } 
      }
    ]
  },
  // 22. 友谊考验（主角视角）- 参考《三国演义》刘备、关羽、张飞桃园三结义剧情
  {
    id: 'optimized-22',
    text: '你和朋友一起探险，发现了一件宝物。宝物有两个部分，分开使用效果大打折扣，合并使用才能发挥最大威力。朋友说："我们各拿一半"，但你知道他可能会独吞。此刻你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'optimized-22-a', 
        text: '同意各拿一半，说："我相信朋友"', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 3 } } 
      },
      { 
        id: 'optimized-22-b', 
        text: '拒绝分开，说："要么一起使用，要么都不要"', 
        scores: { social: { leadership: 2 }, values: { universalism: 2 } } 
      },
      { 
        id: 'optimized-22-c', 
        text: '先拿到自己的一半，然后想办法得到另一半', 
        scores: { social: { independence: 2 }, values: { achievement: 2 } } 
      },
      { 
        id: 'optimized-22-d', 
        text: '放弃宝物，说："朋友比宝物重要"', 
        scores: { social: { collaboration: 2 }, values: { benevolence: 2 } } 
      }
    ]
  },
  // 23. 身份危机（主角视角）- 参考《神雕侠侣》杨过身份危机剧情
  {
    id: 'optimized-23',
    text: '你是一个普通村民，意外发现自己是某个强大势力的遗孤。势力的人找到你，要带你回去继承家业，但你已经有了自己的生活和朋友。他们说："这是你的责任"，而你的朋友说："不要离开我们"。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-23-a', 
        text: '跟随他们回去，说："这是我的责任"', 
        scores: { values: { tradition: 3, achievement: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-23-b', 
        text: '拒绝回去，说："我喜欢现在的生活"', 
        scores: { values: { hedonism: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-23-c', 
        text: '提出条件："我可以回去，但要带上我的朋友"', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-23-d', 
        text: '暂时回去看看，再做决定', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 24. 信仰冲突（主角视角）- 参考《西游记》唐僧与妖怪信仰冲突剧情
  {
    id: 'optimized-24',
    text: '你是某个宗教的信徒，从小被教导要行善积德。但你发现宗教高层在做坏事，他们利用信仰控制信徒，聚敛财富。你想要揭露真相，但会被视为异端，可能会被追杀。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-24-a', 
        text: '揭露真相，说："信仰应该是纯洁的"', 
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-24-b', 
        text: '保持沉默，继续做一个普通信徒', 
        scores: { values: { tradition: 3, hedonism: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-24-c', 
        text: '暗中收集证据，然后交给可靠的人', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-24-d', 
        text: '离开宗教，不再参与任何宗教活动', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 25. 时间穿越（主角视角）- 参考《回到未来》时间穿越剧情
  {
    id: 'optimized-25',
    text: '你意外获得了穿越时间的能力，可以回到过去改变一件事。你最想改变的是父母的死亡，但改变过去可能会引发蝴蝶效应，影响现在的生活。你深爱的人可能会消失。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-25-a', 
        text: '穿越回去救父母，说："我不能眼睁睁看着他们死"', 
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-25-b', 
        text: '不穿越，说："我不能冒险失去现在的生活"', 
        scores: { values: { hedonism: 3, universalism: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-25-c', 
        text: '穿越回去，但只做最小的改变', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-25-d', 
        text: '先研究蝴蝶效应，再做决定', 
        scores: { values: { tradition: 2, achievement: 2 }, behavior: { persistent: 2 } } 
      }
    ]
  },
  // 26. 权力游戏（主角视角）- 参考《权力的游戏》权力斗争剧情
  {
    id: 'optimized-26',
    text: '你是皇宫中的一个小官，无意中发现了太子的谋反计划。太子是你的好友，对你有恩，但谋反会导致天下大乱。皇帝是一个昏君，民不聊生。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-26-a', 
        text: '向皇帝举报太子，说："谋反是死罪"', 
        scores: { values: { tradition: 3, power: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-26-b', 
        text: '帮助太子谋反，说："昏君当政，民不聊生"', 
        scores: { values: { universalism: 3, benevolence: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-26-c', 
        text: '劝说太子放弃谋反，寻找其他方法', 
        scores: { values: { universalism: 2, benevolence: 3 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-26-d', 
        text: '保持中立，说："这不是我能管的事"', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 27. 魔法学院（主角视角）- 参考《哈利波特》霍格沃茨魔法学院剧情
  {
    id: 'optimized-27',
    text: '你是魔法学院的新生，发现自己的魔法天赋与众不同，可能是传说中的魔法天才。但这种天赋会吸引黑暗势力的注意，给你和身边的人带来危险。学院院长说："你需要隐藏天赋"，而你的朋友说："你应该展示你的能力"。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'optimized-27-a', 
        text: '隐藏天赋，说："安全最重要"', 
        scores: { behavior: { reactive: 2, persistent: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'optimized-27-b', 
        text: '展示能力，说："我不怕危险"', 
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'optimized-27-c', 
        text: '选择性展示，说："适度就好"', 
        scores: { behavior: { adaptable: 3, proactive: 1 }, values: { universalism: 2 } } 
      },
      { 
        id: 'optimized-27-d', 
        text: '离开学院，说："我不想连累别人"', 
        scores: { behavior: { reactive: 3, adaptable: 2 }, values: { benevolence: 2 } } 
      }
    ]
  },
  // 28. 海盗冒险（主角视角）- 参考《加勒比海盗》海盗冒险剧情
  {
    id: 'optimized-28',
    text: '你是一名海盗，船长对你很好，视你如子。但你发现船长在贩卖奴隶，这是你最痛恨的事情。你有机会举报他，但这样会导致船长被处死，海盗团解散。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-28-a', 
        text: '举报船长，说："贩卖奴隶是不可饶恕的"', 
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-28-b', 
        text: '保持沉默，说："船长对我有恩"', 
        scores: { values: { tradition: 3, benevolence: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-28-c', 
        text: '劝说船长停止贩卖奴隶', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-28-d', 
        text: '离开海盗团，说："我无法接受这种行为"', 
        scores: { values: { universalism: 2, hedonism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 29. 太空探索（主角视角）- 参考《星际迷航》太空探索剧情
  {
    id: 'optimized-29',
    text: '你是一名宇航员，在太空探索中发现了一个未知星球，上面有丰富的资源和可能的生命迹象。但你的飞船燃料不足，必须尽快返回地球。你可以选择采集样本后返回，或者冒险探索更多区域。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'optimized-29-a', 
        text: '采集样本后返回，说："安全第一"', 
        scores: { behavior: { reactive: 2, persistent: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'optimized-29-b', 
        text: '冒险探索更多区域，说："机会难得"', 
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'optimized-29-c', 
        text: '根据燃料剩余量决定探索范围', 
        scores: { behavior: { adaptable: 3, proactive: 1 }, values: { universalism: 2 } } 
      },
      { 
        id: 'optimized-29-d', 
        text: '呼叫地球总部，等待指示', 
        scores: { behavior: { reactive: 3, persistent: 1 }, values: { tradition: 3 } } 
      }
    ]
  },
  // 30. 武侠江湖（主角视角）- 参考《笑傲江湖》令狐冲武侠江湖剧情
  {
    id: 'optimized-30',
    text: '你是一名武侠，发现了一本绝世武功秘籍。但秘籍中记载的武功需要修炼者放弃所有情感，否则会走火入魔。你深爱着一个人，不想失去感情。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-30-a', 
        text: '修炼秘籍，说："成为最强者是我的梦想"', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-30-b', 
        text: '放弃秘籍，说："感情比武功重要"', 
        scores: { values: { benevolence: 3, hedonism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-30-c', 
        text: '尝试修改秘籍，寻找不放弃感情的修炼方法', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-30-d', 
        text: '将秘籍传给其他人，说："这不是我的路"', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  }
];

export default optimizedCharacterScenarios3;
