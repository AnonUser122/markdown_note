# AGENTS.md

## 项目介绍

本项目是一个基于 React + TypeScript + Vite 构建的 Markdown 笔记应用。

主要功能：

- 创建笔记
- 编辑笔记
- 删除笔记
- 搜索笔记
- Markdown 实时预览
- Markdown 文件导入
- LocalStorage 数据持久化
- Markdown 代码块语法高亮

项目定位：

一个轻量级、本地化、无后端依赖的 Markdown Note App。

---

# 技术栈

## Core

- React 18+
- TypeScript
- Vite

## Styling

- Tailwind CSS

## Markdown

- react-markdown

## Syntax Highlight

- react-syntax-highlighter

## Storage

- localStorage

---

# AI 开发原则

## 原则 1：优先简单方案

始终选择最简单且可维护的实现。

禁止：

- 过度抽象
- 过度设计
- 提前优化
- 不必要的设计模式

例如：

错误：

```tsx
NoteRepositoryFactory
NoteServiceFactory
StorageProviderFactory