// 趣味场景问题 - 参考具体书籍背景
import type { Question } from './index';

const funScenariosQuestions: Question[] = [
  {
    id: 'fun-1',
    text: '你穿越到了斗气大陆，成为了乌坦城萧家的一名子弟。今天是家族测试，你站在测试石前，心里想的是？',
    category: 'bigFive',
    options: [
      { id: 'fun-1-high', text: '嘿嘿，等会儿让你们看看什么叫天才', scores: { bigFive: { extraversion: 2, openness: 2 } } },
      { id: 'fun-1-low', text: '希望不要太差，能过得去就行', scores: { bigFive: { neuroticism: 2, conscientiousness: 0 } } }
    ]
  },
  {
    id: 'fun-2',
    text: '你正在迦南学院的天焚炼气塔中修炼，突然听到塔底传来诡异的声音。这时你会？',
    category: 'behavior',
    options: [
      { id: 'fun-2-proactive', text: '下去看看，说不定有宝贝', scores: { behavior: { proactive: 2 } } },
      { id: 'fun-2-reactive', text: '赶紧跑，这声音听起来就不吉利', scores: { behavior: { reactive: 2 } } }
    ]
  },
  {
    id: 'fun-3',
    text: '你在贝克兰德的雾气中行走，突然发现自己误入了一个神秘的聚会。人们都戴着面具，谈论着"愚者"和"塔罗"。这时你会？',
    category: 'social',
    options: [
      { id: 'fun-3-leadership', text: '主动加入，看看他们在搞什么鬼', scores: { social: { leadership: 2 } } },
      { id: 'fun-3-independence', text: '悄悄离开，这种地方太危险了', scores: { social: { independence: 2 } } }
    ]
  },
  {
    id: 'fun-4',
    text: '你成为了一名序列者，获得了一个奇葩的能力——可以和任何动物说话，但它们都特别啰嗦。这时你会？',
    category: 'stress',
    options: [
      { id: 'fun-4-problem', text: '研究如何利用这个能力', scores: { stress: { problemFocused: 2 } } },
      { id: 'fun-4-emotion', text: '这能力太搞笑了，先玩玩再说', scores: { stress: { emotionFocused: 2 } } }
    ]
  },
  {
    id: 'fun-5',
    text: '你在完美世界的石村中，村里的老爷爷要给你洗礼。据说洗礼过程特别疼，你会？',
    category: 'webLiterature',
    options: [
      { id: 'fun-5-growth', text: '来吧！为了变强，这点疼算什么', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'fun-5-luck', text: '老爷爷，能不能轻点？我怕疼', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'fun-6',
    text: '你捡到了一个黑色的小塔，它说可以让你时间倒流，但每次只能倒流3秒。你会用它来？',
    category: 'values',
    options: [
      { id: 'fun-6-achievement', text: '修炼的时候反复尝试，快速进步', scores: { values: { achievement: 2 } } },
      { id: 'fun-6-hedonism', text: '吃好吃的，吃完再倒流回去再吃一次', scores: { values: { hedonism: 2 } } }
    ]
  },
  {
    id: 'fun-7',
    text: '你在遮天的世界里，遇到了一只黑皇，它说要教你做人（做狗）。这时你会？',
    category: 'enneagram',
    options: [
      { id: 'fun-7-7', text: '好啊好啊！先教我怎么找宝贝', scores: { enneagram: 7 } },
      { id: 'fun-7-8', text: '你这黑狗，先看看谁教谁做人', scores: { enneagram: 8 } }
    ]
  },
  {
    id: 'fun-8',
    text: '你正在修炼，突然发现自己旁边多了一个老爷爷的灵魂。他说要教你无敌的功法，但条件是你得帮他复仇。这时你会？',
    category: 'mbti',
    options: [
      { id: 'fun-8-t', text: '先问问复仇对象是谁，有多强', scores: { mbti: { T: 2 } } },
      { id: 'fun-8-f', text: '老爷爷太可怜了，我帮你！', scores: { mbti: { F: 2 } } }
    ]
  },
  {
    id: 'fun-9',
    text: '你在鬼吹灯的世界里，发现了一个古墓。里面有无数宝贝，但也有无数粽子。这时你心里想的是？',
    category: 'bigFive',
    options: [
      { id: 'fun-9-high', text: '富贵险中求！宝贝我来了！', scores: { bigFive: { openness: 2, extraversion: 2 } } },
      { id: 'fun-9-low', text: '我们还是先从长计议吧...', scores: { bigFive: { neuroticism: 2, conscientiousness: 2 } } }
    ]
  },
  {
    id: 'fun-10',
    text: '你获得了一个系统，但它每天都要你完成一些奇葩任务，比如"对着一棵树说十分钟情话"。这时你会？',
    category: 'stress',
    options: [
      { id: 'fun-10-avoidance', text: '什么破系统，不要也罢', scores: { stress: { avoidance: 2 } } },
      { id: 'fun-10-problem', text: '为了奖励，我忍了！', scores: { stress: { problemFocused: 2 } } }
    ]
  },
  {
    id: 'fun-11',
    text: '你在西游记的世界里，孙悟空要教你七十二变。你最想变成什么？',
    category: 'webLiterature',
    options: [
      { id: 'fun-11-goldenFinger', text: '变成最厉害的妖怪，称霸一方', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'fun-11-hedonism', text: '变成一只小鸟，到处去玩', scores: { values: { hedonism: 2 } } }
    ]
  },
  {
    id: 'fun-12',
    text: '你发现自己其实是某个大佬的转世，但记忆被封印了。现在有一个机会可以恢复记忆，但恢复后可能会失去现在的朋友。这时你会？',
    category: 'values',
    options: [
      { id: 'fun-12-achievement', text: '恢复记忆！我要知道我是谁', scores: { values: { achievement: 2, power: 2 } } },
      { id: 'fun-12-benevolence', text: '现在的朋友更重要，就这样吧', scores: { values: { benevolence: 2 } } }
    ]
  }
];

export default funScenariosQuestions;
