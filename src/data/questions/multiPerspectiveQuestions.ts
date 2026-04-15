// 多视角问题 - 从不同角度评估用户的性格特质
import type { Question } from './index';

const multiPerspectiveQuestions: Question[] = [
  // 1. 退婚名场面（旁观者视角）- 参考《斗破苍穹》萧炎被纳兰嫣然退婚剧情
  {
    id: 'multi-1',
    text: '你是宗门的一名普通弟子，见证了天才弟子被圣女退婚的场面。圣女高傲地扔下休书，天才弟子攥紧拳头，指甲几乎嵌入掌心。周围的弟子窃窃私语，你站在人群中，此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-1-a', 
        text: '为天才弟子打抱不平，站出来说："三十年河东，三十年河西，莫欺少年穷"', 
        scores: { values: { universalism: 3, benevolence: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-1-b', 
        text: '支持圣女的决定，认为她有权利选择更好的伴侣', 
        scores: { values: { tradition: 2, achievement: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-1-c', 
        text: '保持沉默，不参与议论，只在心里为天才弟子感到惋惜', 
        scores: { values: { benevolence: 2, hedonism: 1 }, behavior: { reactive: 3 } } 
      },
      { 
        id: 'multi-1-d', 
        text: '借此机会巴结圣女，希望能得到她的青睐', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 3 } } 
      }
    ]
  },
  // 2. 机缘诱惑（反派视角）- 参考《凡人修仙传》韩立遇到机缘剧情
  {
    id: 'multi-2',
    text: '你是一个实力强大的修士，一直在追杀一个小辈。你知道他身上有你需要的宝物。在秘境中，你看到他发现了一个古老的洞府，里面有绝世功法。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-2-a', 
        text: '直接冲进去，杀掉他，抢走所有宝物', 
        scores: { values: { power: 3, achievement: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-2-b', 
        text: '在洞口守株待兔，等他出来后再动手', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-2-c', 
        text: '伪装成洞府的守护者，骗他交出宝物', 
        scores: { values: { power: 3, hedonism: 2 }, behavior: { adaptable: 3 } } 
      },
      { 
        id: 'multi-2-d', 
        text: '观察他的表现，如果他心地善良，就放他一马', 
        scores: { values: { benevolence: 2, universalism: 2 }, behavior: { reactive: 2 } } 
      }
    ]
  },
  // 3. 师徒反目（师父视角）- 参考《笑傲江湖》令狐冲与岳不群反目剧情
  {
    id: 'multi-3',
    text: '你是一个门派的掌门，为了振兴门派，你暗中使用邪功修炼。你发现你最得意的弟子知道了真相，他攥紧拳头，眼神复杂。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-3-a', 
        text: '威胁他，如果他敢泄露秘密，就杀了他的家人', 
        scores: { values: { power: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-3-b', 
        text: '晓之以理，告诉他这一切都是为了门派的振兴', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-3-c', 
        text: '承诺如果他保守秘密，就传位给他', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-3-d', 
        text: '主动认错，停止修炼邪功，向弟子忏悔', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 4. 资源争夺（暗恋对象视角）- 参考《盗墓笔记》吴邪团队资源争夺剧情
  {
    id: 'multi-4',
    text: '你是小队中的一员，队长发现了一株万年灵草，只能帮助一人突破。你知道队长暗恋你，而队里还有队长的救命恩人急需疗伤。灵草即将成熟，大家都盯着队长，等待他的决定。此刻你会怎么做？',
    category: 'social',
    options: [
      { 
        id: 'multi-4-a', 
        text: '暗示队长把灵草给你，说你突破后能更好地帮助队伍', 
        scores: { social: { collaboration: 2 }, values: { hedonism: 3 } } 
      },
      { 
        id: 'multi-4-b', 
        text: '主动提出把灵草给救命恩人，说他更需要', 
        scores: { social: { collaboration: 3 }, values: { benevolence: 3 } } 
      },
      { 
        id: 'multi-4-c', 
        text: '提议公平竞争，谁先拿到归谁', 
        scores: { social: { independence: 2 }, values: { tradition: 2 } } 
      },
      { 
        id: 'multi-4-d', 
        text: '保持沉默，让队长自己决定', 
        scores: { social: { independence: 2 }, values: { hedonism: 1 } } 
      }
    ]
  },
  // 5. 家族压力（族长视角）- 参考《红楼梦》贾宝玉家族压力剧情
  {
    id: 'multi-5',
    text: '你是家族的族长，家族天才的天赋威胁到了家族继承人的地位。你找他谈话，希望他放弃修炼，去管理家族产业。他的梦想是成为最强者，而家族对他有养育之恩。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-5-a', 
        text: '强制他放弃修炼，说这是家族的命令', 
        scores: { values: { tradition: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-5-b', 
        text: '晓之以理，告诉他家族需要他的管理才能', 
        scores: { values: { tradition: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-5-c', 
        text: '提出妥协方案，让他一边管理产业一边修炼', 
        scores: { values: { universalism: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-5-d', 
        text: '尊重他的选择，让他继续修炼', 
        scores: { values: { benevolence: 3, universalism: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 6. 异族联盟（魔族公主视角）- 参考《魔兽世界》人类与兽人联盟剧情
  {
    id: 'multi-6',
    text: '你是魔族公主，发现族人正在策划入侵人类世界。你遇到了一位人类宗门的核心弟子，你想和他联盟阻止战争，但需要他背叛宗门。你知道人类不会相信魔族。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-6-a', 
        text: '真诚地向他说明情况，希望他能理解你的苦心', 
        scores: { values: { universalism: 3, benevolence: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-6-b', 
        text: '用利益诱惑他，答应给他强大的功法和资源', 
        scores: { values: { power: 3, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-6-c', 
        text: '威胁他，如果他不合作，就伤害他的家人和朋友', 
        scores: { values: { power: 3, hedonism: 1 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-6-d', 
        text: '放弃联盟，回到魔族，试图说服族人放弃战争', 
        scores: { values: { benevolence: 2, universalism: 2 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 7. 秘境争夺（追杀者视角）- 参考《盗墓笔记》秘境争夺剧情
  {
    id: 'multi-7',
    text: '你是一个强大的修士，和其他宗门弟子进入同一个秘境，发现了传说中的神器。你看到一个小辈距离神器最近，你和其他人在追杀他。此刻你会怎么做？',
    category: 'behavior',
    options: [
      { 
        id: 'multi-7-a', 
        text: '全力冲刺，争取第一个拿到神器', 
        scores: { behavior: { proactive: 3, adaptable: 2 }, values: { achievement: 3 } } 
      },
      { 
        id: 'multi-7-b', 
        text: '攻击其他追杀者，减少竞争对手', 
        scores: { behavior: { adaptable: 3, proactive: 2 }, values: { power: 3 } } 
      },
      { 
        id: 'multi-7-c', 
        text: '联合其他追杀者，先拿到神器再分配', 
        scores: { behavior: { adaptable: 2, reactive: 2 }, values: { universalism: 2 } } 
      },
      { 
        id: 'multi-7-d', 
        text: '观察情况，等待最佳时机出手', 
        scores: { behavior: { reactive: 2, adaptable: 2 }, values: { hedonism: 2 } } 
      }
    ]
  },
  // 8. 生死抉择（师父视角）- 参考《三国演义》关羽麦城之战剧情
  {
    id: 'multi-8',
    text: '你是一位德高望重的师父，和弟子被敌人包围。你为了保护弟子受了重伤。敌人说只要弟子投降，就放你一条生路。你知道弟子投降后会被敌人控制，成为他们的工具。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-8-a', 
        text: '命令弟子不要投降，说："宁可战死，也不做敌人的工具"', 
        scores: { values: { power: 3, tradition: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-8-b', 
        text: '让弟子投降，说："保住性命最重要"', 
        scores: { values: { benevolence: 3, hedonism: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-8-c', 
        text: '让弟子突围，自己断后', 
        scores: { values: { benevolence: 3, universalism: 1 }, behavior: { proactive: 2 } } 
      },
      { 
        id: 'multi-8-d', 
        text: '和敌人谈判，希望能达成和解', 
        scores: { values: { universalism: 2, power: 1 }, behavior: { adaptable: 2 } } 
      }
    ]
  },
  // 9. 道心考验（幻境视角）- 参考《西游记》唐僧取经道心考验剧情
  {
    id: 'multi-9',
    text: '你是一个修炼者的道心考验，化身为他最爱的人。你对他说："只要你放弃修炼，我们就能永远在一起"。你知道他的修炼已经到了关键时刻，放弃就会前功尽弃。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-9-a', 
        text: '极力诱惑他，说修炼再重要也不如你们的感情', 
        scores: { values: { benevolence: 3, hedonism: 2 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-9-b', 
        text: '理解他的选择，鼓励他继续修炼', 
        scores: { values: { universalism: 3, achievement: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-9-c', 
        text: '提出妥协方案，让他带着你一起修炼', 
        scores: { values: { universalism: 2, benevolence: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-9-d', 
        text: '消失，让他自己做决定', 
        scores: { values: { universalism: 2, hedonism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  },
  // 10. 家国大义（皇帝视角）- 参考《精忠报国》岳飞家国大义剧情
  {
    id: 'multi-10',
    text: '你是一国之君，国家正面临外敌入侵。你需要一位强大的修士参军护国，但他的宗门掌门说他的使命是修炼，不是打仗。你知道国家如果灭亡，宗门也会受到影响。此刻你会怎么做？',
    category: 'values',
    options: [
      { 
        id: 'multi-10-a', 
        text: '下旨强制他参军，说这是他的义务', 
        scores: { values: { tradition: 3, power: 3 }, behavior: { proactive: 3 } } 
      },
      { 
        id: 'multi-10-b', 
        text: '亲自拜访宗门，说服掌门让他参军', 
        scores: { values: { universalism: 3, benevolence: 2 }, behavior: { reactive: 2 } } 
      },
      { 
        id: 'multi-10-c', 
        text: '提供丰厚的奖励，诱惑他参军', 
        scores: { values: { power: 2, achievement: 2 }, behavior: { adaptable: 2 } } 
      },
      { 
        id: 'multi-10-d', 
        text: '尊重他的选择，寻找其他修士参军', 
        scores: { values: { universalism: 2, hedonism: 1 }, behavior: { reactive: 3 } } 
      }
    ]
  }
];

export default multiPerspectiveQuestions;