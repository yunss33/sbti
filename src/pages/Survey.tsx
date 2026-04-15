import React from 'react';
import QuestionCard from '../components/survey/QuestionCard';
import OptionCard from '../components/survey/OptionCard';
import ProgressBar from '../components/common/ProgressBar';
import Navigation from '../components/survey/Navigation';
import useSurveyStore from '../store/surveyStore';
import AnimatedSurveyBackground from '../components/survey/AnimatedSurveyBackground';

const Survey: React.FC = () => {
  const { currentQuestionIndex, answers, shuffledQuestions } = useSurveyStore();
  const currentQuestion = shuffledQuestions[currentQuestionIndex];

  if (!currentQuestion) {
    return <div>加载中...</div>;
  }

  return (
    <div className="relative min-h-screen py-12 px-4 bg-gradient-to-b from-gray-900 to-black">
      <AnimatedSurveyBackground />
      <div className="relative z-10 max-w-3xl mx-auto">
        <ProgressBar 
          current={currentQuestionIndex} 
          total={shuffledQuestions.length} 
          className="mb-8"
        />
        
        <QuestionCard 
          question={currentQuestion} 
          currentIndex={currentQuestionIndex} 
          totalQuestions={shuffledQuestions.length} 
        />
        
        <div className="space-y-4">
          {currentQuestion.options.map(option => (
            <OptionCard 
              key={option.id} 
              option={option} 
              questionId={currentQuestion.id} 
              isSelected={answers[currentQuestion.id] === option.id} 
            />
          ))}
        </div>
        
        <Navigation />
      </div>
    </div>
  );
};

export default Survey;