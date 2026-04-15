import React from 'react';
import { motion } from 'framer-motion';
import Card from '../common/Card';

const Introduction: React.FC = () => {
  return (
    <motion.div 
      className="py-16 px-4"
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true }}
      transition={{ duration: 0.8 }}
    >
      <div className="max-w-6xl mx-auto">
        <h2 className="text-3xl font-bold mb-12 text-center text-white">
          测评原理
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.2, duration: 0.6 }}
          >
            <Card className="h-full">
              <h3 className="text-xl font-semibold mb-4 text-purple-300">MBTI性格类型</h3>
              <p className="text-gray-300">
                基于迈尔斯-布里格斯类型指标，评估你在四个维度上的偏好：外向/内向、感觉/直觉、思维/情感、判断/感知。
              </p>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.4, duration: 0.6 }}
          >
            <Card className="h-full">
              <h3 className="text-xl font-semibold mb-4 text-yellow-300">SBTI性格类型</h3>
              <p className="text-gray-300">
                基于Keirsey气质类型，将人格分为四种类型：艺术家型、守护者型、理想主义型和理性主义型。
              </p>
            </Card>
          </motion.div>
          
          <motion.div
            initial={{ y: 50, opacity: 0 }}
            whileInView={{ y: 0, opacity: 1 }}
            viewport={{ once: true }}
            transition={{ delay: 0.6, duration: 0.6 }}
          >
            <Card className="h-full">
              <h3 className="text-xl font-semibold mb-4 text-blue-300">星座元素</h3>
              <p className="text-gray-300">
                基于黄道十二宫的元素属性（火、土、风、水），评估你的性格特质和行为模式。
              </p>
            </Card>
          </motion.div>
        </div>
        
        <motion.div
          initial={{ y: 50, opacity: 0 }}
          whileInView={{ y: 0, opacity: 1 }}
          viewport={{ once: true }}
          transition={{ delay: 0.8, duration: 0.6 }}
          className="mt-12"
        >
          <Card>
            <h3 className="text-xl font-semibold mb-4 text-green-300">网络文学特质</h3>
            <p className="text-gray-300">
              评估你在升级成长、金手指、逆袭和幸运值等网络文学常见元素上的倾向，匹配最适合你的网络小说主角。
            </p>
          </Card>
        </motion.div>
      </div>
    </motion.div>
  );
};

export default Introduction;