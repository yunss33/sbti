// 泰山传灯游戏数据

export interface Fortune {
  id: string;
  level: string;
  title: { zh: string; en: string };
  poem: { zh: string; en: string };
  interpretation: { zh: string; en: string };
}

export interface Character {
  id: string;
  name: { zh: string; en: string };
  era: { zh: string; en: string };
  background: { zh: string; en: string };
  personality: { zh: string; en: string };
  goal: { zh: string; en: string };
  storyPrompt: { zh: string; en: string };
}

export interface Knowledge {
  id: string;
  title: { zh: string; en: string };
  content: { zh: string; en: string };
}

export interface Task {
  id: string;
  type: string;
  typeLabel: { zh: string; en: string };
  title: { zh: string; en: string };
  description: { zh: string; en: string };
  icon: string;
}

// 签文数据
export const fortunes: Fortune[] = [
  {
    id: 'f1',
    level: '上上签',
    title: { zh: '鸿运当头', en: 'Great Fortune' },
    poem: { zh: '云开见日照九霄，龙腾虎跃正当朝', en: 'Clouds part to reveal the sun, dragons soar in glory' },
    interpretation: { zh: '前路光明，诸事如意，贵人相助', en: 'Bright path ahead, all wishes fulfilled' },
  },
  {
    id: 'f2',
    level: '上签',
    title: { zh: '一帆风顺', en: 'Smooth Sailing' },
    poem: { zh: '春风得意马蹄疾，一日看尽长安花', en: 'Spring winds favor the swift horse' },
    interpretation: { zh: '顺势而为，把握机遇，步步高升', en: 'Seize opportunities, rise steadily' },
  },
  {
    id: 'f3',
    level: '中上签',
    title: { zh: '厚积薄发', en: 'Steady Growth' },
    poem: { zh: '十年磨剑今出鞘，一鸣惊人天下知', en: 'Years of preparation lead to breakthrough' },
    interpretation: { zh: '积累已够，时机将至，保持耐心', en: 'Preparation complete, timing approaches' },
  },
  {
    id: 'f4',
    level: '中签',
    title: { zh: '稳中求进', en: 'Steady Progress' },
    poem: { zh: '行船不怕顺水流，只怕心急乱了头', en: 'Patience guides the boat through calm waters' },
    interpretation: { zh: '稳扎稳打，不急不躁，终有所成', en: 'Steady effort leads to success' },
  },
  {
    id: 'f5',
    level: '中下签',
    title: { zh: '柳暗花明', en: 'Hidden Light' },
    poem: { zh: '山重水复疑无路，柳暗花明又一村', en: 'When the path seems lost, a new way appears' },
    interpretation: { zh: '困难只是暂时，转机即将来临', en: 'Difficulties are temporary, change comes' },
  },
  {
    id: 'f6',
    level: '下签',
    title: { zh: '韬光养晦', en: 'Bide Your Time' },
    poem: { zh: '潜龙勿用待时机，蛰伏深处待天明', en: 'The hidden dragon waits for its moment' },
    interpretation: { zh: '此时宜静不宜动，修炼自身等待时机', en: 'Rest and prepare, the time will come' },
  },
];

