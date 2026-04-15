import React from 'react';
import { motion } from 'framer-motion';
import { Option } from '../../data/questions';
import useSurveyStore from '../../store/surveyStore';

interface OptionCardProps {
  option: Option;
  questionId: string;
  isSelected: boolean;
}

const OptionCard: React.FC<OptionCardProps> = ({ option, questionId, isSelected }) => {
  const selectOption = useSurveyStore(state => state.selectOption);

  const handleSelect = () => {
    selectOption(questionId, option.id);
  };

  return (
    <motion.div
      whileHover={{ scale: 1.02 }}
      whileTap={{ scale: 0.98 }}
      onClick={handleSelect}
      className={`p-6 rounded-xl mb-4 cursor-pointer transition-all duration-300 border ${isSelected ? 'border-purple-500 bg-purple-900 bg-opacity-30' : 'border-gray-700 hover:border-purple-400'}`}
    >
      <p className="text-gray-200">{option.text}</p>
    </motion.div>
  );
};

export default OptionCard;