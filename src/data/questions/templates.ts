// 场景化问题模板
// 基于小说人物故事场景设计的问题模板

import type { Question } from './index';

// MBTI 场景化问题模板
export const mbtiSceneTemplates = {
  // 外向 vs 内向
  extroversionIntroversion: (character: string, setting: string) => ({
    text: `在${setting}中，${character}遇到了一群陌生人，你会如何表现？`,
    options: [
      { text: `主动上前打招呼，很快融入群体`, scores: { mbti: { E: 2 } } },
      { text: `保持距离，观察后再决定是否接近`, scores: { mbti: { I: 2 } } }
    ]
  }),
  
  // 感觉 vs 直觉
  sensingIntuition: (character: string, setting: string) => ({
    text: `在${setting}中，${character}发现了一个神秘的盒子，你会如何处理？`,
    options: [
      { text: `仔细观察盒子的材质和细节，寻找线索`, scores: { mbti: { S: 2 } } },
      { text: `猜测盒子的用途和背后的故事，想象可能的结果`, scores: { mbti: { N: 2 } } }
    ]
  }),
  
  // 思考 vs 情感
  thinkingFeeling: (character: string, setting: string) => ({
    text: `在${setting}中，${character}需要决定是否帮助一个陷入困境的人，你会如何选择？`,
    options: [
      { text: `分析利弊，做出最合理的决定`, scores: { mbti: { T: 2 } } },
      { text: `优先考虑对方的感受，尽力提供帮助`, scores: { mbti: { F: 2 } } }
    ]
  }),
  
  // 判断 vs 感知
  judgingPerceiving: (character: string, setting: string) => ({
    text: `在${setting}中，${character}面临一个重要任务，你会如何准备？`,
    options: [
      { text: `制定详细计划，按步骤执行`, scores: { mbti: { J: 2 } } },
      { text: `保持灵活，根据情况随机应变`, scores: { mbti: { P: 2 } } }
    ]
  })
};

// 大五人格场景化问题模板
export const bigFiveSceneTemplates = {
  // 开放性
  openness: (character: string, setting: string) => ({
    text: `在${setting}中，${character}遇到了一种全新的修炼方法，你会如何反应？`,
    options: [
      { text: `积极尝试，愿意接受新挑战`, scores: { bigFive: { openness: 2 } } },
      { text: `保持谨慎，先观察再决定`, scores: { bigFive: { openness: 0 } } }
    ]
  }),
  
  // 责任心
  conscientiousness: (character: string, setting: string) => ({
    text: `在${setting}中，${character}需要完成一项重要任务，你会如何对待？`,
    options: [
      { text: `认真负责，确保每一个细节都做到位`, scores: { bigFive: { conscientiousness: 2 } } },
      { text: `大致完成，不太在意细节`, scores: { bigFive: { conscientiousness: 0 } } }
    ]
  }),
  
  // 外向性
  extraversion: (character: string, setting: string) => ({
    text: `在${setting}中，${character}参加了一个重要的社交活动，你会如何表现？`,
    options: [
      { text: `活跃参与，与多人交流`, scores: { bigFive: { extraversion: 2 } } },
      { text: `保持低调，与少数人深入交流`, scores: { bigFive: { extraversion: 0 } } }
    ]
  }),
  
  // 宜人性
  agreeableness: (character: string, setting: string) => ({
    text: `在${setting}中，${character}与他人发生了分歧，你会如何处理？`,
    options: [
      { text: `尽量妥协，寻求共识`, scores: { bigFive: { agreeableness: 2 } } },
      { text: `坚持自己的观点，据理力争`, scores: { bigFive: { agreeableness: 0 } } }
    ]
  }),
  
  // 神经质
  neuroticism: (character: string, setting: string) => ({
    text: `在${setting}中，${character}面临巨大压力，你会如何应对？`,
    options: [
      { text: `保持冷静，积极应对`, scores: { bigFive: { neuroticism: 0 } } },
      { text: `感到焦虑，需要时间调整`, scores: { bigFive: { neuroticism: 2 } } }
    ]
  })
};

// 九型人格场景化问题模板
export const enneagramSceneTemplates = {
  motivation: (character: string, setting: string) => ({
    text: `在${setting}中，${character}获得了一次重要的机会，你认为其主要动力是什么？`,
    options: [
      { text: `追求卓越，证明自己的能力`, scores: { enneagram: 3 } },
      { text: `寻找真实的自我，追求独特性`, scores: { enneagram: 4 } },
      { text: `确保安全，避免风险`, scores: { enneagram: 6 } },
      { text: `获得力量和控制`, scores: { enneagram: 8 } }
    ]
  })
};

// 价值观场景化问题模板
export const valuesSceneTemplates = {
  priority: (character: string, setting: string) => ({
    text: `在${setting}中，${character}必须在以下选项中做出选择，你会优先考虑什么？`,
    options: [
      { text: `追求个人成就和成功`, scores: { values: { achievement: 2 } } },
      { text: `获得权力和影响力`, scores: { values: { power: 2 } } },
      { text: `帮助他人，贡献社会`, scores: { values: { universalism: 2 } } },
      { text: `享受生活，追求快乐`, scores: { values: { hedonism: 2 } } }
    ]
  })
};

// 行为模式场景化问题模板
export const behaviorSceneTemplates = {
  approach: (character: string, setting: string) => ({
    text: `在${setting}中，${character}遇到了一个未知的挑战，你会如何应对？`,
    options: [
      { text: `主动出击，直接面对挑战`, scores: { behavior: { proactive: 2 } } },
      { text: `观察分析，等待最佳时机`, scores: { behavior: { reactive: 2 } } }
    ]
  })
};

// 应对压力方式场景化问题模板
export const stressSceneTemplates = {
  coping: (character: string, setting: string) => ({
    text: `在${setting}中，${character}面临巨大压力，你会如何应对？`,
    options: [
      { text: `专注于解决问题，寻找解决方案`, scores: { stress: { problemFocused: 2 } } },
      { text: `先处理情绪，调整心态`, scores: { stress: { emotionFocused: 2 } } },
      { text: `暂时避开压力源，放松身心`, scores: { stress: { avoidance: 2 } } }
    ]
  })
};

// 社交风格场景化问题模板
export const socialSceneTemplates = {
  role: (character: string, setting: string) => ({
    text: `在${setting}中，${character}加入了一个团队，你会扮演什么角色？`,
    options: [
      { text: `领导团队，制定计划和方向`, scores: { social: { leadership: 2 } } },
      { text: `与团队成员合作，共同完成任务`, scores: { social: { collaboration: 2 } } },
      { text: `独立完成自己的任务，较少参与团队活动`, scores: { social: { independence: 2 } } }
    ]
  })
};

// 网络文学特质场景化问题模板
export const webLiteratureSceneTemplates = {
  path: (character: string, setting: string) => ({
    text: `在${setting}中，${character}开始了一段新的旅程，你希望其如何发展？`,
    options: [
      { text: `通过不断努力和修炼，逐渐变强`, scores: { webLiteratureTraits: { growth: 2 } } },
      { text: `获得特殊能力或机遇，快速提升`, scores: { webLiteratureTraits: { goldenFinger: 2 } } },
      { text: `从底层开始，一步步逆袭`, scores: { webLiteratureTraits: { counterattack: 2 } } },
      { text: `运气爆棚，总能遇到贵人相助`, scores: { webLiteratureTraits: { luck: 2 } } }
    ]
  })
};
