# 发布指南

## 准备工作

### 1. 创建 GitHub 仓库

1. 登录 GitHub
2. 点击右上角的 `+` → `New repository`
3. 填写仓库信息：
   - Repository name: `routes-component-navigation`
   - Description: `支持在 routes.ts 中点击 component 字段跳转到对应的组件文件`
   - 选择 Public（公开）或 Private（私有）
   - **不要**勾选 "Initialize this repository with a README"
4. 点击 "Create repository"

### 2. 更新 package.json

在 `.vscode-extension/package.json` 中，将以下字段替换为你的 GitHub 信息：

```json
{
  "publisher": "your-github-username",  // 替换为你的 GitHub 用户名
  "repository": {
    "type": "git",
    "url": "https://github.com/your-github-username/routes-component-navigation.git"
  },
  "bugs": {
    "url": "https://github.com/your-github-username/routes-component-navigation/issues"
  },
  "homepage": "https://github.com/your-github-username/routes-component-navigation#readme"
}
```

### 3. 安装 vsce（VS Code Extension Manager）

```bash
npm install -g @vscode/vsce
```

## 发布方式

### 方式一：手动发布到 GitHub Releases（推荐）

#### 步骤 1：初始化 Git 仓库

```bash
cd .vscode-extension
git init
git add .
git commit -m "Initial commit"
```

#### 步骤 2：连接到 GitHub 仓库

```bash
git remote add origin https://github.com/your-github-username/routes-component-navigation.git
git branch -M main
git push -u origin main
```

#### 步骤 3：创建发布版本

1. **更新版本号**（在 `package.json` 中）：
   ```json
   {
     "version": "1.0.1"  // 递增版本号
   }
   ```

2. **编译扩展**：
   ```bash
   npm run compile
   ```

3. **打包扩展**：
   ```bash
   npm run package
   ```
   这会生成 `routes-component-navigation-1.0.1.vsix` 文件

4. **提交更改**：
   ```bash
   git add .
   git commit -m "Release v1.0.1"
   git push
   ```

5. **创建 Git 标签**：
   ```bash
   git tag v1.0.1
   git push origin v1.0.1
   ```

6. **创建 GitHub Release**：
   - 访问：`https://github.com/your-github-username/routes-component-navigation/releases`
   - 点击 "Create a new release"
   - Tag version: 选择 `v1.0.1`
   - Release title: `v1.0.1`
   - Description: 填写更新说明
   - 上传 `routes-component-navigation-1.0.1.vsix` 文件
   - 点击 "Publish release"

### 方式二：使用 GitHub Actions 自动发布

如果你已经配置了 GitHub Actions（`.github/workflows/release.yml`），只需要：

1. **更新版本号**（在 `package.json` 中）
2. **提交并推送**：
   ```bash
   git add .
   git commit -m "Release v1.0.1"
   git push
   ```
3. **创建并推送标签**：
   ```bash
   git tag v1.0.1
   git push origin v1.0.1
   ```
4. GitHub Actions 会自动构建并创建 Release

### 方式三：发布到 VS Code Marketplace（可选）

如果你想发布到 VS Code Marketplace，需要：

1. **创建 Azure DevOps 账户**（如果还没有）：
   - 访问：https://dev.azure.com
   - 使用 Microsoft 账户登录

2. **创建 Personal Access Token**：
   - 访问：https://dev.azure.com/{your-org}/_usersSettings/tokens
   - 创建新令牌，权限选择 "Custom defined" → "Marketplace" → "Manage"
   - 复制令牌

3. **创建 Publisher**：
   - 访问：https://marketplace.visualstudio.com/manage
   - 创建新的 Publisher（名称需要唯一）

4. **更新 package.json**：
   ```json
   {
     "publisher": "your-publisher-name"  // 替换为你的 Publisher 名称
   }
   ```

5. **发布**：
   ```bash
   vsce publish
   ```
   输入你的 Personal Access Token

## 在 Cursor 中安装

### 方法一：从 GitHub Releases 安装（推荐）

1. **下载 .vsix 文件**：
   - 访问 GitHub Releases 页面
   - 下载最新版本的 `.vsix` 文件

2. **在 Cursor 中安装**：
   - 打开命令面板：`Cmd+Shift+P`（Mac）或 `Ctrl+Shift+P`（Windows）
   - 输入：`Extensions: Install from VSIX...`
   - 选择下载的 `.vsix` 文件
   - 点击 "Install"

3. **重新加载窗口**：
   - 命令面板：`Developer: Reload Window`

### 方法二：从本地安装

如果你在本地开发：

1. **编译扩展**：
   ```bash
   cd .vscode-extension
   npm install
   npm run compile
   npm run package
   ```

2. **安装**：
   - 命令面板：`Extensions: Install from VSIX...`
   - 选择生成的 `.vsix` 文件

### 方法三：开发模式（用于测试）

1. 打开 `.vscode-extension` 目录
2. 按 `F5` 启动扩展开发主机
3. 在新窗口中测试扩展

## 版本管理

遵循 [语义化版本](https://semver.org/lang/zh-CN/)：

- **主版本号（MAJOR）**：不兼容的 API 修改
- **次版本号（MINOR）**：向下兼容的功能性新增
- **修订号（PATCH）**：向下兼容的问题修正

示例：
- `1.0.0` → `1.0.1`：修复 bug
- `1.0.1` → `1.1.0`：新增功能
- `1.1.0` → `2.0.0`：重大更新

## 更新日志

在 `CHANGELOG.md` 中记录每次更新的内容：

```markdown
# 更新日志

## [1.0.1] - 2024-01-XX
### 修复
- 修复了路径解析的问题

## [1.0.0] - 2024-01-XX
### 新增
- 支持 Ctrl+Click 跳转
- 支持 CodeLens 链接
```

## 常见问题

### Q: 发布时提示 "publisher 不存在"？
A: 需要先在 VS Code Marketplace 创建 Publisher，或者使用 GitHub Releases 方式发布。

### Q: 如何更新已发布的扩展？
A: 更新版本号，重新打包，上传新的 `.vsix` 文件到 GitHub Releases。

### Q: 可以在多个项目中共享这个扩展吗？
A: 可以，发布到 GitHub 后，任何人都可以从 Releases 下载安装。

## 参考链接

- [VS Code Extension API](https://code.visualstudio.com/api)
- [vsce 文档](https://github.com/microsoft/vscode-vsce)
- [语义化版本](https://semver.org/)
