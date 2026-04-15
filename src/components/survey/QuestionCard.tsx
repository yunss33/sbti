import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import { Question } from '../../data/questions';

interface QuestionCardProps {
  question: Question;
  currentIndex: number;
  totalQuestions: number;
}

const QuestionCard: React.FC<QuestionCardProps> = ({ question, currentIndex, totalQuestions }) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
    >
      <Card className="mb-8">
        <div className="flex justify-between items-center mb-6">
          <span className="text-sm text-gray-400">问题 {currentIndex + 1} / {totalQuestions}</span>
          <span className="text-sm px-3 py-1 rounded-full bg-purple-900 bg-opacity-50 text-purple-300">
            {question.category === 'mbti' && 'MBTI'}
            {question.category === 'bigFive' && '大五人格'}
            {question.category === 'enneagram' && '九型人格'}
            {question.category === 'values' && '价值观'}
            {question.category === 'behavior' && '行为模式'}
            {question.category === 'stress' && '应对压力'}
            {question.category === 'social' && '社交风格'}
            {question.category === 'webLiterature' && '网络文学'}
          </span>
        </div>
        <h2 className="text-2xl font-bold mb-6 text-white">
          {question.text}
        </h2>
      </Card>
    </motion.div>
  );
};

export default QuestionCard;