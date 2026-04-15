import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import useSurveyStore from '../../store/surveyStore';
import { Chart as ChartJS, ArcElement, Tooltip, Legend, RadialLinearScale, PointElement, LineElement, Filler } from 'chart.js';

ChartJS.register(
  ArcElement,
  Tooltip,
  Legend,
  RadialLinearScale,
  PointElement,
  LineElement,
  Filler
);

const PersonalityComparison: React.FC = () => {
  const { result } = useSurveyStore();

  if (!result || !result.matchedCharacter) {
    return null;
  }

  const { matchedCharacter } = result;

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <Card className="mb-8">
        <h3 className="text-2xl font-bold mb-6 text-white">
          性格维度对比
        </h3>
        <div className="p-4 bg-gray-800 rounded-lg">
          <p className="text-gray-300">性格维度对比图表正在优化中...</p>
        </div>
      </Card>
    </motion.div>
  );
};

export default PersonalityComparison;