// 角色数据
export const characters: Character[] = [
  {
    id: 'c1',
    name: { zh: '秦军虎贲', en: 'Qin Tiger Guard' },
    era: { zh: '秦朝 · 公元前219年', en: 'Qin Dynasty · 219 BC' },
    background: { zh: '我是秦始皇的精锐护卫，随皇帝东巡泰山封禅。这是统一天下后的第一次大典，我必须守护这历史性的时刻。', en: 'I am an elite guard of Emperor Qin, protecting the first Feng Shan ceremony after unification.' },
    personality: { zh: '忠诚、勇猛、纪律严明', en: 'Loyal, Fierce, Disciplined' },
    goal: { zh: '守护皇帝安全，见证封禅大典', en: 'Protect the Emperor, witness the ceremony' },
    storyPrompt: { zh: '作为虎贲，你将如何在泰山完成使命？', en: 'As a Tiger Guard, how will you fulfill your duty?' },
  },
  {
    id: 'c2',
    name: { zh: '汉代儒生', en: 'Han Scholar' },
    era: { zh: '汉朝 · 公元前110年', en: 'Han Dynasty · 110 BC' },
    background: { zh: '我是追随汉武帝封禅的儒生，负责记录仪式和祭文。泰山是天人合一之所，我将用笔墨传承这神圣时刻。', en: 'I am a scholar documenting Emperor Wu\'s Feng Shan ceremony with brush and ink.' },
    personality: { zh: '博学、严谨、追求真理', en: 'Learned, Rigorous, Truth-seeking' },
    goal: { zh: '记录封禅盛典，传承文化经典', en: 'Document the ceremony, preserve culture' },
    storyPrompt: { zh: '作为儒生，你将如何用文字记录泰山？', en: 'As a scholar, how will you chronicle Taishan?' },
  },
  {
    id: 'c3',
    name: { zh: '唐代诗人', en: 'Tang Poet' },
    era: { zh: '唐朝 · 公元736年', en: 'Tang Dynasty · 736 AD' },
    background: { zh: '我是盛唐的诗人，来泰山寻找灵感。"会当凌绝顶，一览众山小"——这座山激发了无数诗篇。', en: 'I am a poet of the Tang golden age, seeking inspiration from Taishan\'s majesty.' },
    personality: { zh: '浪漫、豪放、才华横溢', en: 'Romantic, Bold, Talented' },
    goal: { zh: '创作流传千古的诗篇', en: 'Create timeless poetry' },
    storyPrompt: { zh: '作为诗人，泰山将给你怎样的诗意？', en: 'As a poet, what verses will Taishan inspire?' },
  },
  {
    id: 'c4',
    name: { zh: '宋代商人', en: 'Song Merchant' },
    era: { zh: '宋朝 · 公元1008年', en: 'Song Dynasty · 1008 AD' },
    background: { zh: '我是丝绸之路的商人，来泰山朝拜碧霞元君，祈求生意兴隆。信仰与商业，在这里交汇。', en: 'I am a Silk Road merchant, praying to Lady Bixia for prosperity.' },
    personality: { zh: '精明、虔诚、善于交际', en: 'Shrewd, Devout, Sociable' },
    goal: { zh: '祈福求财，拓展商路', en: 'Seek blessings and new opportunities' },
    storyPrompt: { zh: '作为商人，你将如何在泰山寻得机缘？', en: 'As a merchant, what fortune will you seek?' },
  },
  {
    id: 'c5',
    name: { zh: '明代香客', en: 'Ming Pilgrim' },
    era: { zh: '明朝 · 公元1420年', en: 'Ming Dynasty · 1420 AD' },
    background: { zh: '我是普通百姓，带着家人的期盼来泰山进香。碧霞元君保佑子孙，这是我们世代相传的信仰。', en: 'I am a common pilgrim, carrying family hopes to worship Lady Bixia.' },
    personality: { zh: '虔诚、朴实、坚韧', en: 'Devout, Simple, Resilient' },
    goal: { zh: '完成朝圣，为家人祈福', en: 'Complete pilgrimage, bless the family' },
    storyPrompt: { zh: '作为香客，你将为谁祈福？', en: 'As a pilgrim, for whom do you pray?' },
  },
  {
    id: 'c6',
    name: { zh: '当代旅者', en: 'Modern Traveler' },
    era: { zh: '当代 · 公元2024年', en: 'Modern Day · 2024 AD' },
    background: { zh: '我是现代的旅行者，带着好奇和敬畏来到泰山。穿越千年的历史，我要找到属于自己的故事。', en: 'I am a modern traveler, bridging ancient wisdom and contemporary spirit.' },
    personality: { zh: '好奇、开放、追求体验', en: 'Curious, Open, Experience-seeking' },
    goal: { zh: '体验历史，创造独特记忆', en: 'Experience history, create unique memories' },
    storyPrompt: { zh: '作为现代人，你将如何与古人对话？', en: 'As a modern soul, how will you connect with the ancients?' },
  },
];

