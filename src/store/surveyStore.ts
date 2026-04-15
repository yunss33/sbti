import { create } from 'zustand';
import questions from '../data/questions';
import characters from '../data/characters';

// Fisher-Yates shuffle algorithm
function shuffleArray<T>(array: T[]): T[] {
  const shuffled = [...array];
  for (let i = shuffled.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [shuffled[i], shuffled[j]] = [shuffled[j], shuffled[i]];
  }
  return shuffled;
}

// 生成随机问题序列
function generateRandomQuestions() {
  // 按分类分组问题
  const questionsByCategory: Record<string, any[]> = {};
  questions.forEach(q => {
    if (!questionsByCategory[q.category]) {
      questionsByCategory[q.category] = [];
    }
    questionsByCategory[q.category].push(q);
  });

  // 从每个分类中随机选择问题
  const selectedQuestions: any[] = [];
  Object.values(questionsByCategory).forEach(categoryQuestions => {
    const shuffled = shuffleArray(categoryQuestions);
    // 从每个分类选择至少3个问题
    selectedQuestions.push(...shuffled.slice(0, Math.max(3, Math.floor(Math.random() * 4) + 3)));
  });

  // 再次打乱所有问题顺序
  return shuffleArray(selectedQuestions);
}

// 生成用户性格特征向量
function generateVector(scores: any): number[] {
  const vector: number[] = [];
  
  // MBTI (16个维度)
  vector.push(scores.mbti.E - scores.mbti.I);
  vector.push(scores.mbti.S - scores.mbti.N);
  vector.push(scores.mbti.T - scores.mbti.F);
  vector.push(scores.mbti.J - scores.mbti.P);
  vector.push(scores.mbti.Ni - scores.mbti.Ne);
  vector.push(scores.mbti.Si - scores.mbti.Se);
  vector.push(scores.mbti.Ti - scores.mbti.Te);
  vector.push(scores.mbti.Fi - scores.mbti.Fe);
  
  // 大五人格 (5个维度)
  vector.push(scores.bigFive.openness / 5);
  vector.push(scores.bigFive.conscientiousness / 5);
  vector.push(scores.bigFive.extraversion / 5);
  vector.push(scores.bigFive.agreeableness / 5);
  vector.push(scores.bigFive.neuroticism / 5);
  
  // 九型人格 (1个维度)
  vector.push(scores.enneagram / 9);
  
  // 价值观 (6个维度)
  vector.push(scores.values.achievement / 5);
  vector.push(scores.values.benevolence / 5);
  vector.push(scores.values.tradition / 5);
  vector.push(scores.values.hedonism / 5);
  vector.push(scores.values.power / 5);
  vector.push(scores.values.universalism / 5);
  
  // 行为模式 (4个维度)
  vector.push(scores.behavior.proactive / 5);
  vector.push(scores.behavior.reactive / 5);
  vector.push(scores.behavior.adaptable / 5);
  vector.push(scores.behavior.persistent / 5);
  
  // 应对压力方式 (3个维度)
  vector.push(scores.stress.problemFocused / 5);
  vector.push(scores.stress.emotionFocused / 5);
  vector.push(scores.stress.avoidance / 5);
  
  // 社交风格 (4个维度)
  vector.push(scores.social.leadership / 5);
  vector.push(scores.social.collaboration / 5);
  vector.push(scores.social.independence / 5);
  vector.push(scores.social.sociability / 5);
  
  // 网络文学特质 (4个维度)
  vector.push(scores.webLiteratureTraits.growth / 5);
  vector.push(scores.webLiteratureTraits.goldenFinger / 5);
  vector.push(scores.webLiteratureTraits.counterattack / 5);
  vector.push(scores.webLiteratureTraits.luck / 5);
  
  return vector;
}

