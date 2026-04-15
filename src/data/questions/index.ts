// 问题库索引文件
export interface Option {
  id: string;
  text: string;
  scores: {
    mbti?: Record<string, number>;
    sbti?: string;
    horoscope?: Record<string, string>;
    bigFive?: Record<string, number>;
    enneagram?: number;
    disk?: string;
    gallup?: string;
    values?: Record<string, number>;
    behavior?: Record<string, number>;
    stress?: Record<string, number>;
    social?: Record<string, number>;
    webLiteratureTraits?: Record<string, number>;
  };
}

export interface Question {
  id: string;
  text: string;
  type?: string;
  category: 'mbti' | 'bigFive' | 'enneagram' | 'values' | 'behavior' | 'stress' | 'social' | 'webLiterature';
  options: Option[];
}

// 导入各分类问题
import mbtiQuestions from './mbti';
import bigFiveQuestions from './bigFive';
import enneagramQuestions from './enneagram';
import valuesQuestions from './values';
import behaviorQuestions from './behavior';
import stressQuestions from './stress';
import socialQuestions from './social';
import webLiteratureQuestions from './webLiterature';
import funScenariosQuestions from './funScenarios';
import characterScenariosQuestions from './characterScenarios';
import characterScenarios2Questions from './characterScenarios2';
import characterScenarios3Questions from './characterScenarios3';
import optimizedCharacterScenarios from './optimizedCharacterScenarios';
import optimizedCharacterScenarios2 from './optimizedCharacterScenarios2';
import optimizedCharacterScenarios3 from './optimizedCharacterScenarios3';
import optimizedCharacterScenarios4 from './optimizedCharacterScenarios4';
import multiPerspectiveQuestions from './multiPerspectiveQuestions';
import classicLiteratureQuestions from './classicLiteratureQuestions';

// 合并所有问题
const questions: Question[] = [
  ...mbtiQuestions,
  ...bigFiveQuestions,
  ...enneagramQuestions,
  ...valuesQuestions,
  ...behaviorQuestions,
  ...stressQuestions,
  ...socialQuestions,
  ...webLiteratureQuestions,
  ...funScenariosQuestions,
  ...characterScenariosQuestions,
  ...characterScenarios2Questions,
  ...characterScenarios3Questions,
  ...optimizedCharacterScenarios,
  ...optimizedCharacterScenarios2,
  ...optimizedCharacterScenarios3,
  ...optimizedCharacterScenarios4,
  ...multiPerspectiveQuestions,
  ...classicLiteratureQuestions
];

export default questions;