// 泰山知识
export const knowledge: Knowledge[] = [
  { id: 'k1', title: { zh: '五岳独尊', en: 'Supreme of Five' }, content: { zh: '泰山被誉为"五岳独尊"，海拔1545米，虽非最高，却因其文化地位成为中华民族的精神象征。', en: 'Taishan is the "Supreme of Five Sacred Mountains" and a spiritual symbol of China.' } },
  { id: 'k2', title: { zh: '封禅大典', en: 'Feng Shan Ceremony' }, content: { zh: '72位帝王曾登泰山祭天，其中6位举行封禅大典。"封"祭天于山顶，"禅"祭地于山下。', en: '72 emperors climbed Taishan; 6 performed the sacred Feng Shan ritual.' } },
  { id: 'k3', title: { zh: '碧霞元君', en: 'Lady Bixia' }, content: { zh: '碧霞元君是泰山女神，民间称"泰山奶奶"。她保佑子嗣平安，是北方最重要的民间信仰之一。', en: 'Lady Bixia, the goddess of Taishan, blesses families and children.' } },
  { id: 'k4', title: { zh: '十八盘天梯', en: 'Eighteen Bends' }, content: { zh: '十八盘是登顶的最后一段，共1600多级台阶。"紧十八、慢十八、不紧不慢又十八"形容其艰险。', en: 'The 1600+ steps of Eighteen Bends test every climber\'s spirit.' } },
  { id: 'k5', title: { zh: '泰山日出', en: 'Taishan Sunrise' }, content: { zh: '泰山日出是四大奇观之首。在日观峰等待第一缕阳光，象征着希望与新生。', en: 'Taishan sunrise symbolizes hope and rebirth.' } },
  { id: 'k6', title: { zh: '石敢当', en: 'Stone Guardian' }, content: { zh: '"泰山石敢当"是最古老的辟邪符号之一。泰山之石被认为有镇宅驱邪的神力。', en: 'Taishan Stone Guardian wards off evil across East Asia.' } },
];

// 任务数据
const checkinTasks: Task[] = [
  { id: 'ck1', type: 'checkin', typeLabel: { zh: '打卡', en: 'Check-in' }, title: { zh: '南天门', en: 'South Heaven Gate' }, description: { zh: '到达南天门，感受"天门"的壮观', en: 'Reach South Heaven Gate' }, icon: '🚩' },
  { id: 'ck2', type: 'checkin', typeLabel: { zh: '打卡', en: 'Check-in' }, title: { zh: '十八盘', en: 'Eighteen Bends' }, description: { zh: '征服1600级台阶', en: 'Conquer 1600 steps' }, icon: '🏔️' },
  { id: 'ck3', type: 'checkin', typeLabel: { zh: '打卡', en: 'Check-in' }, title: { zh: '玉皇顶', en: 'Jade Emperor Peak' }, description: { zh: '登顶泰山之巅', en: 'Reach the summit' }, icon: '⛰️' },
  { id: 'ck4', type: 'checkin', typeLabel: { zh: '打卡', en: 'Check-in' }, title: { zh: '碧霞祠', en: 'Bixia Temple' }, description: { zh: '参拜泰山女神', en: 'Visit Lady Bixia Temple' }, icon: '🙏' },
];

