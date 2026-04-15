import React from 'react';
import { motion } from 'framer-motion';
import Button from '../common/Button';
import { useNavigate } from 'react-router-dom';
import AnimatedLiteratureElements from './AnimatedLiteratureElements';

const Hero: React.FC = () => {
  const navigate = useNavigate();

  const handleStartSurvey = () => {
    navigate('/survey');
  };

  return (
    <div className="relative flex flex-col items-center justify-center min-h-screen px-4 bg-gradient-to-b from-gray-900 to-black">
      <AnimatedLiteratureElements />
      <motion.div 
        className="relative z-10 flex flex-col items-center justify-center min-h-screen"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        transition={{ duration: 1 }}
      >
      <motion.div
        initial={{ y: -50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.2, duration: 0.8, type: "spring", stiffness: 100 }}
        className="text-center mb-16 max-w-4xl mx-auto"
      >
        <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold mb-6 bg-clip-text text-transparent bg-gradient-to-r from-purple-400 via-yellow-300 to-purple-600">
          小说主角测评
        </h1>
        <p className="text-lg md:text-xl lg:text-2xl text-gray-300 max-w-2xl mx-auto leading-relaxed">
          基于MBTI、大五人格、九型人格、星座元素等多维度分析，发现你是哪本小说的主角
        </p>
        <motion.p 
          className="text-sm md:text-base text-gray-400 mt-4"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          transition={{ delay: 1, duration: 0.8 }}
        >
          涵盖经典文学、类型文学和网络文学，共66个主角
        </motion.p>
      </motion.div>

      <motion.div
        initial={{ scale: 0.8, opacity: 0 }}
        animate={{ scale: 1, opacity: 1 }}
        transition={{ delay: 0.5, duration: 0.5, type: "spring", stiffness: 200 }}
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        <Button 
          onClick={handleStartSurvey}
          variant="secondary"
          className="text-lg md:text-xl px-8 md:px-12 py-3 md:py-4 rounded-full shadow-lg shadow-yellow-500/20"
        >
          开始测评
        </Button>
      </motion.div>

      <motion.div
        initial={{ y: 50, opacity: 0 }}
        animate={{ y: 0, opacity: 1 }}
        transition={{ delay: 0.8, duration: 0.8 }}
        className="mt-20 text-sm text-gray-500 flex flex-wrap gap-6 justify-center"
      >
        <span>MBTI</span>
        <span>大五人格</span>
        <span>九型人格</span>
        <span>星座</span>
        <span>经典文学</span>
        <span>网络文学</span>
      </motion.div>
      </motion.div>
    </div>
  );
};

export default Hero;