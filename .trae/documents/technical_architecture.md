## 1. Architecture Design
```mermaid
flowchart TD
    A[Frontend React] --> B[React Components]
    B --> C[State Management]
    C --> D[Local Storage]
    B --> E[Routing]
    B --> F[API Calls]
    F --> G[Static Data]
    G --> H[Questions Data]
    G --> I[Characters Data]
    G --> J[Novels Data]
```

## 2. Technology Description
- Frontend: React@18 + tailwindcss@3 + vite
- Initialization Tool: vite-init
- Backend: None (纯前端实现)
- Database: Local Storage (存储测评结果)
- Additional Libraries: 
  - react-router-dom (路由管理)
  - zustand (状态管理)
  - chart.js (数据可视化)
  - framer-motion (动画效果)

## 3. Route Definitions
| Route | Purpose |
|-------|---------|
| / | 首页，包含欢迎界面和项目介绍 |
| /survey | 问卷页，展示问题和选项 |
| /result | 结果页，展示测评结果和分析 |

## 4. API Definitions
无后端API，所有数据均为静态数据，存储在前端文件中。

## 5. Server Architecture Diagram
无后端服务，纯前端实现。

## 6. Data Model
### 6.1 Data Model Definition
```mermaid
erDiagram
    QUESTION ||--o{ OPTION : has
    OPTION ||--o{ ANSWER : selected
    ANSWER }|--|| RESULT : generates
    RESULT }|--|| CHARACTER : matches
    CHARACTER }|--|| NOVEL : belongs_to
```

### 6.2 Data Definition Language
#### 1. 问题数据结构
```typescript
interface Question {
  id: string;
  text: string;
  type: 'mbti' | 'sbti' | 'horoscope';
  options: Option[];
}

interface Option {
  id: string;
  text: string;
  scores: {
    mbti?: {
      E?: number; I?: number;
      S?: number; N?: number;
      T?: number; F?: number;
      J?: number; P?: number;
    };
    sbti?: {
      // SBTI相关分数
    };
    horoscope?: string; // 星座类型
  };
}
```

#### 2. 小说主角数据结构
```typescript
interface Character {
  id: string;
  name: string;
  novel: string;
  author: string;
  description: string;
  image: string;
  type: 'classic' | 'genre' | 'web';
  webPlatform?: 'qidian' | 'fanqie' | 'other';
  traits: {
    mbti: string;
    sbti?: string;
    horoscope: string;
    webLiteratureTraits?: {
      growth: number; // 成长潜力
      goldenFinger: number; // 金手指程度
      counterattack: number; // 逆袭特质
      luck: number; // 幸运值
    };
  };
  personality: {
    strengths: string[];
    weaknesses: string[];
  };
}

interface Novel {
  id: string;
  title: string;
  author: string;
  description: string;
  type: 'classic' | 'genre' | 'web';
  platform?: 'qidian' | 'fanqie' | 'other';
}
```

#### 3. 测评结果数据结构
```typescript
interface Result {
  userId: string;
  timestamp: number;
  scores: {
    mbti: {
      E: number; I: number;
      S: number; N: number;
      T: number; F: number;
      J: number; P: number;
    };
    sbti?: any;
    horoscope: string;
    webLiteratureTraits: {
      growth: number; // 成长潜力
      goldenFinger: number; // 金手指程度
      counterattack: number; // 逆袭特质
      luck: number; // 幸运值
    };
  };
  matchedCharacter: Character;
  similarity: number;
  breakdown: {
    mbti: number;
    sbti: number;
    horoscope: number;
    webLiteratureTraits: number;
  };
}
```

## 7. 技术实现要点
1. **状态管理**：使用zustand管理全局状态，包括问卷进度、用户答案、测评结果等
2. **数据存储**：使用Local Storage存储用户测评历史
3. **响应式设计**：使用Tailwind CSS实现响应式布局
4. **动画效果**：使用framer-motion实现流畅的页面过渡和交互动画
5. **数据可视化**：使用chart.js实现测评结果的雷达图和条形图
6. **路由管理**：使用react-router-dom实现页面导航
7. **性能优化**：
   - 组件懒加载
   - 数据缓存
   - 减少不必要的重渲染

## 8. 项目结构
```
/src
  /components
    /common
      Button.tsx
      Card.tsx
      ProgressBar.tsx
    /home
      Hero.tsx
      Introduction.tsx
    /survey
      QuestionCard.tsx
      OptionCard.tsx
      Navigation.tsx
    /result
      ResultCard.tsx
      CharacterDetail.tsx
      SimilarityChart.tsx
      ShareButtons.tsx
  /pages
    Home.tsx
    Survey.tsx
    Result.tsx
  /data
    questions.ts
    characters.ts
    novels.ts
  /store
    surveyStore.ts
  /utils
    calculation.ts
    storage.ts
  /hooks
    useSurvey.ts
  App.tsx
  main.tsx
  index.css
```

## 9. 关键算法
### 9.1 相似度计算
1. **MBTI维度计算**：根据用户选择的选项，计算各个MBTI维度的得分
2. **SBTI维度计算**：计算SBTI相关维度的得分
3. **星座匹配**：根据用户选择的选项，确定最匹配的星座
4. **综合相似度**：将各个维度的相似度加权计算，得到最终相似度

### 9.2 主角匹配
1. 遍历所有小说主角
2. 计算用户与每个主角的相似度
3. 选择相似度最高的主角作为匹配结果

## 10. 静态数据设计
1. **问题库**：包含30-40个问题，涵盖MBTI、SBTI、星座三个维度
2. **小说主角库**：包含20-30个著名小说的主角，每个主角包含详细的性格特征和背景信息
3. **小说信息库**：包含主角所属小说的基本信息

## 11. 安全性考虑
1. **数据隐私**：所有数据均存储在本地，不发送到服务器
2. **输入验证**：确保用户输入的有效性
3. **错误处理**：优雅处理各种异常情况

## 12. 部署方案
1. **构建**：使用vite构建生产版本
2. **部署**：可部署到任何静态网站托管服务，如Vercel、Netlify、GitHub Pages等
3. **域名**：可配置自定义域名

## 13. 扩展性考虑
1. **问题库扩展**：可通过修改静态数据文件添加新问题
2. **主角库扩展**：可通过修改静态数据文件添加新的小说主角
3. **功能扩展**：可添加更多的测评维度和分析功能
4. **多语言支持**：可添加国际化支持