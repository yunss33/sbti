// 优化后的角色剧情问题 - 基于经典剧情记忆点
import type { Question } from './index';

const optimizedCharacterScenarios: Question[] = [
  // 1. 退婚名场面（主角视角）- 参考《斗破苍穹》萧炎被纳兰嫣然退婚剧情
  {
    id: 'optimized-1',
    text: '你是宗门第一天才，三年前与圣女定下婚约。如今你修为尽失，沦为废人。圣女带着家族长老当众来退婚，她高傲地扔下休书，围观弟子窃窃私语。你攥紧拳头，指甲几乎嵌入掌心。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-1-a', 
        text: '撕碎休书，指着圣女说："今日之辱，他日必十倍奉还"，然后拂袖而去', 
        scores: { values: { achievement: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-1-b', 
        text: '平静接过休书，对圣女拱手："多谢成全"，然后转身离开', 
        scores: { values: { tradition: 2, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-1-c', 
        text: '跪下哀求："再给我一次机会，我一定会重新振作"', 
        scores: { values: { benevolence: 3, hedonism: 1 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'optimized-1-d', 
        text: '突然攻击家族长老，趁乱夺过休书销毁后逃离', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 2. 退婚名场面（圣女视角）- 参考《斗破苍穹》纳兰嫣然退婚剧情
  {
    id: 'optimized-2',
    text: '你是宗门圣女，三年前与天才弟子定下婚约。如今他修为尽失，沦为废人。家族施压让你退婚，你带着长老来到他面前，周围弟子议论纷纷。他抬头看你的眼神复杂。此刻你会怎么做？',
    category: 'values',
    type: 'supporting', // 配角视角
    options: [
      { 
        id: 'optimized-2-a', 
        text: '直接扔下休书："我们的婚约就此解除"，然后转身离开', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-2-b', 
        text: '轻声说："我相信你会重新振作，但现在我必须听家族的"，然后递上休书', 
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-2-c', 
        text: '当众宣布："我愿意等他恢复修为"，无视家族长老的反对', 
        scores: { values: { universalism: 3, benevolence: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-2-d', 
        text: '说："给你三个月时间，若无法恢复，婚约自动解除"', 
        scores: { values: { tradition: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 3. 机缘诱惑（主角视角）- 参考《凡人修仙传》韩立遇到机缘剧情
  {
    id: 'optimized-3',
    text: '你在秘境中发现古老洞府，骸骨握着发光储物戒，旁边刻着："取我之物，需拜我为师，守护宗门血脉"。你感应到里面有绝世功法，而仇家的脚步声越来越近。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-3-a', 
        text: '跪下拜师，取走储物戒，承诺寻找宗门血脉', 
        scores: { values: { tradition: 3, benevolence: 3 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-3-b', 
        text: '直接取走储物戒，快速离开秘境', 
        scores: { values: { achievement: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-3-c', 
        text: '取走储物戒，留下信物："他日必寻你宗门血脉"', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-3-d', 
        text: '设下陷阱，等仇家进来后坐收渔利', 
        scores: { values: { power: 3, hedonism: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 4. 背叛名场面（主角视角）- 参考《三国演义》关羽与吕布反目剧情
  {
    id: 'optimized-4',
    text: '你和兄弟出生入死多年，这次一起盗取敌方至宝。撤退时他突然从背后偷袭你，将你打成重伤，带着至宝逃走。你躺在血泊中，听他说："兄弟，别怪我，这个宝贝值得我背叛一切"。此刻你会怎么做？',
    category: 'stress',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-4-a', 
        text: '燃烧本源精血，拖着伤躯追杀他，哪怕同归于尽', 
        scores: { stress: { problemFocused: 3 }, values: { power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-4-b', 
        text: '处理伤口，隐藏气息离开，等养好伤再报仇', 
        scores: { stress: { problemFocused: 2 }, values: { tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-4-c', 
        text: '对着他背影大喊："宝物给你，我们恩断义绝"，然后自己疗伤', 
        scores: { stress: { emotionFocused: 3 }, values: { benevolence: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'optimized-4-d', 
        text: '故意暴露位置，引来敌方追兵，让他也无法独吞宝物', 
        scores: { stress: { emotionFocused: 2 }, values: { hedonism: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 5. 天才陨落（主角视角）- 参考《斗破苍穹》萧炎天才陨落剧情
  {
    id: 'optimized-5',
    text: '你曾是宗门第一天才，被人暗算后修为尽失，灵根被挖。曾经追捧你的人都离你而去，仇家上门挑衅，宗门把你发配到后山做杂役。一个月后，你在后山发现神秘山洞。此刻你会怎么做？',
    category: 'behavior',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-5-a', 
        text: '毫不犹豫走进山洞，哪怕有危险也要赌一把', 
        scores: { behavior: { proactive: 3, persistent: 3 }, values: { achievement: 3 } } 
      },
      { 
        id: 'optimized-5-b', 
        text: '先在山洞外观察几天，确认安全后再进去', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'optimized-5-c', 
        text: '不进山洞，继续做杂役，等待其他机会', 
        scores: { behavior: { persistent: 2, reactive: 2 }, values: { tradition: 3 } } 
      },
      { 
        id: 'optimized-5-d', 
        text: '把山洞消息告诉仇家，借他们的手探路', 
        scores: { behavior: { adaptable: 3, proactive: 1 }, values: { power: 2 } } 
      }
    ]
  },
  // 6. 宗门放弃（主角视角）- 参考《斗破苍穹》萧炎被宗门放弃剧情
  {
    id: 'optimized-6',
    text: '你是宗门核心弟子，在一次任务中为保护同门受了重伤，修为倒退。宗门认为你没有利用价值，要将你逐出师门。掌门说："念在你曾经的功劳，给你一笔路费，自谋生路吧"。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-6-a', 
        text: '愤怒地说："今日宗门弃我，他日我必让宗门后悔"，然后离开', 
        scores: { values: { achievement: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-6-b', 
        text: '平静地接过路费，对掌门鞠躬："多谢宗门多年培养"，然后离开', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-6-c', 
        text: '跪下哀求："再给我一次机会，我会重新证明自己"', 
        scores: { values: { benevolence: 3, hedonism: 1 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'optimized-6-d', 
        text: '要求宗门兑现之前的承诺，给予应有的补偿', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 7. 翻身名场面（主角视角）- 参考《斗破苍穹》萧炎重新崛起剧情
  {
    id: 'optimized-7',
    text: '你曾经被退婚、被宗门放弃，如今你修为恢复，甚至更上一层楼。你回到宗门，看到曾经羞辱你的人都震惊地看着你。圣女也在其中，眼神复杂。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-7-a', 
        text: '当众宣布："今日我回来，是要讨回当年的公道"', 
        scores: { values: { power: 3, achievement: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-7-b', 
        text: '对众人微笑："过去的事就让它过去吧"，然后离开', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-7-c', 
        text: '走到圣女面前："现在你还愿意和我在一起吗？"', 
        scores: { values: { hedonism: 2, benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-7-d', 
        text: '无视众人，直接去见掌门，要求恢复自己的地位', 
        scores: { values: { tradition: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 8. 师徒反目（主角视角）- 参考《笑傲江湖》令狐冲与岳不群反目剧情
  {
    id: 'optimized-8',
    text: '你发现师父一直在用弟子精血修炼邪功，师父察觉到你知道真相，对你说："只要你保守秘密，将来我当掌门后，你就是下一任"。你想起那些被害死的同门，拳头攥得咯咯作响。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-8-a', 
        text: '表面答应，暗中收集证据，然后向宗门长老举报', 
        scores: { values: { tradition: 3, universalism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-8-b', 
        text: '当场拒绝，与师父断绝关系，离开宗门', 
        scores: { values: { universalism: 3, tradition: 1 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'optimized-8-c', 
        text: '答应师父，帮助保守秘密，等待继承掌门之位', 
        scores: { values: { power: 3, achievement: 2 }, behavior: { reactive: 1 } } 
      },
      { 
        id: 'optimized-8-d', 
        text: '假装答应，然后趁机偷袭师父，为死去的同门报仇', 
        scores: { values: { benevolence: 3, power: 2 }, behavior: { proactive: 3 } } 
      }
    ]
  },
  // 9. 资源争夺（队长视角）- 参考《盗墓笔记》吴邪团队资源争夺剧情
  {
    id: 'optimized-9',
    text: '你带领小队在秘境发现万年灵草，只能帮助一人突破。队伍中有救命恩人（急需疗伤）、暗恋对象（能修为大进）、实力最强的暴躁队员（威胁不给就动手）。灵草即将成熟，大家都盯着你。此刻你会怎么做？',
    category: 'social',
    type: 'leadership', // 领导者视角
    options: [
      { 
        id: 'optimized-9-a', 
        text: '直接将灵草给救命恩人，说："没有你就没有今天的我"', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 3 } } 
      },
      { 
        id: 'optimized-9-b', 
        text: '提议公平竞争："谁先拿到归谁"，然后退后', 
        scores: { social: { independence: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'optimized-9-c', 
        text: '暗中将灵草塞给暗恋对象，然后帮她掩护逃离', 
        scores: { social: { collaboration: 2 }, values: { hedonism: 3 } } 
      },
      { 
        id: 'optimized-9-d', 
        text: '自己取走灵草，说："队长有优先分配权"，然后离开', 
        scores: { social: { independence: 3 }, values: { power: 2 } } 
      }
    ]
  },
  // 10. 面壁者抉择（主角视角）- 参考《三体》罗辑面壁者剧情
  {
    id: 'optimized-10',
    text: '你被选为面壁者，肩负拯救人类的重任，不能向任何人透露计划。世界都在看着你，有人崇拜，有人质疑，甚至有人想暗杀你。你站在联合国大会上，台下万人瞩目。此刻你会怎么做？',
    category: 'stress',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-10-a', 
        text: '宣布："我会制定最完备的计划，人类必胜"，然后离开', 
        scores: { stress: { problemFocused: 3 }, values: { achievement: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-10-b', 
        text: '什么都不说，直接离开，开始秘密布局', 
        scores: { stress: { problemFocused: 2 }, values: { universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-10-c', 
        text: '开玩笑说："我只是个普通人，大家别指望太多"，然后离开', 
        scores: { stress: { emotionFocused: 2 }, values: { hedonism: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-10-d', 
        text: '宣布放弃面壁者身份，说："这个责任太重了"', 
        scores: { stress: { avoidance: 3 }, values: { hedonism: 3 }, behavior: { reactive: 3 } } 
      }
    ]
  }
];

export default optimizedCharacterScenarios;
