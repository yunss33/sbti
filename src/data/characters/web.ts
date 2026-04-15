// 网络文学角色
import type { Character } from './index';

const webCharacters: Character[] = [
  // 起点 (8个)
  {
    id: 'web-qidian-1',
    name: '萧炎',
    novel: '斗破苍穹',
    author: '天蚕土豆',
    description: '从废柴到强者的逆袭之路，拥有斗气修炼天赋和焚诀。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiao%20Yan%20from%20Battle%20Through%20the%20Heavens%2C%20wuxia%20style%2C%20young%20warrior&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 80
      }
    },
    personality: {
      strengths: ['坚韧', '勇敢', '重情义', '有责任感'],
      weaknesses: ['冲动', '固执', '有时过于自我']
    }
  },
  {
    id: 'web-qidian-9',
    name: '克莱恩·莫雷蒂',
    novel: '诡秘之主',
    author: '爱潜水的乌贼',
    description: '从现代穿越到蒸汽朋克世界，成为占卜家途径的非凡者，一步步晋升至序列0。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Klein%20Moretti%20from%20Lord%20of%20the%20Mysteries%2C%20steampunk%20style%2C%20mysterious%20figure&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'INTP',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 90,
        goldenFinger: 85,
        counterattack: 80,
        luck: 85
      }
    },
    personality: {
      strengths: ['智慧', '谨慎', '有责任感', '冷静'],
      weaknesses: ['有时过于谨慎', '容易自责', '孤独']
    }
  },
  {
    id: 'web-qidian-10',
    name: '方源',
    novel: '蛊真人',
    author: '蛊真人',
    description: '重生到蛊道世界，为求永生不择手段，成为蛊道尊者。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Fang%20Yuan%20from%20Gu%20Zhenren%2C%20mysterious%20cultivator%2C%20dark%20atmosphere&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 90,
        counterattack: 95,
        luck: 70
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '有谋略', '果断'],
      weaknesses: ['冷酷', '不择手段', '孤独']
    }
  },
  {
    id: 'web-qidian-11',
    name: '顾青山',
    novel: '诸界末日在线',
    author: '烟火成城',
    description: '游戏玩家穿越到末日世界，成为时间掌控者，在诸界中战斗。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gu%20Qingshan%20from%20Doomsday%20Online%2C%20time%20controller%2C%20apocalyptic%20warrior&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 85
      }
    },
    personality: {
      strengths: ['勇敢', '机智', '适应能力强', '重情义'],
      weaknesses: ['冲动', '有时鲁莽', '不够谨慎']
    }
  },
  {
    id: 'web-qidian-12',
    name: '唐三',
    novel: '斗罗大陆',
    author: '唐家三少',
    description: '唐门弟子穿越到斗罗大陆，用唐门绝学和武魂创造传奇。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Tang%20San%20from%20Soul%20Land%2C%20blue%20silver%20grass%20wielder&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 90,
        goldenFinger: 95,
        counterattack: 85,
        luck: 90
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '专一', '有责任感'],
      weaknesses: ['过于谨慎', '有时冷漠']
    }
  },
  {
    id: 'web-qidian-13',
    name: '韩立',
    novel: '凡人修仙传',
    author: '忘语',
    description: '普通山村小子，一步步修仙成道，成为仙界传说。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Han%20Li%20from%20A%20Record%20of%20a%20Mortal%27s%20Journey%20to%20Immortality%2C%20cautious%20cultivator&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'ISTJ',
      sbti: 'guardian',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 80,
        counterattack: 85,
        luck: 80
      }
    },
    personality: {
      strengths: ['谨慎', '坚韧', '有耐心', '不贪心'],
      weaknesses: ['过于谨慎', '不够果断', '孤僻']
    }
  },
  {
    id: 'web-qidian-14',
    name: '叶修',
    novel: '全职高手',
    author: '蝴蝶蓝',
    description: '荣耀网游第一人，从低谷重返巅峰，用热爱和技术创造传奇。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ye%20Xiu%20from%20The%20King%27s%20Avatar%2C%20esports%20legend&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'INTP',
      sbti: 'artist',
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
      },
      webLiteratureTraits: {
        growth: 85,
        goldenFinger: 90,
        counterattack: 95,
        luck: 85
      }
    },
    personality: {
      strengths: ['智慧', '执着', '热爱', '技术高超'],
      weaknesses: ['懒散', '不太表达', '不修边幅']
    }
  },
  {
    id: 'web-qidian-15',
    name: '陈平安',
    novel: '剑来',
    author: '烽火戏诸侯',
    description: '市井少年，一步步成为文圣弟子，行走在江湖与庙堂之间。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Chen%20Ping%27an%20from%20Jian%20Lai%2C%20scholar%20warrior&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'qidian',
    traits: {
      mbti: 'ISFJ',
      sbti: 'guardian',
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
      },
      webLiteratureTraits: {
        growth: 90,
        goldenFinger: 85,
        counterattack: 80,
        luck: 90
      }
    },
    personality: {
      strengths: ['善良', '有原则', '坚韧', '重情义'],
      weaknesses: ['过于执着原则', '有时不够灵活']
    }
  },
  // 番茄 (8个)
  {
    id: 'web-fanqie-1',
    name: '齐夏',
    novel: '我在惊悚游戏里封神',
    author: '壶鱼辣椒',
    description: '进入惊悚游戏世界，凭借智慧和勇气成为游戏之神。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qi%20Xia%20from%20Thriller%20Game%20God%2C%20mysterious%20figure%2C%20thriller%20atmosphere&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 90,
        counterattack: 95,
        luck: 85
      }
    },
    personality: {
      strengths: ['智慧', '勇敢', '冷静', '有谋略'],
      weaknesses: ['过于理性', '有时冷漠', '孤独']
    }
  },
  {
    id: 'web-fanqie-2',
    name: '林七夜',
    novel: '我有一座恐怖屋',
    author: '我会修空调',
    description: '经营恐怖屋，与各种灵异事件打交道，逐渐揭开背后的真相。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Lin%20Qiye%20from%20My%20Haunted%20House%2C%20ghost%20hunter%2C%20mysterious%20atmosphere&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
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
      },
      webLiteratureTraits: {
        growth: 90,
        goldenFinger: 85,
        counterattack: 90,
        luck: 80
      }
    },
    personality: {
      strengths: ['勇敢', '机智', '适应能力强', '重情义'],
      weaknesses: ['冲动', '有时鲁莽', '不够谨慎']
    }
  },
  {
    id: 'web-fanqie-3',
    name: '苏晓',
    novel: '轮回乐园',
    author: '那一只蚊子',
    description: '穿梭于各个世界，完成任务，不断变强的独行侠。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Su%20Xiao%20from%20Reincarnation%20Paradise%2C%20solo%20warrior%2C%20multiverse%20traveler&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 75
      }
    },
    personality: {
      strengths: ['冷静', '果断', '实力强', '有策略'],
      weaknesses: ['孤独', '冷漠', '缺乏情感表达']
    }
  },
  {
    id: 'web-fanqie-4',
    name: '秦牧',
    novel: '牧神记',
    author: '宅猪',
    description: '从残疾少年到牧神，在大墟中成长，揭开世界的真相。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Qin%20Mu%20from%20Shepherd%20God%2C%20disabled%20boy%20turning%20into%20god&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 90,
        counterattack: 95,
        luck: 85
      }
    },
    personality: {
      strengths: ['坚韧', '勇敢', '智慧', '有责任感'],
      weaknesses: ['冲动', '固执', '有时过于自我']
    }
  },
  {
    id: 'web-fanqie-5',
    name: '罗峰',
    novel: '吞噬星空',
    author: '我吃西红柿',
    description: '从地球武者到宇宙强者，不断突破自我，保护人类。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luo%20Feng%20from%20Stellar%20Transformations%2C%20cosmic%20warrior%2C%20strong%20and%20brave&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 85
      }
    },
    personality: {
      strengths: ['勇敢', '坚韧', '有责任感', '重情义'],
      weaknesses: ['冲动', '有时鲁莽', '不够谨慎']
    }
  },
  {
    id: 'web-fanqie-6',
    name: '纪宁',
    novel: '莽荒纪',
    author: '我吃西红柿',
    description: '从纪氏部落的少年成长为混沌宇宙的掌控者。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ji%20Ning%20from%20Desolate%20Era%2C%20ancient%20warrior%2C%20cosmic%20ruler&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 85
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '有责任感', '重情义'],
      weaknesses: ['过于理性', '有时冷漠', '孤独']
    }
  },
  {
    id: 'web-fanqie-7',
    name: '叶默',
    novel: '最强弃少',
    author: '鹅是老五',
    description: '被家族抛弃的少爷，意外获得传承，一步步成为强者。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ye%20Mo%20from%20Strongest%20Discarded%20Young%20Master%2C%20rising%20from%20adversity&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 90,
        counterattack: 95,
        luck: 80
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '有谋略', '重情义'],
      weaknesses: ['过于理性', '有时冷漠', '孤独']
    }
  },
  {
    id: 'web-fanqie-8',
    name: '萧晨',
    novel: '长生界',
    author: '辰东',
    description: '从人间界到长生界，不断战斗，寻找自己的身世和使命。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiao%20Chen%20from%20Longevity%20World%2C%20martial%20artist%2C%20quest%20for%20identity&image_size=portrait_4_3',
    type: 'web',
    webPlatform: 'fanqie',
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
      },
      webLiteratureTraits: {
        growth: 95,
        goldenFinger: 85,
        counterattack: 90,
        luck: 80
      }
    },
    personality: {
      strengths: ['勇敢', '坚韧', '重情义', '有责任感'],
      weaknesses: ['冲动', '有时鲁莽', '不够谨慎']
    }
  }
];

export default webCharacters;