// 角色剧情问题 - 针对具体主角的剧情场景
import type { Question } from './index';

const characterScenariosQuestions: Question[] = [
  // 问题1：退婚（关系破裂 + 尊严选择）- 参考《斗破苍穹》萧炎被纳兰嫣然退婚剧情
  {
    id: 'char-1',
    text: '你是宗门天才，三年前与另一宗门圣女定下婚约。如今你修为尽失，沦为废人。圣女亲自前来，当众拿出休书，要解除婚约。她身后的家族长老冷眼旁观，围观弟子窃窃私语。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-1-a', 
        text: '接过休书，当场撕碎，盯着她的眼睛说："今日你辱我，他日我必让你后悔"，然后转身离开', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-1-b', 
        text: '平静地接过休书，对她拱手作揖："多谢成全"，然后默默离开', 
        scores: { values: { tradition: 2, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-1-c', 
        text: '当众跪下，抓住她的衣角哀求："求求你不要抛弃我，我会重新振作的"', 
        scores: { values: { benevolence: 3, hedonism: 1 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'char-1-d', 
        text: '突然出手偷袭长老，趁乱逃离现场', 
        scores: { behavior: { proactive: 2, adaptable: 2 }, values: { power: 2 } } 
      }
    ]
  },
  // 问题2：机缘诱惑（利益选择 + 道德困境）- 参考《凡人修仙传》韩立遇到机缘剧情
  {
    id: 'char-2',
    text: '你在秘境中探索，发现了一座古老的洞府。洞府中央有一具骸骨，手中握着一枚散发着神辉的储物戒。骸骨旁边刻着一行字："取我之物，需拜我为师，守护我宗门血脉"。你感应到储物戒中藏着绝世功法和无数天材地宝。而不远处，你听到了仇家搜索的声音。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-2-a', 
        text: '当场跪下拜师，然后取走储物戒，按照骸骨指引寻找其宗门血脉', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-2-b', 
        text: '直接取走储物戒，快速离开秘境', 
        scores: { values: { achievement: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-2-c', 
        text: '取走储物戒，但留下自己的信物，承诺日后若遇到其宗门血脉必出手相助', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-2-d', 
        text: '不碰储物戒，而是在洞府中设下陷阱，等仇家进来后坐收渔利', 
        scores: { values: { power: 3, hedonism: 1 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 问题3：信任危机（背叛 + 关系选择）- 参考《三国演义》关羽与吕布反目剧情
  {
    id: 'char-3',
    text: '你和最好的兄弟一起出生入死多年，情同手足。这次你们一起执行宗门任务，盗取敌方至宝。得手后撤退时，兄弟突然从背后偷袭你，将你打成重伤，然后带着至宝独自逃走。你躺在血泊中，听到他的声音从远处传来："兄弟，别怪我，这个宝贝值得我背叛一切"。你会怎么做？',
    category: 'stress',
    options: [
      { 
        id: 'char-3-a', 
        text: '燃烧本源精血，拖着伤躯追杀他，哪怕同归于尽也要夺回宝物并复仇', 
        scores: { stress: { problemFocused: 3 }, values: { power: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-3-b', 
        text: '冷静地处理伤口，隐藏气息悄悄离开，先活下去，日后再找他算账', 
        scores: { stress: { problemFocused: 2, avoidance: 1 }, values: { tradition: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-3-c', 
        text: '对着他的背影大喊："宝物给你，我们的兄弟情分从此断绝"，然后自己找地方疗伤', 
        scores: { stress: { emotionFocused: 3 }, values: { benevolence: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'char-3-d', 
        text: '故意暴露自己的位置，引来敌人的追兵，让他也没法独吞宝物', 
        scores: { stress: { emotionFocused: 2, avoidance: 1 }, values: { hedonism: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题4：资源争夺（利益选择 + 团队关系）- 参考《盗墓笔记》吴邪团队资源争夺剧情
  {
    id: 'char-4',
    text: '你带领一个小队在秘境中探险，发现了一株即将成熟的万年灵草。这株灵草能让队内一名成员突破瓶颈，但只能帮助一个人。队伍中有你的救命恩人（急需此药疗伤）、你的暗恋对象（能借此修为大进）、还有一个性格暴躁但实力最强的队员（威胁说不给他就动手）。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-4-a', 
        text: '直接将灵草给救命恩人，不管其他人怎么说', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-4-b', 
        text: '提议大家公平竞争，谁先抢到归谁', 
        scores: { social: { independence: 2 }, values: { tradition: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-4-c', 
        text: '暗中将灵草塞给暗恋对象，然后帮她掩护逃离', 
        scores: { social: { collaboration: 2 }, values: { hedonism: 3 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-4-d', 
        text: '自己悄悄取走灵草，然后找借口独自离开', 
        scores: { social: { independence: 3 }, values: { achievement: 2 }, behavior: { proactive: 2 } } 
      }
    ]
  },
  // 问题5：师徒抉择（忠诚选择 + 道义困境）- 参考《笑傲江湖》令狐冲与岳不群反目剧情
  {
    id: 'char-5',
    text: '你从小被师父养大，传你一身本领。但最近你发现师父这些年一直在秘密杀害宗门弟子，用他们的精血修炼邪功。师父也察觉到你知道了真相，把你叫到密室，对你说："乖徒儿，你是我最得意的弟子，只要你帮我保守秘密，将来我继承掌门之位后，你就是下一任掌门。"你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-5-a', 
        text: '表面答应，暗中收集证据，然后向宗门长老举报', 
        scores: { values: { tradition: 3, universalism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-5-b', 
        text: '当场拒绝，与师父断绝关系，离开宗门', 
        scores: { values: { universalism: 3, tradition: 1 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-5-c', 
        text: '答应师父，帮助他保守秘密，等待继承掌门之位', 
        scores: { values: { power: 3, achievement: 2 }, behavior: { reactive: 1 } } 
      },
      { 
        id: 'char-5-d', 
        text: '假装答应，然后趁机偷袭师父，为死去的弟子报仇', 
        scores: { values: { benevolence: 2, power: 2 }, behavior: { proactive: 3 } } 
      }
    ]
  },
  // 问题6：天才陨落（心态选择 + 东山再起）- 参考《斗破苍穹》萧炎天才陨落剧情
  {
    id: 'char-6',
    text: '你曾是宗门第一天才，年纪轻轻就达到了别人一生都无法企及的高度。但在一次秘境探险中，你被人暗算，修为被废，灵根被挖，从云端跌入泥沼。曾经追捧你的人都离你而去，仇家上门挑衅，宗门也把你发配到最偏远的后山做杂役。一个月后，你在后山发现了一个神秘的山洞。你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'char-6-a', 
        text: '毫不犹豫地走进山洞，哪怕里面有危险也要赌一把', 
        scores: { behavior: { proactive: 3, persistent: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'char-6-b', 
        text: '先在山洞外观察几天，确认安全后再进去', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'char-6-c', 
        text: '不进山洞，而是继续安心做杂役，等待其他机会', 
        scores: { behavior: { persistent: 2, reactive: 1 }, values: { tradition: 3 } } 
      },
      { 
        id: 'char-6-d', 
        text: '把山洞的消息告诉以前的仇家，借他们的手探探路', 
        scores: { behavior: { adaptable: 3, proactive: 1 }, values: { power: 2 } } 
      }
    ]
  },
  // 问题7：舞会交锋（经典文学 - 傲慢与偏见）- 参考《傲慢与偏见》伊丽莎白与达西初次见面剧情
  {
    id: 'char-7',
    text: '你在一个热闹的乡间舞会上，注意到一位英俊但态度傲慢的绅士。他在一旁冷眼旁观，对你所在的圈子出言不逊，说这里的人都配不上他。你的朋友都很生气，怂恿你去教训他。而他似乎也注意到了你。你会怎么做？',
    category: 'mbti',
    options: [
      { 
        id: 'char-7-a', 
        text: '直接走上前，用机智的语言回敬他，让他难堪', 
        scores: { mbti: { E: 2, T: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-7-b', 
        text: '观察他一会儿，找机会了解他为什么会这样', 
        scores: { mbti: { I: 2, F: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-7-c', 
        text: '无视他，继续和朋友们开心跳舞', 
        scores: { mbti: { E: 2, F: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-7-d', 
        text: '让朋友去和他交涉，自己在一旁观察', 
        scores: { mbti: { I: 2, T: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题8：面壁抉择（经典文学 - 三体）- 参考《三体》罗辑面壁者剧情
  {
    id: 'char-8',
    text: '你被选为人类文明最后的希望——面壁者。你拥有无限的资源，但必须独自承担拯救人类的重任，不能向任何人透露你的真实计划。整个世界都在看着你，有人崇拜你，有人质疑你，甚至有人想暗杀你。你会怎么做？',
    category: 'stress',
    options: [
      { 
        id: 'char-8-a', 
        text: '制定周密的计划，一步步执行，不管别人怎么说', 
        scores: { stress: { problemFocused: 3 }, behavior: { persistent: 2, proactive: 3 } } 
      },
      { 
        id: 'char-8-b', 
        text: '表面放纵自己，隐藏真实意图，暗中布局', 
        scores: { stress: { problemFocused: 2, avoidance: 1 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-8-c', 
        text: '寻找可以信任的人，分享一部分计划', 
        scores: { stress: { emotionFocused: 2 }, social: { collaboration: 3 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-8-d', 
        text: '拒绝这个责任，让别人去承担', 
        scores: { stress: { avoidance: 3 }, values: { hedonism: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 问题9：大观园诗会（经典文学 - 红楼梦）- 参考《红楼梦》林黛玉大观园诗会剧情
  {
    id: 'char-9',
    text: '你在大观园中参加诗会，大家都在吟诗作对。你的才华出众，但有人嫉妒你，故意在诗中讽刺你。而你喜欢的人也在现场，他似乎在观察你的反应。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-9-a', 
        text: '用更精妙的诗句回敬，既不失风度又能反击', 
        scores: { social: { independence: 3 }, values: { power: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-9-b', 
        text: '装作没听见，继续写自己的诗', 
        scores: { social: { collaboration: 2 }, values: { tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-9-c', 
        text: '找机会离开，避免冲突', 
        scores: { social: { independence: 2 }, stress: { avoidance: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'char-9-d', 
        text: '向其他人抱怨，寻求支持', 
        scores: { social: { collaboration: 3 }, stress: { emotionFocused: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题10：取经抉择（经典文学 - 西游记）- 参考《西游记》孙悟空取经剧情
  {
    id: 'char-10',
    text: '你受菩萨点化，要护送一位僧人去西天取经。路上妖魔横行，危机四伏，而你的师兄弟们各有各的问题：有的好吃懒做，有的老实巴交。师父又经常误会你，念紧箍咒惩罚你。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-10-a', 
        text: '一路降妖伏魔，不管多少委屈都要完成任务', 
        scores: { values: { tradition: 3, achievement: 2 }, behavior: { persistent: 3, proactive: 3 } } 
      },
      { 
        id: 'char-10-b', 
        text: '受不了就回花果山，等师父需要时再回来', 
        scores: { values: { hedonism: 2, universalism: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'char-10-c', 
        text: '想办法让师兄弟们多承担一些，自己轻松点', 
        scores: { social: { leadership: 2 }, behavior: { adaptable: 2, proactive: 2 } } 
      },
      { 
        id: 'char-10-d', 
        text: '用自己的方式保护师父，不管他怎么想', 
        scores: { values: { benevolence: 3, power: 2 }, behavior: { proactive: 3, adaptable: 2 } } 
      }
    ]
  },
  // 问题11：救赎之路（经典文学 - 悲惨世界）- 参考《悲惨世界》冉·阿让救赎剧情
  {
    id: 'char-11',
    text: '你曾是苦役犯，受尽折磨。出狱后一位神父收留了你，但你一时糊涂偷了他的银器。被抓住后，神父却说是送给你的，还额外给了你更多。你被深深触动，决定洗心革面。但多年后，一位铁面无私的警官认出了你，要把你抓回去。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-11-a', 
        text: '逃跑，继续用新身份帮助他人', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-11-b', 
        text: '向警官自首，接受法律的制裁', 
        scores: { values: { tradition: 3, achievement: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-11-c', 
        text: '和警官谈判，用自己的贡献换取自由', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-11-d', 
        text: '想办法让警官放弃追捕', 
        scores: { behavior: { adaptable: 3 }, social: { collaboration: 2 }, values: { universalism: 2 } } 
      }
    ]
  },
  // 问题12：探案疑云（经典文学 - 福尔摩斯）- 参考《福尔摩斯探案集》福尔摩斯探案剧情
  {
    id: 'char-12',
    text: '你是一位天赋异禀的侦探，警方遇到了一起离奇的密室杀人案，完全没有头绪。现场看起来像是自杀，但你发现了一些细微的疑点。同时，你发现了一些线索指向一位你很欣赏的人。你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'char-12-a', 
        text: '不顾一切追查真相，不管凶手是谁', 
        scores: { behavior: { proactive: 3, persistent: 3 }, values: { tradition: 3 } } 
      },
      { 
        id: 'char-12-b', 
        text: '先收集足够证据，再做决定', 
        scores: { behavior: { persistent: 3, adaptable: 2 }, stress: { problemFocused: 2 } } 
      },
      { 
        id: 'char-12-c', 
        text: '暗示那个人，让他自己去自首', 
        scores: { values: { benevolence: 2, universalism: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-12-d', 
        text: '如果是那个人，就想办法掩盖真相', 
        scores: { values: { hedonism: 2, benevolence: 2 }, behavior: { reactive: 2 } } 
      }
    ]
  }
];

export default characterScenariosQuestions;
