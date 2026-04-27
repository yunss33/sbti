'use client';

import { useI18n, type Language } from '@/lib/i18n-context';
import { Button } from '@/components/ui/button';
import { Globe } from 'lucide-react';

export function LanguageSwitcher() {
  const { language, setLanguage } = useI18n();

  const toggleLanguage = () => {
    setLanguage(language === 'zh' ? 'en' : 'zh');
  };

  return (
    <Button
      variant="ghost"
      size="sm"
      onClick={toggleLanguage}
      className="fixed top-4 right-4 z-50 bg-card/80 backdrop-blur-sm border border-border/50 hover:bg-card text-foreground gap-2"
    >
      <Globe className="w-4 h-4" />
      <span className="text-sm">{language === 'zh' ? 'EN' : '中文'}</span>
    </Button>
  );
}
