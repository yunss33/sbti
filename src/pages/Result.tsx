import React from 'react';
import { useNavigate } from 'react-router-dom';
import ResultCard from '../components/result/ResultCard';
import CharacterDetail from '../components/result/CharacterDetail';
import PersonalityComparison from '../components/result/PersonalityComparison';
import ShareButtons from '../components/result/ShareButtons';
import Button from '../components/common/Button';
import useSurveyStore from '../store/surveyStore';
import AnimatedResultBackground from '../components/result/AnimatedResultBackground';

const Result: React.FC = () => {
  const navigate = useNavigate();
  const { result, resetSurvey } = useSurveyStore();

  if (!result || !result.matchedCharacter) {
    navigate('/');
    return null;
  }

  const handleRestart = () => {
    resetSurvey();
    navigate('/');
  };

  return (
    <div className="relative min-h-screen py-12 px-4 bg-gradient-to-b from-gray-900 to-black">
      <AnimatedResultBackground />
      <div className="relative z-10 max-w-5xl mx-auto">
        <h1 className="text-3xl font-bold mb-8 text-center text-white">
          你的小说主角匹配结果
        </h1>
        
        <ResultCard />
        <CharacterDetail />
        <PersonalityComparison />
        <ShareButtons />
        
        <div className="mt-12 text-center">
          <Button onClick={handleRestart} variant="outline">
            重新测评
          </Button>
        </div>
      </div>
    </div>
  );
};

export default Result;