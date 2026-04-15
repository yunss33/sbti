import React, { useState } from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';
import useSurveyStore from '../../store/surveyStore';

const ShareButtons: React.FC = () => {
  const [copySuccess, setCopySuccess] = useState(false);
  const { result } = useSurveyStore();

  const handleShare = async (platform: string) => {
    if (!result || !result.matchedCharacter) return;

    const { matchedCharacter, similarity } = result;
    const shareText = `我是${matchedCharacter.name}！来自《${matchedCharacter.novel}》，匹配度${similarity.toFixed(1)}%。快来测试你是哪本小说的主角吧！`;
    const shareUrl = window.location.origin;

    try {
      if (platform === '复制链接') {
        await navigator.clipboard.writeText(shareUrl);
        setCopySuccess(true);
        setTimeout(() => setCopySuccess(false), 2000);
      } else if (navigator.share) {
        await navigator.share({
          title: '小说主角测评结果',
          text: shareText,
          url: shareUrl
        });
      } else {
        // 降级方案：复制到剪贴板
        await navigator.clipboard.writeText(`${shareText} ${shareUrl}`);
        alert('分享内容已复制到剪贴板');
      }
    } catch (error) {
      console.error('分享失败:', error);
      alert('分享失败，请重试');
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ delay: 0.5, duration: 0.8 }}
    >
      <Card>
        <h3 className="text-xl font-bold mb-4 text-white">
          分享结果
        </h3>
        <div className="flex flex-wrap gap-4">
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleShare('微信')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-green-600 text-white hover:bg-green-700 transition-colors"
          >
            <span>微信</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleShare('微博')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-red-600 text-white hover:bg-red-700 transition-colors"
          >
            <span>微博</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleShare('QQ')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-blue-600 text-white hover:bg-blue-700 transition-colors"
          >
            <span>QQ</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleShare('复制链接')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-600 text-white hover:bg-gray-700 transition-colors"
          >
            <span>{copySuccess ? '复制成功' : '复制链接'}</span>
          </motion.button>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={() => handleShare('系统分享')}
            className="flex items-center gap-2 px-4 py-2 rounded-lg bg-purple-600 text-white hover:bg-purple-700 transition-colors"
          >
            <span>更多分享</span>
          </motion.button>
        </div>
      </Card>
    </motion.div>
  );
};

export default ShareButtons;