'use client';

import { Mountain } from 'lucide-react';
import { useI18n } from '@/lib/i18n-context';

export function Footer() {
  const { language, t } = useI18n();
  
  const links = language === 'zh' 
    ? [
        { label: '关于项目', href: '#' },
        { label: '游戏指南', href: '#howto' },
        { label: '泰山知识库', href: '#' },
        { label: '联系我们', href: '#' },
      ]
    : [
        { label: 'About', href: '#' },
        { label: 'Game Guide', href: '#howto' },
        { label: 'Knowledge Base', href: '#' },
        { label: 'Contact Us', href: '#' },
      ];

  return (
    <footer className="py-12 px-4 bg-taishan-ink border-t border-border/30">
      <div className="max-w-5xl mx-auto">
        <div className="flex flex-col items-center text-center">
          {/* Logo */}
          <div className="flex items-center gap-3 mb-6">
            <div className="w-10 h-10 border border-taishan-gold/50 rounded flex items-center justify-center">
              <Mountain className="w-5 h-5 text-taishan-gold" />
            </div>
            <span className="text-xl font-semibold text-foreground" style={{ fontFamily: 'var(--font-brush), var(--font-serif-sc), serif' }}>
              {language === 'zh' ? '岱岳传灯' : 'Taishan Legacy'}
            </span>
          </div>

          {/* 标语 */}
          <p className="text-muted-foreground text-sm mb-6">
            {t('footer.desc')}
          </p>

          {/* 链接 */}
          <div className="flex flex-wrap justify-center gap-6 text-sm text-muted-foreground mb-8">
            {links.map((link, index) => (
              <a key={index} href={link.href} className="hover:text-taishan-gold transition-colors">
                {link.label}
              </a>
            ))}
          </div>

          {/* 分隔线 */}
          <div className="w-full max-w-xs h-[1px] bg-gradient-to-r from-transparent via-border to-transparent mb-6" />

          {/* 版权 */}
          <p className="text-xs text-muted-foreground/60">
            © {new Date().getFullYear()} {t('footer.copyright')}
          </p>
        </div>
      </div>
    </footer>
  );
}