const torchTasks: Task[] = [
  { id: 'tr1', type: 'torch', typeLabel: { zh: '传火', en: 'Torch' }, title: { zh: '知识传递', en: 'Pass Knowledge' }, description: { zh: '向3位陌生人分享泰山知识', en: 'Share Taishan knowledge with 3 strangers' }, icon: '🔥' },
  { id: 'tr2', type: 'torch', typeLabel: { zh: '传火', en: 'Torch' }, title: { zh: '邀请同行', en: 'Invite Others' }, description: { zh: '邀请3位朋友来体验泰山传灯', en: 'Invite 3 friends to try Taishan Torch' }, icon: '🔥' },
  { id: 'tr3', type: 'torch', typeLabel: { zh: '传火', en: 'Torch' }, title: { zh: '社交分享', en: 'Social Share' }, description: { zh: '在社交媒体分享你的泰山故事', en: 'Share your Taishan story online' }, icon: '🔥' },
];

const cultureTasks: Task[] = [
  { id: 'cl1', type: 'culture', typeLabel: { zh: '文化', en: 'Culture' }, title: { zh: '石刻探秘', en: 'Stone Inscriptions' }, description: { zh: '找到并拍摄3处古代石刻', en: 'Find and photograph 3 ancient inscriptions' }, icon: '🪨' },
  { id: 'cl2', type: 'culture', typeLabel: { zh: '文化', en: 'Culture' }, title: { zh: '与挑夫交谈', en: 'Talk to Porters' }, description: { zh: '了解泰山挑夫的故事', en: 'Learn about mountain porters' }, icon: '💪' },
  { id: 'cl3', type: 'culture', typeLabel: { zh: '文化', en: 'Culture' }, title: { zh: '祈福仪式', en: 'Prayer Ritual' }, description: { zh: '在庙宇中敬香祈福', en: 'Offer incense at a temple' }, icon: '🕯️' },
];

const travelTasks: Task[] = [
  { id: 'tv1', type: 'travel', typeLabel: { zh: '旅行', en: 'Travel' }, title: { zh: '品尝美食', en: 'Local Food' }, description: { zh: '品尝泰山煎饼等特色小吃', en: 'Try Taishan local delicacies' }, icon: '🍜' },
  { id: 'tv2', type: 'travel', typeLabel: { zh: '旅行', en: 'Travel' }, title: { zh: '日出守望', en: 'Sunrise Watch' }, description: { zh: '在日观峰等待泰山日出', en: 'Watch sunrise at Sun-viewing Peak' }, icon: '🌅' },
  { id: 'tv3', type: 'travel', typeLabel: { zh: '旅行', en: 'Travel' }, title: { zh: '风景摄影', en: 'Photography' }, description: { zh: '拍摄5张泰山美景', en: 'Capture 5 scenic photos' }, icon: '📸' },
];

const challengeTasks: Task[] = [
  { id: 'ch1', type: 'challenge', typeLabel: { zh: '挑战', en: 'Challenge' }, title: { zh: '夜间登山', en: 'Night Climb' }, description: { zh: '夜间登山看日出', en: 'Climb at night for sunrise' }, icon: '🌙' },
  { id: 'ch2', type: 'challenge', typeLabel: { zh: '挑战', en: 'Challenge' }, title: { zh: '静默冥想', en: 'Meditation' }, description: { zh: '在山顶静坐冥想10分钟', en: 'Meditate for 10 minutes at summit' }, icon: '🧘' },
];

// 获取8个任务（1个传火必选 + 7个随机）
export function getTasksForCharacter(): Task[] {
  const result: Task[] = [];
  
  // 1个传火任务必选
  const torch = torchTasks[Math.floor(Math.random() * torchTasks.length)];
  result.push(torch);
  
  // 从其他任务池随机选7个
  const otherTasks = [...checkinTasks, ...cultureTasks, ...travelTasks, ...challengeTasks];
  const shuffled = otherTasks.sort(() => 0.5 - Math.random());
  result.push(...shuffled.slice(0, 7));
  
  return result;
}

export function getRandomFortune(): Fortune {
  return fortunes[Math.floor(Math.random() * fortunes.length)];
}

export function getRandomCharacter(): Character {
  return characters[Math.floor(Math.random() * characters.length)];
}

export function getRandomKnowledge(): Knowledge {
  return knowledge[Math.floor(Math.random() * knowledge.length)];
}
