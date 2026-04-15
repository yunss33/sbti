// 类型文学角色
import type { Character } from './index';

const genreCharacters: Character[] = [
  // 科幻 (3个)
  {
    id: 'genre-scifi-1',
    name: '哈利·波特',
    novel: '哈利·波特',
    author: 'J.K.罗琳',
    description: '大难不死的男孩，从麻瓜到魔法师，在魔法世界中成长和冒险。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Harry%20Potter%2C%20young%20wizard%2C%20magic%20world&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'ISFP',
      sbti: 'idealist',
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
      strengths: ['勇敢', '忠诚', '正义感', '重情义'],
      weaknesses: ['冲动', '固执', '有时鲁莽']
    }
  },
  {
    id: 'genre-scifi-2',
    name: '卢克·天行者',
    novel: '星球大战',
    author: '乔治·卢卡斯',
    description: '从农家少年到绝地武士，在银河中寻找希望和救赎。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Luke%20Skywalker%2C%20Jedi%20Knight%2C%20Star%20Wars&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'INFP',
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
      strengths: ['勇敢', '理想主义', '有同情心', '坚强'],
      weaknesses: ['冲动', '不够耐心', '有时过于理想化']
    }
  },
  {
    id: 'genre-scifi-3',
    name: '崔斯坦',
    novel: '摆渡人',
    author: '克莱儿·麦克福尔',
    description: '在生死之间的荒原上，守护和陪伴灵魂穿越的摆渡人。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ferryman%20guide%2C%20mysterious%20figure%2C%20wilderness&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'INFJ',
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
      strengths: ['温暖', '有责任感', '勇敢', '忠诚'],
      weaknesses: ['过于保护', '有时固执']
    }
  },
  // 奇幻 (3个)
  {
    id: 'genre-fantasy-1',
    name: '甘道夫',
    novel: '魔戒',
    author: 'J.R.R.托尔金',
    description: '睿智强大的巫师，引导和帮助中土世界的英雄们对抗黑暗。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Gandalf%20the%20Grey%2C%20wise%20wizard%2C%20Middle-earth&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'ENFJ',
      sbti: 'guardian',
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
      strengths: ['智慧', '勇敢', '善良', '有领导力'],
      weaknesses: ['有时神秘', '不够直接']
    }
  },
  {
    id: 'genre-fantasy-2',
    name: '莱戈拉斯',
    novel: '魔戒',
    author: 'J.R.R.托尔金',
    description: '精灵王子，敏捷优雅的弓箭手，与伙伴们共同冒险。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Legolas%20the%20Elf%2C%20elegant%20archer%2C%20forest&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'ISFP',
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
      }
    },
    personality: {
      strengths: ['敏捷', '优雅', '忠诚', '勇敢'],
      weaknesses: ['有时过于骄傲', '不够亲近']
    }
  },
  {
    id: 'genre-fantasy-3',
    name: '乔恩·雪诺',
    novel: '冰与火之歌',
    author: '乔治·R.R.马丁',
    description: '守夜人总司令，在权力的游戏中坚守荣誉和责任。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Jon%20Snow%2C%20Night%27s%20Watch%2C%20Game%20of%20Thrones&image_size=portrait_4_3',
    type: 'genre',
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
      }
    },
    personality: {
      strengths: ['荣誉', '责任感', '勇敢', '忠诚'],
      weaknesses: ['过于正直', '不够灵活', '有时悲观']
    }
  },
  // 悬疑 (2个)
  {
    id: 'genre-mystery-1',
    name: '东野圭吾笔下角色',
    novel: '白夜行',
    author: '东野圭吾',
    description: '在黑暗中相互依存的两个人，用自己的方式守护着彼此。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=mystery%20novel%20characters%2C%20dark%20atmosphere&image_size=portrait_4_3',
    type: 'genre',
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
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '有执行力', '观察力敏锐'],
      weaknesses: ['冷漠', '心机重', '缺乏安全感']
    }
  },
  {
    id: 'genre-mystery-2',
    name: '方木',
    novel: '心理罪',
    author: '雷米',
    description: '犯罪心理学天才，用智慧和勇气破解各种连环杀人案。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=criminal%20psychologist%2C%20investigator%2C%20crime%20scene&image_size=portrait_4_3',
    type: 'genre',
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
      strengths: ['智慧', '洞察力', '执着', '勇敢'],
      weaknesses: ['孤僻', '敏感', '容易自责']
    }
  },
  // 恐怖 (2个)
  {
    id: 'genre-horror-1',
    name: '温子仁电影主角',
    novel: '招魂',
    author: '小说改编',
    description: '勇敢面对超自然现象的调查者，用信念和勇气对抗黑暗力量。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=paranormal%20investigator%2C%20courageous%2C%20haunted%20house&image_size=portrait_4_3',
    type: 'genre',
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
      strengths: ['勇敢', '信仰', '同情心', '坚韧'],
      weaknesses: ['过于执着', '容易陷入危险']
    }
  },
  {
    id: 'genre-horror-2',
    name: '叶文洁',
    novel: '三体',
    author: '刘慈欣',
    description: '在绝望中打开潘多拉魔盒，改变人类命运的科学家。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Ye%20Wenjie%20from%20The%20Three-Body%20Problem%2C%20scientist&image_size=portrait_4_3',
    type: 'genre',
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
      }
    },
    personality: {
      strengths: ['智慧', '坚韧', '有信念', '行动力'],
      weaknesses: ['极端', '悲观', '对人类失望']
    }
  },
  // 爱情 (3个)
  {
    id: 'genre-romance-1',
    name: '何以琛',
    novel: '何以笙箫默',
    author: '顾漫',
    description: '深情专一的律师，七年等待只为一人。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=He%20Yichen%2C%20romantic%20lawyer%2C%20elegant%20man&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'INTJ',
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
      }
    },
    personality: {
      strengths: ['专一', '深情', '负责', '优秀'],
      weaknesses: ['冷漠', '不够表达', '固执']
    }
  },
  {
    id: 'genre-romance-2',
    name: '赵默笙',
    novel: '何以笙箫默',
    author: '顾漫',
    description: '温暖阳光的摄影师，对爱情执着而真诚。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Zhao%20Mosheng%2C%20sunny%20photographer%2C%20gentle%20woman&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'ENFP',
      sbti: 'idealist',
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
      strengths: ['温暖', '真诚', '阳光', '执着'],
      weaknesses: ['不够自信', '容易退缩', '敏感']
    }
  },
  {
    id: 'genre-romance-3',
    name: '肖奈',
    novel: '微微一笑很倾城',
    author: '顾漫',
    description: '完美学长，游戏大神，用智慧和温柔守护爱情。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Xiao%20Nai%2C%20perfect%20senior%2C%20game%20genius&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'INTJ',
      sbti: 'rational',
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
      strengths: ['智慧', '温柔', '专一', '有能力'],
      weaknesses: ['不够主动', '过于完美']
    }
  },
  // 冒险 (3个)
  {
    id: 'genre-adventure-1',
    name: '印第安纳·琼斯',
    novel: '夺宝奇兵',
    author: '电影改编',
    description: '勇敢的考古学家，在世界各地冒险寻找宝藏。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Indiana%20Jones%2C%20archaeologist%2C%20adventure&image_size=portrait_4_3',
    type: 'genre',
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
      strengths: ['勇敢', '机智', '适应能力强', '有魅力'],
      weaknesses: ['冲动', '鲁莽', '有时不负责任']
    }
  },
  {
    id: 'genre-adventure-2',
    name: '爱丽丝',
    novel: '爱丽丝梦游仙境',
    author: '刘易斯·卡罗尔',
    description: '充满好奇心的女孩，在奇幻世界中探索和成长。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Alice%20in%20Wonderland%2C%20curious%20girl&image_size=portrait_4_3',
    type: 'genre',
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
      strengths: ['好奇心', '勇敢', '想象力', '适应能力强'],
      weaknesses: ['容易分心', '不够专注', '有时胆怯']
    }
  },
  {
    id: 'genre-adventure-3',
    name: '彼得·潘',
    novel: '彼得·潘',
    author: '詹姆斯·巴里',
    description: '永远长不大的男孩，在梦幻岛上冒险。',
    image: 'https://trae-api-cn.mchost.guru/api/ide/v1/text_to_image?prompt=Peter%20Pan%2C%20neverland%2C%20eternal%20youth&image_size=portrait_4_3',
    type: 'genre',
    traits: {
      mbti: 'ESFP',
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
      strengths: ['勇敢', '乐观', '充满活力', '有想象力'],
      weaknesses: ['拒绝成长', '不负责任', '自我中心']
    }
  }
];

export default genreCharacters;