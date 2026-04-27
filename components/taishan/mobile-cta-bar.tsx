'use client';

import { Button } from '@/components/ui/button';
import { Scroll } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export function MobileCTABar({ onDrawFortune }: { onDrawFortune: () => void }) {
  const { language } = useI18n();
  
  return (
    <div className="fixed bottom-0 left-0 right-0 z-50 md:hidden">
      <div className="bg-background/95 backdrop-blur-sm border-t border-border/50 px-4 py-3 safe-area-inset-bottom">
        <Button 
          onClick={onDrawFortune}
          className="w-full bg-taishan-gold hover:bg-taishan-gold/90 text-taishan-ink font-semibold py-5 rounded-sm shadow-lg"
        >
          <Scroll className="w-5 h-5 mr-2" />
          {language === 'zh' ? '求签开启' : 'Draw Fortune'}
        </Button>
      </div>
    </div>
  );
}
