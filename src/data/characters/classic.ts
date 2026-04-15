// 经典文学角色
import type { Character } from './index';

const classicCharacters: Character[] = [
  {
    id: 'classic-1',
    name: '伊丽莎白·贝内特',
    novel: '傲慢与偏见',
    author: '简·奥斯汀',
    description: '聪明、独立、有主见的女性，追求真爱的同时保持自己的尊严和价值观。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Elizabeth%20Bennet%20from%20Pride%20and%20Prejudice%2C%20classic%20literature%20style%2C%20elegant%20woman&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'ENFP',
      sbti: 'idealist',
      horoscope: {
        sun: 'Libra',
        moon: 'Aquarius',
        ascendant: 'Gemini',
        element: 'air'
      },
      bigFive: {
        openness: 0.8,
        conscientiousness: 0.6,
        extraversion: 0.7,
        agreeableness: 0.6,
        neuroticism: 0.4
      },
      enneagram: 7,
      disk: 'I',
      gallup: 'Communication',
      values: {
        achievement: 0.7,
        benevolence: 0.8,
        tradition: 0.4,
        hedonism: 0.6,
        power: 0.3,
        universalism: 0.9
      },
      behavior: {
        proactive: 0.6,
        reactive: 0.4,
        adaptable: 0.8,
        persistent: 0.7
      },
      stress: {
        problemFocused: 0.5,
        emotionFocused: 0.6,
        avoidance: 0.2
      },
      social: {
        leadership: 0.5,
        collaboration: 0.7,
        independence: 0.6,
        sociability: 0.8
      }
    },
    personality: {
      strengths: ['聪明', '独立', '有主见', '正义感'],
      weaknesses: ['固执', '偏见', '过于理想主义']
    }
  },
  {
    id: 'classic-2',
    name: '罗辑',
    novel: '三体',
    author: '刘慈欣',
    description: '冷静、理性的学者，被选为面壁者，承担起拯救人类的重任。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Logician%20from%20The%20Three-Body%20Problem%2C%20sci-fi%20style%2C%20thoughtful%20man&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
      horoscope: {
        sun: 'Taurus',
        moon: 'Virgo',
        ascendant: 'Capricorn',
        element: 'earth'
      },
      bigFive: {
        openness: 0.5,
        conscientiousness: 0.9,
        extraversion: 0.4,
        agreeableness: 0.7,
        neuroticism: 0.3
      },
      enneagram: 1,
      disk: 'C',
      gallup: 'Responsibility',
      values: {
        achievement: 0.7,
        benevolence: 0.6,
        tradition: 0.8,
        hedonism: 0.4,
        power: 0.5,
        universalism: 0.6
      },
      behavior: {
        proactive: 0.6,
        reactive: 0.4,
        adaptable: 0.5,
        persistent: 0.9
      },
      stress: {
        problemFocused: 0.7,
        emotionFocused: 0.3,
        avoidance: 0.2
      },
      social: {
        leadership: 0.6,
        collaboration: 0.8,
        independence: 0.5,
        sociability: 0.4
      }
    },
    personality: {
      strengths: ['理性', '智慧', '冷静', '责任感'],
      weaknesses: ['孤独', '冷漠', '过于理性']
    }
  },
  {
    id: 'classic-3',
    name: '林黛玉',
    novel: '红楼梦',
    author: '曹雪芹',
    description: '敏感多思、才华横溢的女子，对爱情和生命有着深刻的追求。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lin%20Daiyu%20from%20Dream%20of%20the%20Red%20Chamber%2C%20classical%20Chinese%20beauty&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'INFP',
      sbti: 'artist',
      horoscope: {
        sun: 'Pisces',
        moon: 'Cancer',
        ascendant: 'Scorpio',
        element: 'water'
      },
      bigFive: {
        openness: 0.8,
        conscientiousness: 0.6,
        extraversion: 0.5,
        agreeableness: 0.8,
        neuroticism: 0.6
      },
      enneagram: 4,
      disk: 'S',
      gallup: 'Empathy',
      values: {
        achievement: 0.6,
        benevolence: 0.9,
        tradition: 0.5,
        hedonism: 0.5,
        power: 0.3,
        universalism: 0.8
      },
      behavior: {
        proactive: 0.5,
        reactive: 0.6,
        adaptable: 0.7,
        persistent: 0.6
      },
      stress: {
        problemFocused: 0.4,
        emotionFocused: 0.7,
        avoidance: 0.3
      },
      social: {
        leadership: 0.4,
        collaboration: 0.9,
        independence: 0.5,
        sociability: 0.6
      }
    },
    personality: {
      strengths: ['才华横溢', '敏感细腻', '真诚', '追求完美'],
      weaknesses: ['多愁善感', '敏感多疑', '过于理想化']
    }
  },
  {
    id: 'classic-4',
    name: '孙悟空',
    novel: '西游记',
    author: '吴承恩',
    description: '神通广大、叛逆不羁的齐天大圣，从大闹天宫到西天取经的成长历程。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sun%20Wukong%20the%20Monkey%20King%2C%20Chinese%20mythology&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'ESTP',
      sbti: 'artist',
      horoscope: {
        sun: 'Aries',
        moon: 'Leo',
        ascendant: 'Sagittarius',
        element: 'fire'
      },
      bigFive: {
        openness: 0.7,
        conscientiousness: 0.5,
        extraversion: 0.9,
        agreeableness: 0.5,
        neuroticism: 0.3
      },
      enneagram: 8,
      disk: 'D',
      gallup: 'Leadership',
      values: {
        achievement: 0.9,
        benevolence: 0.6,
        tradition: 0.3,
        hedonism: 0.7,
        power: 0.8,
        universalism: 0.5
      },
      behavior: {
        proactive: 0.9,
        reactive: 0.3,
        adaptable: 0.6,
        persistent: 0.8
      },
      stress: {
        problemFocused: 0.8,
        emotionFocused: 0.4,
        avoidance: 0.1
      },
      social: {
        leadership: 0.9,
        collaboration: 0.5,
        independence: 0.8,
        sociability: 0.9
      }
    },
    personality: {
      strengths: ['勇敢', '机智', '神通广大', '重情义'],
      weaknesses: ['叛逆', '急躁', '好胜心强']
    }
  },
  {
    id: 'classic-5',
    name: '冉·阿让',
    novel: '悲惨世界',
    author: '雨果',
    description: '从苦役犯到仁爱的化身，用爱和宽容救赎自己和他人。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jean%20Valjean%20from%20Les%20Miserables%2C%20compassionate%20man&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'ENFJ',
      sbti: 'guardian',
      horoscope: {
        sun: 'Pisces',
        moon: 'Cancer',
        ascendant: 'Scorpio',
        element: 'water'
      },
      bigFive: {
        openness: 0.8,
        conscientiousness: 0.6,
        extraversion: 0.5,
        agreeableness: 0.8,
        neuroticism: 0.6
      },
      enneagram: 4,
      disk: 'S',
      gallup: 'Empathy',
      values: {
        achievement: 0.6,
        benevolence: 0.9,
        tradition: 0.5,
        hedonism: 0.5,
        power: 0.3,
        universalism: 0.8
      },
      behavior: {
        proactive: 0.5,
        reactive: 0.6,
        adaptable: 0.7,
        persistent: 0.6
      },
      stress: {
        problemFocused: 0.4,
        emotionFocused: 0.7,
        avoidance: 0.3
      },
      social: {
        leadership: 0.4,
        collaboration: 0.9,
        independence: 0.5,
        sociability: 0.6
      }
    },
    personality: {
      strengths: ['仁慈', '坚强', '宽容', '有责任感'],
      weaknesses: ['过于自责', '自我牺牲']
    }
  },
  {
    id: 'classic-6',
    name: '福尔摩斯',
    novel: '福尔摩斯探案集',
    author: '柯南·道尔',
    description: '冷静理性、逻辑严密的侦探，用推理破解各种离奇案件。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Sherlock%20Holmes%2C%20brilliant%20detective%2C%20Victorian%20era&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'INTP',
      sbti: 'rational',
      horoscope: {
        sun: 'Taurus',
        moon: 'Virgo',
        ascendant: 'Capricorn',
        element: 'earth'
      },
      bigFive: {
        openness: 0.5,
        conscientiousness: 0.9,
        extraversion: 0.4,
        agreeableness: 0.7,
        neuroticism: 0.3
      },
      enneagram: 1,
      disk: 'C',
      gallup: 'Responsibility',
      values: {
        achievement: 0.7,
        benevolence: 0.6,
        tradition: 0.8,
        hedonism: 0.4,
        power: 0.5,
        universalism: 0.6
      },
      behavior: {
        proactive: 0.6,
        reactive: 0.4,
        adaptable: 0.5,
        persistent: 0.9
      },
      stress: {
        problemFocused: 0.7,
        emotionFocused: 0.3,
        avoidance: 0.2
      },
      social: {
        leadership: 0.6,
        collaboration: 0.8,
        independence: 0.5,
        sociability: 0.4
      }
    },
    personality: {
      strengths: ['逻辑严密', '观察力敏锐', '冷静', '智慧'],
      weaknesses: ['孤僻', '冷漠', '缺乏社交技巧']
    }
  },
  {
    id: 'classic-7',
    name: '斯嘉丽·奥哈拉',
    novel: '飘',
    author: '玛格丽特·米切尔',
    description: '坚韧不拔、敢爱敢恨的女性，在乱世中生存和奋斗。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Scarlett%20O%27Hara%20from%20Gone%20with%20the%20Wind%2C%20Southern%20belle&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'ISFP',
      sbti: 'artist',
      horoscope: {
        sun: 'Aries',
        moon: 'Leo',
        ascendant: 'Sagittarius',
        element: 'fire'
      },
      bigFive: {
        openness: 0.7,
        conscientiousness: 0.5,
        extraversion: 0.9,
        agreeableness: 0.5,
        neuroticism: 0.3
      },
      enneagram: 8,
      disk: 'D',
      gallup: 'Leadership',
      values: {
        achievement: 0.9,
        benevolence: 0.6,
        tradition: 0.3,
        hedonism: 0.7,
        power: 0.8,
        universalism: 0.5
      },
      behavior: {
        proactive: 0.9,
        reactive: 0.3,
        adaptable: 0.6,
        persistent: 0.8
      },
      stress: {
        problemFocused: 0.8,
        emotionFocused: 0.4,
        avoidance: 0.1
      },
      social: {
        leadership: 0.9,
        collaboration: 0.5,
        independence: 0.8,
        sociability: 0.9
      }
    },
    personality: {
      strengths: ['坚韧', '勇敢', '适应能力强', '有魄力'],
      weaknesses: ['自私', '固执', '盲目执着']
    }
  },
  {
    id: 'classic-8',
    name: '圣地亚哥',
    novel: '老人与海',
    author: '海明威',
    description: '孤独坚韧的渔夫，在与大海和大鱼的搏斗中展现人性的尊严。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Santiago%20from%20The%20Old%20Man%20and%20the%20Sea%2C%20old%20fisherman&image_size=portrait_4_3',
    type: 'classic',
    traits: {
      mbti: 'ISTP',
      sbti: 'guardian',
      horoscope: {
        sun: 'Pisces',
        moon: 'Cancer',
        ascendant: 'Scorpio',
        element: 'water'
      },
      bigFive: {
        openness: 0.8,
        conscientiousness: 0.6,
        extraversion: 0.5,
        agreeableness: 0.8,
        neuroticism: 0.6
      },
      enneagram: 4,
      disk: 'S',
      gallup: 'Empathy',
      values: {
        achievement: 0.6,
        benevolence: 0.9,
        tradition: 0.5,
        hedonism: 0.5,
        power: 0.3,
        universalism: 0.8
      },
      behavior: {
        proactive: 0.5,
        reactive: 0.6,
        adaptable: 0.7,
        persistent: 0.6
      },
      stress: {
        problemFocused: 0.4,
        emotionFocused: 0.7,
        avoidance: 0.3
      },
      social: {
        leadership: 0.4,
        collaboration: 0.9,
        independence: 0.5,
        sociability: 0.6
      }
    },
    personality: {
      strengths: ['坚韧', '勇敢', '耐力', '尊严'],
      weaknesses: ['固执', '孤独', '不服输']
    }
  }
];

export default classicCharacters;