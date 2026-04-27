'use client';

import { useState } from 'react';
import { X, RefreshCw, ChevronRight } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';
import {
  getRandomFortune,
  getRandomCharacter,
  getRandomKnowledge,
  getTasksForCharacter,
  type Fortune,
  type Character,
  type Knowledge,
  type Task,
} from '@/lib/game-data';
import { Button } from '@/components/ui/button';

interface GameDrawerProps {
  open: boolean;
  onClose: () => void;
}

type Stage = 'ready' | 'shaking' | 'fortune' | 'character' | 'tasks' | 'card';

export function GameDrawer({ open, onClose }: GameDrawerProps) {
  const { lang } = useI18n();
  const [stage, setStage] = useState<Stage>('ready');
  const [fortune, setFortune] = useState<Fortune | null>(null);
  const [character, setCharacter] = useState<Character | null>(null);
  const [knowledge, setKnowledge] = useState<Knowledge | null>(null);
  const [tasks, setTasks] = useState<Task[]>([]);

  const handleStart = () => {
    setStage('shaking');
    setTimeout(() => {
      setFortune(getRandomFortune());
      setStage('fortune');
    }, 1500);
  };

  const handleNext = () => {
    if (stage === 'fortune') {
      setCharacter(getRandomCharacter());
      setKnowledge(getRandomKnowledge());
      setStage('character');
    } else if (stage === 'character') {
      setTasks(getTasksForCharacter());
      setStage('tasks');
    } else if (stage === 'tasks') {
      setStage('card');
    }
  };

  const handleReset = () => {
    setStage('ready');
    setFortune(null);
    setCharacter(null);
    setKnowledge(null);
    setTasks([]);
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black/80 backdrop-blur-sm">
      <div className="absolute inset-x-0 bottom-0 max-h-[90vh] overflow-y-auto bg-background rounded-t-3xl">
        {/* Header */}
        <div className="sticky top-0 bg-background/95 backdrop-blur-sm p-4 border-b border-border flex items-center justify-between z-10">
          <h2 className="text-lg font-bold">
            {lang === 'zh' ? '岱岳传灯' : 'Taishan Torch'}
          </h2>
          <button onClick={onClose} className="p-2 hover:bg-muted rounded-full">
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="p-4 pb-8">
          {/* 准备阶段 */}
          {stage === 'ready' && (
            <div className="text-center py-8">
              <div className="w-24 h-32 mx-auto mb-6 bg-gradient-to-b from-amber-700 to-amber-900 rounded-lg flex items-center justify-center shadow-xl">
                <div className="flex gap-0.5">
                  {[70, 85, 65, 90, 75].map((h, i) => (
                    <div key={i} className="w-1.5 bg-amber-100 rounded-t-full" style={{ height: h }} />
                  ))}
                </div>
              </div>
              <h3 className="text-xl font-bold mb-2">{lang === 'zh' ? '泰山求签' : 'Draw Fortune'}</h3>
              <p className="text-sm text-muted-foreground mb-6">
                {lang === 'zh' ? '摇动签筒，开启你的泰山冒险' : 'Shake the tube to begin your adventure'}
              </p>
              <Button onClick={handleStart} className="bg-taishan-gold hover:bg-taishan-gold/90 text-background px-8">
                {lang === 'zh' ? '开始求签' : 'Start'}
              </Button>
            </div>
          )}

          {/* 摇签动画 */}
          {stage === 'shaking' && (
            <div className="text-center py-12">
              <div className="w-24 h-32 mx-auto mb-6 bg-gradient-to-b from-amber-700 to-amber-900 rounded-lg flex items-center justify-center shadow-xl animate-bounce">
                <div className="flex gap-0.5">
                  {[70, 85, 65, 90, 75].map((h, i) => (
                    <div key={i} className="w-1.5 bg-amber-100 rounded-t-full animate-pulse" style={{ height: h }} />
                  ))}
                </div>
              </div>
              <p className="text-muted-foreground">{lang === 'zh' ? '签筒摇动中...' : 'Drawing fortune...'}</p>
            </div>
          )}

          {/* 签文展示 */}
          {stage === 'fortune' && fortune && (
            <div className="space-y-6">
              <div className="bg-gradient-to-br from-taishan-gold/20 to-transparent rounded-xl p-6 border border-taishan-gold/30 text-center">
                <p className="text-taishan-gold font-bold text-2xl mb-2">{fortune.level}</p>
                <h3 className="text-xl font-bold text-foreground mb-3">{fortune.title[lang]}</h3>
                <p className="text-muted-foreground italic mb-4">{fortune.poem[lang]}</p>
                <p className="text-sm text-foreground/80">{fortune.interpretation[lang]}</p>
              </div>
              <Button onClick={handleNext} className="w-full bg-taishan-gold hover:bg-taishan-gold/90 text-background">
                {lang === 'zh' ? '查看身份' : 'View Role'} <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* 角色展示 */}
          {stage === 'character' && character && knowledge && (
            <div className="space-y-4">
              <div className="bg-muted/50 rounded-xl p-5">
                <p className="text-xs text-taishan-gold uppercase tracking-wider mb-2">{lang === 'zh' ? '你的身份' : 'Your Role'}</p>
                <h3 className="text-2xl font-bold mb-1">{character.name[lang]}</h3>
                <p className="text-sm text-muted-foreground mb-4">{character.era[lang]}</p>
                <div className="space-y-3 text-sm">
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">{lang === 'zh' ? '背景' : 'Background'}</p>
                    <p className="text-foreground">{character.background[lang]}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">{lang === 'zh' ? '性格' : 'Personality'}</p>
                    <p className="text-foreground">{character.personality[lang]}</p>
                  </div>
                  <div>
                    <p className="text-xs text-muted-foreground uppercase">{lang === 'zh' ? '目标' : 'Goal'}</p>
                    <p className="text-foreground">{character.goal[lang]}</p>
                  </div>
                </div>
              </div>
              <div className="bg-gradient-to-r from-taishan-gold/10 to-transparent rounded-lg p-4 border-l-2 border-taishan-gold">
                <p className="text-xs text-taishan-gold mb-1">{lang === 'zh' ? '泰山知识' : 'Taishan Knowledge'}</p>
                <p className="font-semibold text-foreground">{knowledge.title[lang]}</p>
                <p className="text-sm text-muted-foreground mt-1">{knowledge.content[lang]}</p>
              </div>
              <Button onClick={handleNext} className="w-full bg-taishan-gold hover:bg-taishan-gold/90 text-background">
                {lang === 'zh' ? '查看任务' : 'View Quests'} <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* 任务列表 */}
          {stage === 'tasks' && tasks.length > 0 && (
            <div className="space-y-4">
              <div>
                <h3 className="text-lg font-bold mb-1">{lang === 'zh' ? '你的8大任务' : 'Your 8 Quests'}</h3>
                <p className="text-sm text-muted-foreground mb-4">{lang === 'zh' ? '完成任务，成为传火者' : 'Complete quests to become a Torch Bearer'}</p>
                <div className="space-y-2 max-h-72 overflow-y-auto pr-1">
                  {tasks.map((task, i) => (
                    <div key={task.id} className={`rounded-lg p-3 border ${task.type === 'torch' ? 'bg-orange-500/10 border-orange-500/30' : 'bg-muted/30 border-border/50'}`}>
                      <div className="flex items-start gap-3">
                        <span className="text-xl">{task.icon}</span>
                        <div className="flex-1">
                          <div className="flex items-center gap-2 mb-0.5">
                            <span className={`text-xs font-semibold uppercase ${task.type === 'torch' ? 'text-orange-400' : 'text-taishan-gold'}`}>
                              {task.typeLabel[lang]}
                            </span>
                            {task.type === 'torch' && (
                              <span className="text-xs bg-orange-500/20 text-orange-300 px-1.5 py-0.5 rounded">
                                {lang === 'zh' ? '必做' : 'Required'}
                              </span>
                            )}
                          </div>
                          <p className="font-medium text-foreground text-sm">{task.title[lang]}</p>
                          <p className="text-xs text-muted-foreground mt-0.5">{task.description[lang]}</p>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
              <Button onClick={handleNext} className="w-full bg-taishan-gold hover:bg-taishan-gold/90 text-background">
                {lang === 'zh' ? '生成任务卡' : 'Generate Card'} <ChevronRight className="w-4 h-4 ml-2" />
              </Button>
            </div>
          )}

          {/* 可截图任务卡 */}
          {stage === 'card' && fortune && character && knowledge && (
            <div className="space-y-4">
              <div className="bg-gradient-to-br from-stone-900 via-stone-800 to-stone-900 rounded-xl p-5 border border-taishan-gold/40 shadow-2xl">
                <div className="flex justify-center mb-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-px bg-gradient-to-r from-transparent to-taishan-gold" />
                    <div className="w-1.5 h-1.5 rotate-45 border border-taishan-gold" />
                    <div className="w-6 h-px bg-gradient-to-l from-transparent to-taishan-gold" />
                  </div>
                </div>
                
                <div className="text-center mb-4">
                  <p className="text-xs text-taishan-gold/80 tracking-[0.2em]">{lang === 'zh' ? '岱岳传灯' : 'TAISHAN TORCH'}</p>
                  <h3 className="text-xl font-bold text-white mt-1">{character.name[lang]}</h3>
                  <p className="text-xs text-stone-400">{character.era[lang]}</p>
                </div>
                
                <div className="bg-black/40 rounded-lg p-3 mb-3 text-center border border-taishan-gold/20">
                  <p className="text-taishan-gold font-bold">{fortune.level}</p>
                  <p className="text-sm text-white">{fortune.title[lang]}</p>
                  <p className="text-xs text-stone-400 mt-1 italic">{fortune.poem[lang]}</p>
                </div>
                
                <div className="grid grid-cols-2 gap-2 mb-3 text-xs">
                  <div className="bg-black/30 rounded p-2 text-center">
                    <p className="text-taishan-gold font-bold text-lg">{tasks.length}</p>
                    <p className="text-stone-500">{lang === 'zh' ? '任务' : 'Quests'}</p>
                  </div>
                  <div className="bg-black/30 rounded p-2 text-center border border-orange-900/30">
                    <p className="text-orange-400 font-bold text-lg">3</p>
                    <p className="text-stone-500">{lang === 'zh' ? '传递' : 'Share'}</p>
                  </div>
                </div>
                
                <div className="bg-black/30 rounded-lg p-3 border-l-2 border-taishan-gold">
                  <p className="text-xs text-taishan-gold/80 tracking-wider">{lang === 'zh' ? '传递知识' : 'PASS ON'}</p>
                  <p className="text-sm text-white font-medium">{knowledge.title[lang]}</p>
                </div>
                
                <div className="text-center mt-3">
                  <p className="text-xs text-stone-500 italic">{character.storyPrompt[lang]}</p>
                </div>
                
                <div className="flex justify-center mt-3">
                  <div className="flex items-center gap-2">
                    <div className="w-6 h-px bg-gradient-to-r from-transparent to-taishan-gold" />
                    <div className="w-1.5 h-1.5 rotate-45 border border-taishan-gold" />
                    <div className="w-6 h-px bg-gradient-to-l from-transparent to-taishan-gold" />
                  </div>
                </div>
              </div>
              
              <div className="text-center py-2">
                <p className="text-sm text-foreground/80 italic">
                  {lang === 'zh' ? '"山不在高，有仙则名。你的传奇，由你书写。"' : '"The mountain awaits. Your legend begins now."'}
                </p>
              </div>
              
              <div className="flex gap-3">
                <Button variant="outline" onClick={handleReset} className="flex-1">
                  <RefreshCw className="w-4 h-4 mr-2" />
                  {lang === 'zh' ? '重新求签' : 'Redraw'}
                </Button>
                <Button onClick={onClose} className="flex-1 bg-taishan-gold hover:bg-taishan-gold/90 text-background">
                  {lang === 'zh' ? '开始冒险' : 'Begin Quest'}
                </Button>
              </div>
              
              <p className="text-xs text-center text-muted-foreground">
                {lang === 'zh' ? '截图保存，分享到朋友圈/YouTube/Instagram' : 'Screenshot to share on social media'}
              </p>
              <p className="text-xs text-center text-taishan-gold/60">
                #TaishanTorch #岱岳传灯
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
