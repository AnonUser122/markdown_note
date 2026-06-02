# Markdown 笔记

一个轻量级、本地化、无后端依赖的 Markdown 笔记应用。

Demo地址：https://anonuser122.github.io/markdown_note/

## 功能特性

- ✍️ Markdown 实时编辑与预览
- 💾 本地 LocalStorage 数据持久化
- 🔍 笔记标题与正文搜索
- 📁 导入本地 Markdown 文件
- 🎨 代码块语法高亮
- 🌙 现代简洁的工具型 UI

## 技术栈

- React 18
- TypeScript
- Vite
- Tailwind CSS
- react-markdown
- react-syntax-highlighter

## 本地开发

```bash
# 安装依赖
npm install

# 启动开发服务器
npm run dev

# 构建生产版本
npm run build

# 预览生产构建
npm run preview
```

## 在线访问

访问 [GitHub Pages 部署地址](https://你的用户名.github.io/markdown_note/) 开始使用。

## 项目结构

```
src/
├── components/       # React 组件
│   ├── Editor/      # Markdown 编辑器
│   ├── Header/      # 页头
│   ├── Preview/     # Markdown 预览
│   └── Sidebar/     # 侧边栏
├── hooks/           # 自定义 React Hooks
├── pages/           # 页面组件
├── types/           # TypeScript 类型定义
└── utils/           # 工具函数
```

## 数据存储

所有笔记数据存储在浏览器的 LocalStorage 中，不会上传到任何服务器。

## 支持的 Markdown 语法

- 标题（H1-H3）
- 粗体、斜体
- 有序列表、无序列表
- 链接、图片
- 代码块（支持 JavaScript、TypeScript、JSON、CSS、HTML）
- 行内代码
- 引用块
- 分割线

## 许可证

MIT License
