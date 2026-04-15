import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import useSurveyStore from '../../store/surveyStore';

const ResultCard: React.FC = () => {
  const { result } = useSurveyStore();

  if (!result || !result.matchedCharacter) {
    return null;
  }

  const { matchedCharacter, similarity } = result;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.8 }}
    >
      <Card className="mb-8">
        <div className="flex flex-col md:flex-row items-center gap-8">
          <div className="md:w-1/3">
            <motion.div
              initial={{ scale: 0.8, opacity: 0 }}
              animate={{ scale: 1, opacity: 1 }}
              transition={{ delay: 0.3, duration: 0.5 }}
              className="rounded-lg overflow-hidden shadow-2xl"
            >
              <img 
                src={matchedCharacter.image} 
                alt={matchedCharacter.name} 
                className="w-full h-auto object-cover"
              />
            </motion.div>
          </div>
          <div className="md:w-2/3">
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5, duration: 0.5 }}
            >
              <h2 className="text-3xl font-bold mb-2 text-white">
                {matchedCharacter.name}
              </h2>
              <p className="text-xl text-gray-300 mb-4">
                {matchedCharacter.novel} - {matchedCharacter.author}
              </p>
              <div className="mb-6">
                <div className="text-sm text-gray-400 mb-1">匹配度</div>
                <div className="w-full bg-gray-700 bg-opacity-50 rounded-full h-3">
                  <motion.div 
                    className="bg-gradient-to-r from-purple-600 to-yellow-400 h-3 rounded-full"
                    initial={{ width: 0 }}
                    animate={{ width: `${similarity}%` }}
                    transition={{ delay: 0.7, duration: 1, ease: "easeOut" }}
                  />
                </div>
                <div className="text-right mt-1">
                  <span className="text-xl font-bold text-yellow-300">
                    {similarity.toFixed(1)}%
                  </span>
                </div>
              </div>
              <p className="text-gray-300">
                {matchedCharacter.description}
              </p>
            </motion.div>
          </div>
        </div>
      </Card>
    </motion.div>
  );
};

export default ResultCard;