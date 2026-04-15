import questions from './src/data/questions/index';
import type { Question } from './src/data/questions/index';

console.log('问题库统计:');
console.log('========================================');
console.log(`总问题数: ${questions.length}`);
console.log('');

const categoryCount: Record<string, number> = {};
questions.forEach(q => {
  categoryCount[q.category] = (categoryCount[q.category] || 0) + 1;
});

console.log('按分类统计:');
Object.entries(categoryCount).forEach(([category, count]) => {
  console.log(`- ${category}: ${count}个`);
});

console.log('');
console.log('问题预览:');
console.log('========================================');
questions.slice(0, 5).forEach((q, i) => {
  console.log(`${i + 1}. ${q.text}`);
});
