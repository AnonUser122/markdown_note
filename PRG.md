Markdown Note App - PRD
1. 产品概述
1.1 产品名称

Markdown Note App

1.2 产品定位

一个轻量级、本地化的 Markdown 笔记应用，帮助用户快速记录、编辑和预览 Markdown 内容，无需后端服务，所有数据存储在浏览器 LocalStorage 中。

1.3 产品目标

提供：

Markdown 实时编辑
实时预览渲染
本地笔记管理
代码高亮
Markdown 文件导入查看

适合作为：

开发笔记工具
技术文档编辑器
Markdown 学习工具
2. 用户故事
用户故事1

作为用户，

我希望创建新的 Markdown 笔记，

以便记录内容。

用户故事2

作为用户，

我希望实时看到 Markdown 渲染效果，

以便检查最终展示结果。

用户故事3

作为用户，

我希望搜索历史笔记，

以便快速找到需要的内容。

用户故事4

作为用户，

我希望删除无用笔记，

以便保持笔记列表整洁。

用户故事5

作为用户，

我希望打开本地 Markdown 文件，

以便查看已有文档内容。

用户故事6

作为开发者，

我希望代码块自动高亮，

以便提高技术文档阅读体验。

3. 功能需求
3.1 笔记管理
创建笔记

用户点击：

+ New Note

创建新笔记。

默认：

{
  "id": "uuid",
  "title": "Untitled Note",
  "content": "",
  "createdAt": 1711111111111,
  "updatedAt": 1711111111111
}
编辑笔记

支持修改：

标题
内容

修改后自动保存。

删除笔记

点击删除按钮：

🗑 Delete

弹出确认：

Are you sure to delete this note?

确认后删除。

3.2 笔记列表

显示：

Notes
----------------
React学习
JS笔记
Cursor教程
Markdown技巧

排序规则：

updatedAt DESC

最近编辑的排最前。

3.3 搜索功能

搜索范围：

标题
内容

实时搜索。

示例：

输入：react

结果：
React Hooks
React Router
3.4 Markdown 编辑器

支持：

# Heading

## Heading2

**bold**

*italic*

- list

1. ordered list

[link](url)

![image](url)

```js
console.log("hello")

---

## 3.5 实时预览

布局：

```text
┌───────────────────────────┐
│ 编辑器     │ 预览区域      │
└───────────────────────────┘

输入后即时更新。

无需点击保存。

3.6 Markdown 文件导入

支持：

.md
markdown

点击：

Open File

选择本地文件。

读取内容后：

显示标题
显示内容
自动创建新笔记
3.7 代码高亮

Markdown：

```typescript
const hello = "world";
```

渲染效果：

TypeScript高亮
JavaScript高亮
JSON高亮
CSS高亮
HTML高亮
4. UI设计
页面布局
┌─────────────────────────────────────────────┐
│ Header                                      │
├─────────────────────────────────────────────┤
│ Sidebar │ Editor           │ Preview        │
│          │                  │                │
│ Notes    │ Markdown Input   │ Render Result  │
│ Search   │                  │                │
│ New Note │                  │                │
└─────────────────────────────────────────────┘
Sidebar宽度
280px
编辑器区域
40%
预览区域
60%
5. 非功能需求
性能
1000条笔记以内流畅运行
LocalStorage读写无明显延迟
兼容性

支持：

Chrome
Edge
Safari
Firefox