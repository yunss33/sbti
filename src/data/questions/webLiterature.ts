// 网络文学特质相关问题 - 系列化风格
import type { Question } from './index';

const webLiteratureQuestions: Question[] = [
  {
    id: 'web-1',
    text: '你穿越到了一个充满机遇的世界，成为了一个普通的少年。你希望自己的成长路径是？',
    category: 'webLiterature',
    options: [
      { id: 'web-1-growth', text: '通过不断努力和修炼，逐渐变强', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-1-goldenFinger', text: '拥有强大的金手指（前世记忆、特殊体质等）', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-1-counterattack', text: '从底层逆袭成为巅峰', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-1-luck', text: '运气超好，总能遇到奇遇', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-2',
    text: '你开始了自己的冒险，遇到了第一个挑战——一个强大的敌人挡住了你的去路。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-2-growth', text: '努力战斗，从失败中学习', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-2-goldenFinger', text: '使用特殊能力，轻松击败敌人', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-2-counterattack', text: '虽然实力弱，但凭借智慧战胜敌人', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-2-luck', text: '关键时刻，有贵人相助', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-3',
    text: '你在冒险中获得了第一个重要的机遇——传说中的宝藏。但要得到它，你需要面对重重困难。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-3-growth', text: '通过自己的努力，一步步解开谜题', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-3-goldenFinger', text: '利用特殊能力，直接破解机关', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-3-counterattack', text: '从不起眼的小人物变成宝藏的主人', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-3-luck', text: '误打误撞，意外获得宝藏', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-4',
    text: '你在一个修炼宗门中，发现宗门高层有人勾结外敌，想要颠覆宗门。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-4-growth', text: '收集证据，提升实力，等待合适的时机', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-4-goldenFinger', text: '利用自己的特殊能力，直接揭露阴谋', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-4-counterattack', text: '从一个普通弟子开始，一步步瓦解敌人的阴谋', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-4-luck', text: '恰好遇到一位前辈，帮你解决了危机', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-5',
    text: '你要参加一个大陆级别的天才大比，对手都是各宗门的天才。你会如何准备？',
    category: 'webLiterature',
    options: [
      { id: 'web-5-growth', text: '日夜修炼，提升自己的实力', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-5-goldenFinger', text: '利用自己的特殊能力，开发新的招式', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-5-counterattack', text: '研究对手的弱点，制定针对性的战术', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-5-luck', text: '相信自己的运气，临场发挥', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-6',
    text: '你在大比中遇到了一个比你强很多的对手，他羞辱了你，说你不配参加大比。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-6-growth', text: '把羞辱化为动力，更加努力修炼', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-6-goldenFinger', text: '使用隐藏的实力，当场反击', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-6-counterattack', text: '现在打不过，但总有一天会超越他', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-6-luck', text: '会有前辈来帮你讨回公道', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-7',
    text: '你发现了一个神秘的遗迹，里面有强大的传承，但也有致命的危险。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-7-growth', text: '做好充分准备，一步步探索', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-7-goldenFinger', text: '利用自己的特殊能力，避开危险', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-7-counterattack', text: '在危险中寻找机会，化险为夷', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-7-luck', text: '相信自己的运气，直接进去', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-8',
    text: '你获得了传承，实力大增，但传承的守护者告诉你，传承有一个诅咒。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-8-growth', text: '接受诅咒，通过修炼来化解', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-8-goldenFinger', text: '利用自己的特殊能力，破解诅咒', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-8-counterattack', text: '把诅咒变成自己的力量', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-8-luck', text: '会有人来帮你解除诅咒', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-9',
    text: '大陆面临危机，有一个强大的敌人要毁灭整个世界。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-9-growth', text: '努力修炼，提升实力，准备迎战', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-9-goldenFinger', text: '利用自己的特殊能力，寻找敌人的弱点', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-9-counterattack', text: '从一个小人物成长为拯救世界的英雄', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-9-luck', text: '相信会有奇迹发生，一切都会好起来', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-10',
    text: '你在战斗中遇到了一个和你有相似经历的敌人，他邀请你一起统治世界。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-10-growth', text: '拒绝他，坚持自己的道路', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-10-goldenFinger', text: '假装同意，寻找机会阻止他', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-10-counterattack', text: '用自己的方式说服他改变主意', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-10-luck', text: '会有第三方来解决这个问题', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-11',
    text: '你终于击败了敌人，拯救了世界。但你发现自己付出了沉重的代价。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-11-growth', text: '接受代价，继续自己的修炼之路', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-11-goldenFinger', text: '利用自己的特殊能力，恢复损失', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-11-counterattack', text: '把代价转化为新的力量', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-11-luck', text: '会有奇迹发生，让你恢复', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  },
  {
    id: 'web-12',
    text: '你成为了世界最强者，站在了巅峰。但你发现巅峰之上还有更高的境界。你会？',
    category: 'webLiterature',
    options: [
      { id: 'web-12-growth', text: '继续修炼，追求更高的境界', scores: { webLiteratureTraits: { growth: 2 } } },
      { id: 'web-12-goldenFinger', text: '利用自己的特殊能力，探索更高的境界', scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { id: 'web-12-counterattack', text: '从巅峰开始，再次踏上新的征程', scores: { webLiteratureTraits: { counterattack: 2 } } },
      { id: 'web-12-luck', text: '相信会有新的奇遇在等着自己', scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  }
];

export default webLiteratureQuestions;
