# 小说主角性格测评小程序

一款基于 MBTI 与大五人格理论的互动性格测试应用，通过有趣的小说角色场景选择题，帮助用户探索自己的性格特征。

## 功能特点

- **丰富题库**：涵盖行为模式、社交场景、压力应对、价值观等多维度心理题目
- **经典角色**：包含网络文学、经典名著、类型小说中的 40+ 角色人物
- **精准分析**：基于大五人格模型 (OCEAN) 和 MBTI 理论进行性格分析
- **趣味体验**：流畅的动画效果和沉浸式答题体验
- **即时分享**：测试完成后可生成并分享专属性格报告

## 技术栈

- **前端框架**：React 18 + TypeScript
- **构建工具**：Vite
- **样式方案**：Tailwind CSS
- **状态管理**：Zustand
- **动画效果**：Framer Motion

## 本地运行

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build
```

## 项目结构

```
src/
├── components/          # UI 组件
│   ├── common/         # 通用组件
│   ├── home/           # 首页组件
│   ├── result/         # 结果页组件
│   └── survey/         # 答题页组件
├── data/               # 静态数据
│   ├── characters/    # 角色数据
│   └── questions/      # 题库数据
├── hooks/              # 自定义 Hooks
├── pages/              # 页面组件
└── store/              # 状态管理
```

## License

MIT
