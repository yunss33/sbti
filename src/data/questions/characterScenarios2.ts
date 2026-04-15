// 角色剧情问题2 - 继续为剩余角色添加剧情场景
import type { Question } from './index';

const characterScenarios2Questions: Question[] = [
  // 问题7：宗门抉择（忠诚选择 + 利益诱惑）- 参考《斗破苍穹》萧炎宗门抉择剧情
  {
    id: 'char-7',
    text: '你是宗门核心弟子，一直忠心耿耿。但最近敌对宗门找到你，开出天价条件：只要你在宗门大比中故意放水，让他们的弟子赢得第一，就给你绝世功法和无数资源，还能让你喜欢的人安全无恙。而你如果赢了大比，按照规矩就要去危险的边疆镇守三年。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-7-a', 
        text: '拒绝敌对宗门的诱惑，全力赢得大比，哪怕去边疆镇守', 
        scores: { values: { tradition: 3, universalism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-7-b', 
        text: '接受敌对宗门的条件，故意放水，换取功法和资源', 
        scores: { values: { achievement: 3, hedonism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-7-c', 
        text: '表面答应敌对宗门，暗中向宗门汇报，设下反间计', 
        scores: { values: { tradition: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-7-d', 
        text: '找借口离开宗门，两边都不帮，独自寻找机缘', 
        scores: { values: { universalism: 2, hedonism: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 问题8：生死试炼（风险选择 + 团队协作）- 参考《盗墓笔记》吴邪团队生死试炼剧情
  {
    id: 'char-8',
    text: '你和几个队友一起进入生死试炼，只要能走到终点就能获得逆天机缘。试炼途中，你们遇到了一个岔路口：一条路看似平坦但前方迷雾重重，另一条路布满陷阱但能看到终点的光芒。更麻烦的是，队伍中有人受伤了，如果走陷阱之路，伤员很可能撑不到最后。你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'char-8-a', 
        text: '选择平坦但迷雾重重的路，优先保证伤员安全', 
        scores: { behavior: { persistent: 2, adaptable: 1 }, social: { collaboration: 3 }, values: { benevolence: 3 } } 
      },
      { 
        id: 'char-8-b', 
        text: '选择布满陷阱但能看到光芒的路，激励大家一起闯过去', 
        scores: { behavior: { proactive: 3, persistent: 2 }, social: { leadership: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'char-8-c', 
        text: '让伤员在原地等待，你自己先走陷阱之路探路', 
        scores: { behavior: { proactive: 2, adaptable: 2 }, social: { independence: 2 }, values: { power: 2 } } 
      },
      { 
        id: 'char-8-d', 
        text: '建议大家投票决定，少数服从多数', 
        scores: { behavior: { reactive: 2 }, social: { collaboration: 2, independence: 1 }, values: { universalism: 2 } } 
      }
    ]
  },
  // 问题9：仇人相见（复仇选择 + 道德困境）- 参考《基督山伯爵》基督山伯爵仇人相见剧情
  {
    id: 'char-9',
    text: '你找了多年的仇人终于出现了，但他如今已经改邪归正，成为了一个救死扶伤的神医，救了无数人的性命。他看到你，认出了你，放下手中的药箱，对你说："当年是我不对，你要杀要剐随便，但请等我救完这个孩子。"旁边是一个奄奄一息的孩子，只有他能救。你会怎么做？',
    category: 'stress',
    options: [
      { 
        id: 'char-9-a', 
        text: '等他救完孩子，然后按照自己的方式复仇', 
        scores: { stress: { problemFocused: 3 }, values: { tradition: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'char-9-b', 
        text: '放下仇恨，让他继续救人，过去的事一笔勾销', 
        scores: { stress: { emotionFocused: 2, avoidance: 1 }, values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-9-c', 
        text: '不杀他，但要废了他的修为，让他付出代价', 
        scores: { stress: { problemFocused: 2, emotionFocused: 1 }, values: { power: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-9-d', 
        text: '让他救完孩子，然后交给宗门处置', 
        scores: { stress: { problemFocused: 2 }, values: { tradition: 3 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题10：身份暴露（生存选择 + 信任危机）- 参考《庆余年》范闲身份暴露剧情
  {
    id: 'char-10',
    text: '你隐藏身份在一个小宗门中修炼，实际上你是某个大宗门的少主，因为躲避追杀才来到这里。但最近你发现，小宗门中有人识破了你的身份，正在暗中联系追杀你的人。这个人是你在这里最好的朋友，平日里对你照顾有加。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-10-a', 
        text: '直接找他摊牌，问清楚为什么要这么做', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-10-b', 
        text: '装作不知道，暗中收拾东西，连夜离开', 
        scores: { social: { independence: 3 }, behavior: { adaptable: 2 }, values: { hedonism: 2 } } 
      },
      { 
        id: 'char-10-c', 
        text: '先下手为强，杀了他灭口', 
        scores: { social: { independence: 2 }, values: { power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-10-d', 
        text: '故意散布假消息，让追杀你的人扑空', 
        scores: { social: { independence: 2 }, behavior: { adaptable: 3 }, values: { universalism: 2 } } 
      }
    ]
  },
  // 问题11：情与义（爱情选择 + 友情抉择）- 参考《三国演义》刘关张情与义剧情
  {
    id: 'char-11',
    text: '你最好的兄弟和你最喜欢的人同时落入了敌人的陷阱，你只能救一个。兄弟对你有救命之恩，而你喜欢的人是你活下去的动力。敌人给你一炷香的时间考虑，时间一到两个人都会死。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-11-a', 
        text: '救兄弟，恩情大于天', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-11-b', 
        text: '救喜欢的人，爱情是自己的全部', 
        scores: { values: { hedonism: 3, universalism: 1 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-11-c', 
        text: '谁都不救，和敌人拼命，为他们报仇', 
        scores: { values: { power: 2, tradition: 1 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-11-d', 
        text: '用自己的命换两个人的命', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { proactive: 3 } } 
      }
    ]
  },
  // 问题12：传承选择（道路选择 + 自我认知）- 参考《倚天屠龙记》张无忌传承选择剧情
  {
    id: 'char-12',
    text: '你在一个上古遗迹中，同时得到了三份传承：一份是杀伐之道，修炼后能快速变强但会逐渐失去人性；一份是守护之道，修炼后实力提升较慢但能守护身边的人；还有一份是中庸之道，修炼后各方面均衡但很难达到巅峰。遗迹即将崩塌，你只能选择一份传承。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-12-a', 
        text: '选择杀伐之道，快速变强，其他以后再说', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-12-b', 
        text: '选择守护之道，哪怕进步慢，也要保护身边的人', 
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'char-12-c', 
        text: '选择中庸之道，稳扎稳打，追求全面发展', 
        scores: { values: { universalism: 2, tradition: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-12-d', 
        text: '三份传承都试着记下来，能记多少是多少', 
        scores: { values: { achievement: 2, hedonism: 2 }, behavior: { adaptable: 1 } } 
      }
    ]
  },
  // 问题13：魔法学院（类型文学 - 哈利·波特）- 参考《哈利波特》分院帽剧情
  {
    id: 'char-13',
    text: '你收到了魔法学院的录取通知书，来到了一座神秘的城堡。开学第一天，一顶古老的帽子要决定你去哪个学院。四个学院各有特点：一个勇敢但冲动，一个聪明但狡猾，一个忠诚但平凡，一个野心勃勃。而你私下里很想去其中一个学院，但帽子似乎想把你分到另一个。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-13-a', 
        text: '默默地想，强烈希望帽子能如你所愿', 
        scores: { values: { hedonism: 3, achievement: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-13-b', 
        text: '听从帽子的安排，相信它的判断', 
        scores: { values: { tradition: 3, universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-13-c', 
        text: '想办法影响帽子的决定', 
        scores: { values: { power: 3, hedonism: 1 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-13-d', 
        text: '告诉帽子随便分，你在哪个学院都能成功', 
        scores: { values: { achievement: 3, universalism: 1 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题14：星际抉择（类型文学 - 星球大战）- 参考《星球大战》卢克·天行者抉择剧情
  {
    id: 'char-14',
    text: '你生活在一个被帝国统治的星系，一位神秘的老者找到你，说你拥有强大的原力。他想教你如何使用原力，加入反抗军对抗帝国。但你的家人都在帝国统治下生活得很好，如果加入反抗军，他们可能会有危险。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-14-a', 
        text: '加入反抗军，为银河的自由而战', 
        scores: { values: { universalism: 3, achievement: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-14-b', 
        text: '拒绝老者，保护家人的安全', 
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-14-c', 
        text: '想办法在不暴露家人的情况下帮助反抗军', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-14-d', 
        text: '想办法利用这个机会为自己和家人谋利', 
        scores: { values: { power: 2, hedonism: 3 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题15：荒原穿越（类型文学 - 摆渡人）- 参考《摆渡人》迪伦荒原穿越剧情
  {
    id: 'char-15',
    text: '你发现自己身处一片荒原，一位神秘的摆渡人告诉你，你已经死了，需要穿越这片荒原才能到达彼岸。荒原上充满了危险的怪物，而摆渡人会保护你。但你无意中发现，你可以改变荒原的景象，甚至可能找到回去的方法。你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'char-15-a', 
        text: '相信摆渡人，跟着他安全地穿越荒原', 
        scores: { behavior: { persistent: 2, reactive: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'char-15-b', 
        text: '尝试改变荒原，让旅途更轻松', 
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { hedonism: 2 } } 
      },
      { 
        id: 'char-15-c', 
        text: '寻找回去的方法', 
        scores: { behavior: { proactive: 3, persistent: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'char-15-d', 
        text: '和摆渡人搞好关系，让他多照顾你', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 问题16：魔戒护送（类型文学 - 魔戒）- 参考《魔戒》佛罗多护送魔戒剧情
  {
    id: 'char-16',
    text: '你得到了一枚拥有强大力量的戒指，但这枚戒指也会诱惑你堕落。一位睿智的老者告诉你，必须把这枚戒指带到世界的尽头销毁，否则整个世界都会被黑暗笼罩。但这趟旅途九死一生，而且你也感受到了戒指的诱惑。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-16-a', 
        text: '主动承担这个使命，哪怕付出生命', 
        scores: { values: { universalism: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-16-b', 
        text: '让更有能力的人去，你在后面支持', 
        scores: { values: { universalism: 2, benevolence: 2 }, social: { collaboration: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-16-c', 
        text: '想办法利用戒指的力量，但不被它控制', 
        scores: { values: { power: 2, achievement: 3 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-16-d', 
        text: '拒绝这个任务，太危险了', 
        scores: { values: { hedonism: 3, tradition: 1 }, stress: { avoidance: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 问题17：长城守卫（类型文学 - 冰与火之歌）- 参考《冰与火之歌》守夜人长城守卫剧情
  {
    id: 'char-17',
    text: '你是守夜人的一员，守卫着王国的北境长城。长城外是无尽的寒冷和传说中的异鬼。最近有野人想要越过长城，寻求庇护，因为异鬼真的来了。但你的长官命令你不准让任何人通过。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-17-a', 
        text: '遵守命令，不让任何人通过', 
        scores: { values: { tradition: 3 }, behavior: { persistent: 2, reactive: 2 } } 
      },
      { 
        id: 'char-17-b', 
        text: '放他们进来，一起对抗异鬼', 
        scores: { values: { universalism: 3, benevolence: 2 }, social: { collaboration: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-17-c', 
        text: '想办法和长官沟通，改变命令', 
        scores: { values: { universalism: 2, tradition: 1 }, social: { leadership: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-17-d', 
        text: '自己偷偷离开，找个安全的地方', 
        scores: { values: { hedonism: 3 }, stress: { avoidance: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 问题18：电竞王者（网络文学 - 全职高手）- 参考《全职高手》叶修电竞生涯剧情
  {
    id: 'char-18',
    text: '你是一款电竞游戏的顶尖高手，但因为一些原因被战队开除，不得不从零开始。你在游戏中用新账号重新开始，认识了一群新朋友。你以前的战队想让你回去，但条件是放弃现在的朋友。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-18-a', 
        text: '回到以前的战队，重返职业赛场', 
        scores: { values: { achievement: 3, tradition: 2 }, social: { independence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'char-18-b', 
        text: '留在新朋友身边，和他们一起创造新的传奇', 
        scores: { values: { benevolence: 3, universalism: 2 }, social: { collaboration: 3 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-18-c', 
        text: '想办法让两边都满意', 
        scores: { values: { universalism: 2, hedonism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'char-18-d', 
        text: '两边都不选，自己一个人玩', 
        scores: { values: { hedonism: 2, tradition: 1 }, social: { independence: 3 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 问题19：时间掌控（网络文学 - 诸界末日在线）- 参考《诸界末日在线》苏晓时间掌控剧情
  {
    id: 'char-19',
    text: '你意外获得了掌控时间的能力，可以在一定范围内让时间倒流。但使用这个能力会消耗你的生命力，而且每次使用都会产生意想不到的后果。末日即将来临，你看到了无数人死去。你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'char-19-a', 
        text: '不惜一切代价使用能力，拯救更多人', 
        scores: { values: { benevolence: 3, universalism: 3 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-19-b', 
        text: '谨慎使用能力，只在最关键的时候用', 
        scores: { values: { universalism: 2, tradition: 2 }, behavior: { persistent: 2 } } 
      },
      { 
        id: 'char-19-c', 
        text: '先用能力让自己变强，再去拯救世界', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-19-d', 
        text: '尽量不用能力，想其他办法拯救世界', 
        scores: { values: { tradition: 2, universalism: 1 }, behavior: { persistent: 2 } } 
      }
    ]
  },
  // 问题20：轮回乐园（网络文学 - 轮回乐园）- 参考《轮回乐园》苏晓轮回乐园剧情
  {
    id: 'char-20',
    text: '你被传送到一个神秘的空间，这里可以让你穿梭于各个世界完成任务，获得力量。但任务都非常危险，死亡率很高。你可以选择和其他人组队，也可以独来独往。你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'char-20-a', 
        text: '独来独往，相信自己的实力', 
        scores: { social: { independence: 3 }, values: { achievement: 2 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'char-20-b', 
        text: '寻找可靠的队友，一起完成任务', 
        scores: { social: { collaboration: 3 }, values: { tradition: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'char-20-c', 
        text: '利用其他人，在必要时牺牲他们', 
        scores: { values: { power: 3, hedonism: 2 }, social: { independence: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'char-20-d', 
        text: '先观察一段时间，再决定', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { tradition: 1 } } 
      }
    ]
  }
];

export default characterScenarios2Questions;
