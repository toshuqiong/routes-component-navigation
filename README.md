# Routes Component Navigation

一个 VS Code / Cursor 扩展，支持在 `routes.ts` 文件中点击 `component` 字段跳转到对应的组件文件。

## 功能特性

1. **Ctrl+Click 跳转**：在 `routes.ts` 文件中，按住 Ctrl（Mac 上是 Cmd）并点击 `component` 字段的值，即可跳转到对应的组件文件。

2. **CodeLens 链接**：在 `component` 字段上方会显示一个可点击的链接，点击即可跳转到对应的文件。

3. **自动路径解析**：自动将相对路径（如 `'./Home'`）解析为实际的文件路径（如 `src/pages/Home/index.tsx`）。

## 安装方法

### 方法一：从 GitHub Releases 安装（推荐）

1. 访问 [GitHub Releases](https://github.com/your-github-username/routes-component-navigation/releases)
2. 下载最新版本的 `.vsix` 文件
3. 在 Cursor / VS Code 中：
   - 打开命令面板：`Cmd+Shift+P`（Mac）或 `Ctrl+Shift+P`（Windows）
   - 输入：`Extensions: Install from VSIX...`
   - 选择下载的 `.vsix` 文件
   - 重新加载窗口：`Developer: Reload Window`

### 方法二：开发模式（用于测试）

1. 克隆仓库：
   ```bash
   git clone https://github.com/your-github-username/routes-component-navigation.git
   cd routes-component-navigation
   ```

2. 安装依赖并编译：
   ```bash
   npm install
   npm run compile
   ```

3. 在 VS Code / Cursor 中打开扩展目录，按 `F5` 启动扩展开发主机

## 使用方法

### 使用方式

1. **方式一：Ctrl+Click**
   - 打开 `config/routes.ts` 文件
   - 将鼠标悬停在 `component` 字段的值上（如 `'./Home'`）
   - 按住 `Ctrl`（Mac 上是 `Cmd`）并点击
   - 即可跳转到对应的组件文件

2. **方式二：CodeLens 链接**
   - 打开 `config/routes.ts` 文件
   - 在 `component` 字段上方会显示一个链接，如 `🔗 跳转到 index.tsx`
   - 点击该链接即可跳转到对应的文件

## 路径解析规则

扩展会按照以下顺序查找文件：

1. `src/pages/{componentPath}/index.tsx`
2. `src/pages/{componentPath}/index.ts`
3. `src/pages/{componentPath}.tsx`
4. `src/pages/{componentPath}.ts`

例如：
- `component: './Home'` → `src/pages/Home/index.tsx`
- `component: './GoodManage/GoodList'` → `src/pages/GoodManage/GoodList/index.tsx`
- `component: './Template/'` → `src/pages/Template/index.tsx`

## 开发

### 编译

```bash
cd .vscode-extension
npm install
npm run compile
```

### 调试

1. 在 VS Code / Cursor 中打开扩展目录
2. 按 `F5` 启动扩展开发主机
3. 在新窗口中打开项目，测试扩展功能

## 许可证

MIT

