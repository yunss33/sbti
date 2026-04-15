import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import useSurveyStore from '../../store/surveyStore';

const CharacterDetail: React.FC = () => {
  const { result } = useSurveyStore();

  if (!result || !result.matchedCharacter) {
    return null;
  }

  const { matchedCharacter } = result;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.3, duration: 0.8 }}
    >
      <Card className="mb-8">
        <h3 className="text-2xl font-bold mb-6 text-white">
          性格分析
        </h3>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          <div>
            <h4 className="text-xl font-semibold mb-4 text-green-300">
              优点
            </h4>
            <ul className="space-y-2">
              {matchedCharacter.personality.strengths.map((strength, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.5 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-2 text-gray-300"
                >
                  <span className="text-green-400">✓</span>
                  {strength}
                </motion.li>
              ))}
            </ul>
          </div>
          
          <div>
            <h4 className="text-xl font-semibold mb-4 text-red-300">
              缺点
            </h4>
            <ul className="space-y-2">
              {matchedCharacter.personality.weaknesses.map((weakness, index) => (
                <motion.li 
                  key={index}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: 0.7 + index * 0.1, duration: 0.5 }}
                  className="flex items-center gap-2 text-gray-300"
                >
                  <span className="text-red-400">✗</span>
                  {weakness}
                </motion.li>
              ))}
            </ul>
          </div>
        </div>
        
        <div className="mt-8">
          <h4 className="text-xl font-semibold mb-4 text-blue-300">
            性格特质
          </h4>
          <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
            <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">MBTI</div>
              <div className="text-white font-semibold">{matchedCharacter.traits.mbti}</div>
            </div>
            {matchedCharacter.traits.sbti && (
              <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">SBTI</div>
                <div className="text-white font-semibold">{matchedCharacter.traits.sbti}</div>
              </div>
            )}
            <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">太阳星座</div>
              <div className="text-white font-semibold">{matchedCharacter.traits.horoscope?.sun || '未知'}</div>
            </div>
            <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">星座元素</div>
              <div className="text-white font-semibold">
                {matchedCharacter.traits.horoscope?.element === 'fire' && '火象'}
                {matchedCharacter.traits.horoscope?.element === 'earth' && '土象'}
                {matchedCharacter.traits.horoscope?.element === 'air' && '风象'}
                {matchedCharacter.traits.horoscope?.element === 'water' && '水象'}
              </div>
            </div>
            {matchedCharacter.traits.enneagram && (
              <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">九型人格</div>
                <div className="text-white font-semibold">第{matchedCharacter.traits.enneagram}型</div>
              </div>
            )}
            {matchedCharacter.traits.disk && (
              <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
                <div className="text-sm text-gray-400 mb-1">DISK</div>
                <div className="text-white font-semibold">{matchedCharacter.traits.disk}</div>
              </div>
            )}
            <div className="bg-gray-800 bg-opacity-50 p-4 rounded-lg">
              <div className="text-sm text-gray-400 mb-1">类型</div>
              <div className="text-white font-semibold">
                {matchedCharacter.type === 'classic' && '经典文学'}
                {matchedCharacter.type === 'genre' && '类型文学'}
                {matchedCharacter.type === 'web' && '网络文学'}
              </div>
            </div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default CharacterDetail;