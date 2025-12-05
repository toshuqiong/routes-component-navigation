# 更新日志

所有重要的更改都会记录在这个文件中。

格式基于 [Keep a Changelog](https://keepachangelog.com/zh-CN/1.0.0/)，
并且本项目遵循 [语义化版本](https://semver.org/lang/zh-CN/)。

## [1.0.0] - 2024-01-XX

### 新增
- 支持在 `routes.ts` 文件中通过 Ctrl+Click 跳转到组件文件
- 支持 CodeLens 功能，在 `component` 字段上方显示可点击链接
- 自动路径解析，支持多种路径格式
- 支持 TypeScript 和 JavaScript 文件

### 功能
- 路径解析规则：
  - `'./Home'` → `src/pages/Home/index.tsx`
  - `'./GoodManage/GoodList'` → `src/pages/GoodManage/GoodList/index.tsx`
  - `'./Template/'` → `src/pages/Template/index.tsx`
- 支持文件变化监听，自动刷新 CodeLens
