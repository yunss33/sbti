import React from 'react';
import Button from '../common/Button';
import useSurveyStore from '../../store/surveyStore';
import { useNavigate } from 'react-router-dom';

const Navigation: React.FC = () => {
  const { currentQuestionIndex, answers, nextQuestion, prevQuestion, calculateResult, shuffledQuestions } = useSurveyStore();
  const navigate = useNavigate();

  const handleNext = () => {
    if (currentQuestionIndex < shuffledQuestions.length - 1) {
      nextQuestion();
    } else {
      calculateResult();
      navigate('/result');
    }
  };

  const handlePrev = () => {
    prevQuestion();
  };

  const isLastQuestion = currentQuestionIndex === shuffledQuestions.length - 1;
  const currentQuestionId = shuffledQuestions[currentQuestionIndex]?.id;
  const isOptionSelected = !!answers[currentQuestionId];

  return (
    <div className="flex justify-between mt-8">
      <Button 
        onClick={handlePrev} 
        variant="outline"
        disabled={currentQuestionIndex === 0}
      >
        上一题
      </Button>
      <Button 
        onClick={handleNext} 
        disabled={!isOptionSelected}
      >
        {isLastQuestion ? '提交' : '下一题'}
      </Button>
    </div>
  );
};

export default Navigation;