// 生成角色性格特征向量
function generateCharacterVector(character: any): number[] {
  const vector: number[] = [];
  
  // MBTI (16个维度)
  const mbti = character.traits.mbti;
  vector.push(mbti.includes('E') ? 1 : -1);
  vector.push(mbti.includes('S') ? 1 : -1);
  vector.push(mbti.includes('T') ? 1 : -1);
  vector.push(mbti.includes('J') ? 1 : -1);
  // 认知功能默认值
  vector.push(0); // Ni
  vector.push(0); // Ne
  vector.push(0); // Si
  vector.push(0); // Se
  vector.push(0); // Ti
  vector.push(0); // Te
  vector.push(0); // Fi
  vector.push(0); // Fe
  
  // 大五人格 (5个维度)
  if (character.traits.bigFive) {
    vector.push(character.traits.bigFive.openness);
    vector.push(character.traits.bigFive.conscientiousness);
    vector.push(character.traits.bigFive.extraversion);
    vector.push(character.traits.bigFive.agreeableness);
    vector.push(character.traits.bigFive.neuroticism);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  // 九型人格 (1个维度)
  vector.push(character.traits.enneagram ? character.traits.enneagram / 9 : 0.5);
  
  // 价值观 (6个维度)
  if (character.traits.values) {
    vector.push(character.traits.values.achievement);
    vector.push(character.traits.values.benevolence);
    vector.push(character.traits.values.tradition);
    vector.push(character.traits.values.hedonism);
    vector.push(character.traits.values.power);
    vector.push(character.traits.values.universalism);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  // 行为模式 (4个维度)
  if (character.traits.behavior) {
    vector.push(character.traits.behavior.proactive);
    vector.push(character.traits.behavior.reactive);
    vector.push(character.traits.behavior.adaptable);
    vector.push(character.traits.behavior.persistent);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  // 应对压力方式 (3个维度)
  if (character.traits.stress) {
    vector.push(character.traits.stress.problemFocused);
    vector.push(character.traits.stress.emotionFocused);
    vector.push(character.traits.stress.avoidance);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  // 社交风格 (4个维度)
  if (character.traits.social) {
    vector.push(character.traits.social.leadership);
    vector.push(character.traits.social.collaboration);
    vector.push(character.traits.social.independence);
    vector.push(character.traits.social.sociability);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  // 网络文学特质 (4个维度)
  if (character.traits.webLiteratureTraits) {
    vector.push(character.traits.webLiteratureTraits.growth / 100);
    vector.push(character.traits.webLiteratureTraits.goldenFinger / 100);
    vector.push(character.traits.webLiteratureTraits.counterattack / 100);
    vector.push(character.traits.webLiteratureTraits.luck / 100);
  } else {
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
    vector.push(0.5);
  }
  
  return vector;
}

// 计算余弦相似度
function calculateCosineSimilarity(vec1: number[], vec2: number[]): number {
  const dotProduct = vec1.reduce((acc, val, idx) => acc + val * vec2[idx], 0);
  const magnitude1 = Math.sqrt(vec1.reduce((acc, val) => acc + val * val, 0));
  const magnitude2 = Math.sqrt(vec2.reduce((acc, val) => acc + val * val, 0));
  
  if (magnitude1 === 0 || magnitude2 === 0) {
    return 0;
  }
  
  return dotProduct / (magnitude1 * magnitude2);
}

interface SurveyState {
  // 问卷状态
  currentQuestionIndex: number;
  answers: Record<string, string>;
  isComplete: boolean;
  shuffledQuestions: any[];
  result: {
    matchedCharacter: any;
    similarity: number;
    breakdown: {
      mbti: number;
      sbti: number;
      horoscope: number;
      bigFive: number;
      enneagram: number;
      disk: number;
      gallup: number;
      values: number;
      behavior: number;
      stress: number;
      social: number;
      webLiteratureTraits: number;
    };
  } | null;

  // 操作方法
  nextQuestion: () => void;
  prevQuestion: () => void;
  selectOption: (questionId: string, optionId: string) => void;
  calculateResult: () => void;
  resetSurvey: () => void;
}

const useSurveyStore = create<SurveyState>((set, get) => ({
  // 初始状态
  currentQuestionIndex: 0,
  answers: {},
  isComplete: false,
  shuffledQuestions: generateRandomQuestions(),
  result: null,

  // 操作方法
  nextQuestion: () => {
    const { currentQuestionIndex, shuffledQuestions } = get();
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      set({ currentQuestionIndex: currentQuestionIndex + 1 });
    }
  },

  prevQuestion: () => {
    const { currentQuestionIndex } = get();
    if (currentQuestionIndex > 0) {
      set({ currentQuestionIndex: currentQuestionIndex - 1 });
    }
  },

  selectOption: (questionId: string, optionId: string) => {
    const { answers } = get();
    set({ answers: { ...answers, [questionId]: optionId } });
  },

  calculateResult: () => {
    const { answers } = get();
    
    // 计算得分
    const scores = {
      mbti: {
        E: 0, I: 0,
        S: 0, N: 0,
        T: 0, F: 0,
        J: 0, P: 0,
        // 认知功能
        Ni: 0, Ne: 0,
        Si: 0, Se: 0,
        Ti: 0, Te: 0,
        Fi: 0, Fe: 0
      },
      horoscope: {
        sun: '',
        moon: '',
        ascendant: '',
        element: ''
      },
      sbti: '',
      bigFive: {
        openness: 0,
        conscientiousness: 0,
        extraversion: 0,
        agreeableness: 0,
        neuroticism: 0
      },
      enneagram: 0,
      disk: '',
      gallup: '',
      values: {
        achievement: 0,
        benevolence: 0,
        tradition: 0,
        hedonism: 0,
        power: 0,
        universalism: 0
      },
      behavior: {
        proactive: 0,
        reactive: 0,
        adaptable: 0,
        persistent: 0
      },
      stress: {
        problemFocused: 0,
        emotionFocused: 0,
        avoidance: 0
      },
      social: {
        leadership: 0,
        collaboration: 0,
        independence: 0,
        sociability: 0
      },
      webLiteratureTraits: {
        growth: 0,
        goldenFinger: 0,
        counterattack: 0,
        luck: 0
      }
    };

    // 统计得分
    Object.entries(answers).forEach(([questionId, optionId]) => {
      const question = questions.find(q => q.id === questionId);
      const option = question?.options.find(o => o.id === optionId);
      
      if (option?.scores) {
        // MBTI得分
        if (option.scores.mbti) {
          Object.entries(option.scores.mbti).forEach(([key, value]) => {
            if (value) {
              scores.mbti[key as keyof typeof scores.mbti] += value;
            }
          });
        }
        
        // 星座得分
        if (option.scores.horoscope) {
          Object.entries(option.scores.horoscope).forEach(([key, value]) => {
            if (value) {
              scores.horoscope[key as keyof typeof scores.horoscope] = value;
            }
          });
        }
        
        // SBTI得分
        if (option.scores.sbti) {
          scores.sbti = option.scores.sbti;
        }
        
        // 大五人格得分
        if (option.scores.bigFive) {
          Object.entries(option.scores.bigFive).forEach(([key, value]) => {
            if (value) {
              scores.bigFive[key as keyof typeof scores.bigFive] += value;
            }
          });
        }
        
        // 九型人格得分
        if (option.scores.enneagram) {
          scores.enneagram = option.scores.enneagram;
        }
        
        // DISK得分
        if (option.scores.disk) {
          scores.disk = option.scores.disk;
        }
        
        // 盖洛普优势得分
        if (option.scores.gallup) {
          scores.gallup = option.scores.gallup;
        }
        
        // 价值观得分
        if (option.scores.values) {
          Object.entries(option.scores.values).forEach(([key, value]) => {
            if (value) {
              scores.values[key as keyof typeof scores.values] += value;
            }
          });
        }
        
        // 行为模式得分
        if (option.scores.behavior) {
          Object.entries(option.scores.behavior).forEach(([key, value]) => {
            if (value) {
              scores.behavior[key as keyof typeof scores.behavior] += value;
            }
          });
        }
        
        // 应对压力方式得分
        if (option.scores.stress) {
          Object.entries(option.scores.stress).forEach(([key, value]) => {
            if (value) {
              scores.stress[key as keyof typeof scores.stress] += value;
            }
          });
        }
        
        // 社交风格得分
        if (option.scores.social) {
          Object.entries(option.scores.social).forEach(([key, value]) => {
            if (value) {
              scores.social[key as keyof typeof scores.social] += value;
            }
          });
        }
        
        // 网络文学特质得分
        if (option.scores.webLiteratureTraits) {
          Object.entries(option.scores.webLiteratureTraits).forEach(([key, value]) => {
            if (value) {
              scores.webLiteratureTraits[key as keyof typeof scores.webLiteratureTraits] += value;
            }
          });
        }
      }
    });

    // 计算MBTI类型
    let mbtiType = '';
    mbtiType += scores.mbti.E > scores.mbti.I ? 'E' : 'I';
    mbtiType += scores.mbti.S > scores.mbti.N ? 'S' : 'N';
    mbtiType += scores.mbti.T > scores.mbti.F ? 'T' : 'F';
    mbtiType += scores.mbti.J > scores.mbti.P ? 'J' : 'P';

    // 将用户性格特征转换为向量
    const userVector = generateVector(scores);

    // 匹配主角
    let bestMatch = null;
    let highestSimilarity = 0;

    characters.forEach(character => {
      // 将角色性格特征转换为向量
      const characterVector = generateCharacterVector(character);
      
      // 计算余弦相似度
      const similarity = calculateCosineSimilarity(userVector, characterVector);
      
      if (similarity > highestSimilarity) {
        highestSimilarity = similarity;
        bestMatch = character;
      }
    });

    // 设置结果
    set({
      isComplete: true,
      result: {
        matchedCharacter: bestMatch,
        similarity: highestSimilarity * 100,
        breakdown: {
          mbti: 10,
          sbti: 5,
          horoscope: 8,
          bigFive: 10,
          enneagram: 5,
          disk: 5,
          gallup: 3,
          values: 6,
          behavior: 4,
          stress: 3,
          social: 4,
          webLiteratureTraits: 10
        }
      }
    });
  },

  resetSurvey: () => {
    set({
      currentQuestionIndex: 0,
      answers: {},
      isComplete: false,
      shuffledQuestions: generateRandomQuestions(),
      result: null
    });
  }
}));

export default useSurveyStore;