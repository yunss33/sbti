// 价值观相关问题 - 系列化风格
import type { Question } from './index';

const valuesQuestions: Question[] = [
  {
    id: 'values-1',
    text: '你穿越到了一个修真世界，成为了一名普通的修士。你面临人生的第一个重要选择：是加入一个大派，还是留在小门派。这时你最看重的是？',
    category: 'values',
    options: [
      { id: 'values-1-achievement', text: '大派资源多，能更快提升实力', scores: { values: { achievement: 2 } } },
      { id: 'values-1-power', text: '大派地位高，能获得更多权力', scores: { values: { power: 2 } } },
      { id: 'values-1-universalism', text: '小门派的师兄弟们需要我', scores: { values: { universalism: 2 } } },
      { id: 'values-1-hedonism', text: '小门派更自由，生活更轻松', scores: { values: { hedonism: 2 } } }
    ]
  },
  {
    id: 'values-2',
    text: '你选择了加入大派，成为了外门弟子。有一天，你发现门派的高层在秘密进行邪恶实验，伤害无辜的修士。这时你认为什么最重要？',
    category: 'values',
    options: [
      { id: 'values-2-benevolence', text: '保护那些无辜的修士', scores: { values: { benevolence: 2 } } },
      { id: 'values-2-tradition', text: '遵守门派的规定', scores: { values: { tradition: 2 } } },
      { id: 'values-2-selfDirection', text: '按照自己的判断行事', scores: { values: { selfDirection: 2 } } },
      { id: 'values-2-security', text: '确保自己的安全', scores: { values: { security: 2 } } }
    ]
  },
  {
    id: 'values-3',
    text: '你决定揭露门派的恶行，被追杀。在逃亡过程中，你遇到了一个能改变命运的机会——传说中的修真圣物。但要得到它，你需要放弃救那些无辜修士的机会。这时你会优先考虑？',
    category: 'values',
    options: [
      { id: 'values-3-achievement', text: '抓住机会，提升修为', scores: { values: { achievement: 2 } } },
      { id: 'values-3-benevolence', text: '继续救那些修士', scores: { values: { benevolence: 2 } } },
      { id: 'values-3-hedonism', text: '选择对自己最有利的方式', scores: { values: { hedonism: 2 } } },
      { id: 'values-3-security', text: '确保自己的安全', scores: { values: { security: 2 } } }
    ]
  },
  {
    id: 'values-4',
    text: '你成功揭露了门派的恶行，被正道人士视为英雄。他们邀请你加入正道联盟，但需要你放弃自由，遵守严格的规则。这时你最看重的是？',
    category: 'values',
    options: [
      { id: 'values-4-benevolence', text: '加入联盟，为正义而战', scores: { values: { benevolence: 2 } } },
      { id: 'values-4-tradition', text: '遵循正道的传统，加入联盟', scores: { values: { tradition: 2 } } },
      { id: 'values-4-selfDirection', text: '保持自由，按照自己的方式行事', scores: { values: { selfDirection: 2 } } },
      { id: 'values-4-achievement', text: '加入联盟，提升自己的地位', scores: { values: { achievement: 2 } } }
    ]
  },
  {
    id: 'values-5',
    text: '你在修行过程中遇到了一位神秘的师父，他能教你强大的功法，但要求你发誓永远效忠他。这时你会？',
    category: 'values',
    options: [
      { id: 'values-5-achievement', text: '接受师父的条件，学习强大的功法', scores: { values: { achievement: 2 } } },
      { id: 'values-5-selfDirection', text: '拒绝效忠，寻找其他修行方法', scores: { values: { selfDirection: 2 } } },
      { id: 'values-5-tradition', text: '遵循师徒传统，接受师父的要求', scores: { values: { tradition: 2 } } },
      { id: 'values-5-hedonism', text: '先接受，以后再看情况', scores: { values: { hedonism: 2 } } }
    ]
  },
  {
    id: 'values-6',
    text: '你发现一个村庄被妖兽袭击，村民们需要你的帮助。但此时你正赶着去参加一个重要的修炼大会。这时你会？',
    category: 'values',
    options: [
      { id: 'values-6-benevolence', text: '先帮助村民，再去参加大会', scores: { values: { benevolence: 2 } } },
      { id: 'values-6-achievement', text: '尽快去参加大会，提升自己的实力', scores: { values: { achievement: 2 } } },
      { id: 'values-6-security', text: '评估风险，如果太危险就离开', scores: { values: { security: 2 } } },
      { id: 'values-6-universalism', text: '组织村民一起抵抗妖兽', scores: { values: { universalism: 2 } } }
    ]
  },
  {
    id: 'values-7',
    text: '你获得了一件稀有的法宝，它能大幅提升你的实力，但使用它会消耗你的生命力。这时你会？',
    category: 'values',
    options: [
      { id: 'values-7-achievement', text: '使用法宝，提升自己的实力', scores: { values: { achievement: 2 } } },
      { id: 'values-7-security', text: '不使用，保护自己的生命', scores: { values: { security: 2 } } },
      { id: 'values-7-hedonism', text: '偶尔使用，享受实力提升的感觉', scores: { values: { hedonism: 2 } } },
      { id: 'values-7-benevolence', text: '用它来帮助需要帮助的人', scores: { values: { benevolence: 2 } } }
    ]
  },
  {
    id: 'values-8',
    text: '你在修炼中遇到了瓶颈，需要一种罕见的药材。你打听到这种药材在一个危险的地方，但有一个商人愿意以高价卖给你。这时你会？',
    category: 'values',
    options: [
      { id: 'values-8-achievement', text: '冒险去寻找药材', scores: { values: { achievement: 2 } } },
      { id: 'values-8-hedonism', text: '向商人购买，省得冒险', scores: { values: { hedonism: 2 } } },
      { id: 'values-8-security', text: '先提升实力，再去寻找', scores: { values: { security: 2 } } },
      { id: 'values-8-selfDirection', text: '研究替代方法，不需要这种药材', scores: { values: { selfDirection: 2 } } }
    ]
  },
  {
    id: 'values-9',
    text: '你成为了一派之主，需要制定门派的规则。这时你最看重的是什么？',
    category: 'values',
    options: [
      { id: 'values-9-tradition', text: '遵循门派的传统规则', scores: { values: { tradition: 2 } } },
      { id: 'values-9-benevolence', text: '制定保护弟子的规则', scores: { values: { benevolence: 2 } } },
      { id: 'values-9-power', text: '制定提升门派实力的规则', scores: { values: { power: 2 } } },
      { id: 'values-9-universalism', text: '制定公平公正的规则', scores: { values: { universalism: 2 } } }
    ]
  },
  {
    id: 'values-10',
    text: '你遇到了一个强大的敌人，他提出和你合作，共同获取一个宝藏。但他的手段很残忍，经常伤害无辜。这时你会？',
    category: 'values',
    options: [
      { id: 'values-10-achievement', text: '和他合作，获取宝藏', scores: { values: { achievement: 2 } } },
      { id: 'values-10-benevolence', text: '拒绝合作，阻止他伤害无辜', scores: { values: { benevolence: 2 } } },
      { id: 'values-10-selfDirection', text: '按照自己的判断，决定是否合作', scores: { values: { selfDirection: 2 } } },
      { id: 'values-10-hedonism', text: '先合作，拿到宝藏后再处理他', scores: { values: { hedonism: 2 } } }
    ]
  },
  {
    id: 'values-11',
    text: '你修炼到了瓶颈，需要闭关修炼。但此时你的朋友们需要你的帮助去对抗一个强大的敌人。这时你会？',
    category: 'values',
    options: [
      { id: 'values-11-benevolence', text: '暂停修炼，帮助朋友们', scores: { values: { benevolence: 2 } } },
      { id: 'values-11-achievement', text: '继续闭关，提升实力后再帮助他们', scores: { values: { achievement: 2 } } },
      { id: 'values-11-security', text: '评估敌人的实力，再做决定', scores: { values: { security: 2 } } },
      { id: 'values-11-universalism', text: '组织更多人一起对抗敌人', scores: { values: { universalism: 2 } } }
    ]
  },
  {
    id: 'values-12',
    text: '你终于成为了修真界的顶级强者，这时你最想做的是什么？',
    category: 'values',
    options: [
      { id: 'values-12-universalism', text: '保护修真界，维护和平', scores: { values: { universalism: 2 } } },
      { id: 'values-12-achievement', text: '继续追求更高的境界', scores: { values: { achievement: 2 } } },
      { id: 'values-12-hedonism', text: '享受生活，做自己想做的事', scores: { values: { hedonism: 2 } } },
      { id: 'values-12-benevolence', text: '帮助更多的人，传授自己的经验', scores: { values: { benevolence: 2 } } }
    ]
  }
];

export default valuesQuestions;
