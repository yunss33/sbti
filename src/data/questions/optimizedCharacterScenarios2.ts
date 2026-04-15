// 优化后的角色剧情问题2 - 基于经典剧情记忆点
import type { Question } from './index';

const optimizedCharacterScenarios2: Question[] = [
  // 11. 家族压力（主角视角）- 参考《红楼梦》贾宝玉家族压力剧情
  {
    id: 'optimized-11',
    text: '你是家族天才，但你的天赋被认为威胁到了家族继承人的地位。族长找你谈话，说："为了家族和谐，你需要放弃修炼，去管理家族产业"。你的梦想是成为最强者，而家族对你有养育之恩。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-11-a', 
        text: '拒绝族长，说："我的未来由我自己决定"，然后离开家族', 
        scores: { values: { achievement: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-11-b', 
        text: '接受安排，说："我会为家族贡献自己的力量"，然后去管理产业', 
        scores: { values: { tradition: 3, benevolence: 3 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-11-c', 
        text: '提出条件："我可以管理产业，但每天必须有时间修炼"', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-11-d', 
        text: '表面接受，暗中继续修炼，等待时机', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 12. 功法选择（主角视角）- 参考《倚天屠龙记》张无忌功法选择剧情
  {
    id: 'optimized-12',
    text: '你在秘境中发现两本功法：一本是速成的邪功，能让你快速变强但会侵蚀心智；一本是中正的正法，修炼缓慢但能保持本心。你的仇家正在追杀你，需要快速提升实力。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-12-a', 
        text: '选择邪功，说："先活下来再说"，然后开始修炼', 
        scores: { values: { achievement: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-12-b', 
        text: '选择正法，说："我不会为了力量迷失自我"，然后开始修炼', 
        scores: { values: { tradition: 3, universalism: 3 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'optimized-12-c', 
        text: '先修炼邪功应对眼前危机，危机过后再转修正法', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-12-d', 
        text: '两本都不选，继续寻找其他功法', 
        scores: { values: { tradition: 2, hedonism: 1 }, behavior: { persistent: 2 } } 
      }
    ]
  },
  // 13. 同门竞争（主角视角）- 参考《笑傲江湖》令狐冲与林平之竞争剧情
  {
    id: 'optimized-13',
    text: '你和同门师兄同时喜欢上了宗门的师妹，掌门宣布谁能在宗门大比中获得第一，就能娶师妹。师兄实力比你强，但你发现他暗中服用禁药提升实力。师妹对你也有好感。此刻你会怎么做？',
    category: 'social',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-13-a', 
        text: '向掌门举报师兄服用禁药，说："比赛应该公平"', 
        scores: { social: { collaboration: 2 }, values: { universalism: 3 } } 
      },
      { 
        id: 'optimized-13-b', 
        text: '也服用禁药，说："为了师妹我什么都愿意做"', 
        scores: { social: { independence: 2 }, values: { hedonism: 3 } } 
      },
      { 
        id: 'optimized-13-c', 
        text: '正常参赛，说："我会用实力证明自己"', 
        scores: { social: { independence: 3 }, values: { achievement: 3 } } 
      },
      { 
        id: 'optimized-13-d', 
        text: '退出比赛，说："师妹的幸福由她自己决定"', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 3 } } 
      }
    ]
  },
  // 14. 异族联盟（主角视角）- 参考《魔兽世界》人类与兽人联盟剧情
  {
    id: 'optimized-14',
    text: '你是人类宗门的核心弟子，发现魔族正在策划入侵人类世界。你遇到了一位魔族公主，她说愿意和你联盟阻止战争，但需要你背叛宗门。你知道宗门不会相信魔族。此刻你会怎么做？',
    category: 'values',
    type: 'protagonist', // 主角视角
    options: [
      { 
        id: 'optimized-14-a', 
        text: '接受联盟，说："为了天下生灵，我愿意承担背叛的罪名"', 
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-14-b', 
        text: '拒绝联盟，说："魔族不可信"，然后向宗门报告', 
        scores: { values: { tradition: 3, power: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-14-c', 
        text: '表面联盟，暗中收集情报，然后向宗门报告', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-14-d', 
        text: '中立观望，说："让我再考虑考虑"', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 15. 秘境争夺（主角视角）- 参考《盗墓笔记》秘境争夺剧情
  {
    id: 'optimized-15',
    text: '你和其他宗门弟子进入同一个秘境，发现了传说中的神器。所有人都想得到它，场面一片混乱。你距离神器最近，但身后有多人在追杀你。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'optimized-15-a', 
        text: '快速抢夺神器，说："先拿到手再说"，然后突围', 
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'optimized-15-b', 
        text: '放弃神器，说："命比神器重要"，然后撤退', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { hedonism: 2 } } 
      },
      { 
        id: 'optimized-15-c', 
        text: '设下陷阱，说："让他们自相残杀"，然后坐收渔利', 
        scores: { behavior: { adaptable: 3, proactive: 2 }, values: { power: 3 } } 
      },
      { 
        id: 'optimized-15-d', 
        text: '和其他人合作，说："我们平分神器"', 
        scores: { behavior: { reactive: 2, adaptable: 1 }, values: { universalism: 2 } } 
      }
    ]
  },
  // 16. 生死抉择（主角视角）- 参考《三国演义》关羽麦城之战剧情
  {
    id: 'optimized-16',
    text: '你和师父被敌人包围，师父为了保护你受了重伤。敌人说："只要你投降，就放你师父一条生路"。你知道投降后会被敌人控制，成为他们的工具。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-16-a', 
        text: '投降，说："只要能救师父，我愿意牺牲自己"', 
        scores: { values: { benevolence: 3, tradition: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-16-b', 
        text: '拒绝投降，说："我不会向敌人屈服"，然后和敌人拼命', 
        scores: { values: { power: 3, achievement: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-16-c', 
        text: '假装投降，寻找机会反击', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-16-d', 
        text: '让师父先走，自己断后', 
        scores: { values: { benevolence: 3, universalism: 1 }, behavior: { proactive: 2 } } 
      }
    ]
  },
  // 17. 道心考验（主角视角）- 参考《西游记》唐僧取经道心考验剧情
  {
    id: 'optimized-17',
    text: '你在修炼过程中遇到了道心考验，幻境中出现了你最爱的人，她对你说："只要你放弃修炼，我们就能永远在一起"。你知道这是幻境，但感觉如此真实。你的修炼已经到了关键时刻，放弃就会前功尽弃。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-17-a', 
        text: '选择放弃修炼，说："她比修炼重要"', 
        scores: { values: { benevolence: 3, hedonism: 2 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'optimized-17-b', 
        text: '选择继续修炼，说："大道无情，我必须坚持"', 
        scores: { values: { achievement: 3, power: 2 }, behavior: { persistent: 3 } } 
      },
      { 
        id: 'optimized-17-c', 
        text: '试图带着她一起修炼，说："我不会放弃任何一个"', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-17-d', 
        text: '暂时沉浸在幻境中，享受片刻的快乐，然后继续修炼', 
        scores: { values: { hedonism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 18. 家国大义（主角视角）- 参考《精忠报国》岳飞家国大义剧情
  {
    id: 'optimized-18',
    text: '你是宗门天才，国家正面临外敌入侵。皇帝下旨让你参军护国，但宗门掌门说："你的使命是修炼，不是打仗"。你知道国家如果灭亡，宗门也会受到影响。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-18-a', 
        text: '接受圣旨，说："家国大义为重"，然后参军', 
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-18-b', 
        text: '听从掌门，说："我会专心修炼，将来保护宗门"', 
        scores: { values: { tradition: 3, achievement: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-18-c', 
        text: '提出条件："我可以参军，但宗门要提供资源支持"', 
        scores: { values: { universalism: 2, power: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-18-d', 
        text: '偷偷参军，说："我会用自己的方式保护国家"', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 19. 财富诱惑（主角视角）- 参考《阿里巴巴与四十大盗》财富诱惑剧情
  {
    id: 'optimized-19',
    text: '你在探险中发现了一个装满财宝的宝库，里面有无数金银财宝和修炼资源。但宝库有诅咒，取走财宝的人会失去最珍贵的东西。你最近修炼遇到瓶颈，急需资源。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-19-a', 
        text: '取走财宝，说："为了修炼，我愿意冒险"', 
        scores: { values: { achievement: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-19-b', 
        text: '放弃财宝，说："我不想失去珍贵的东西"', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'optimized-19-c', 
        text: '取走一部分财宝，说："适可而止"', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'optimized-19-d', 
        text: '寻找解除诅咒的方法，然后取走全部财宝', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 20. 传承选择（主角视角）- 参考《倚天屠龙记》张无忌传承选择剧情
  {
    id: 'optimized-20',
    text: '你是宗门少宗主，老宗主即将退位。他告诉你，宗门有两个传承：一个是正统传承，能让你成为下一任宗主；一个是禁忌传承，能让你实力突飞猛进但会被宗门视为叛徒。你知道宗门正面临危机，需要强大的实力。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'optimized-20-a', 
        text: '选择正统传承，说："我会用正统的方式保护宗门"', 
        scores: { values: { tradition: 3, achievement: 2 }, behavior: { persistent: 2 } } 
      },
      { 
        id: 'optimized-20-b', 
        text: '选择禁忌传承，说："为了宗门，我愿意承担一切后果"', 
        scores: { values: { universalism: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'optimized-20-c', 
        text: '先选择正统传承，暗中修炼禁忌传承', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'optimized-20-d', 
        text: '放弃传承，说："我不适合做宗主"，然后离开宗门', 
        scores: { values: { hedonism: 2, universalism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  }
];

export default optimizedCharacterScenarios2;
