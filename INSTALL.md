# 安装说明

## 方式一：本地开发模式（推荐用于测试）

1. 打开 VS Code / Cursor
2. 打开扩展目录：`.vscode-extension`
3. 在扩展目录中运行：
   ```bash
   npm install
   npm run compile
   ```
4. 按 `F5` 启动扩展开发主机
5. 在新打开的窗口中打开项目根目录
6. 打开 `config/routes.ts` 文件，测试功能

## 方式二：打包安装

1. 在扩展目录中运行：
   ```bash
   npm install
   npm run compile
   ```
2. 安装 `vsce`（如果还没有）：
   ```bash
   npm install -g @vscode/vsce
   ```
3. 打包扩展：
   ```bash
   vsce package
   ```
4. 在 VS Code / Cursor 中安装：
   - 打开命令面板（`Ctrl+Shift+P` / `Cmd+Shift+P`）
   - 运行 "Extensions: Install from VSIX..."
   - 选择生成的 `.vsix` 文件

## 方式三：直接使用（最简单）

由于这是项目特定的扩展，你可以：

1. 在项目根目录创建 `.vscode/settings.json`（如果不存在）
2. 添加以下配置来启用扩展：
   ```json
   {
     "typescript.preferences.includePackageJsonAutoImports": "on"
   }
   ```
3. 在 VS Code / Cursor 中打开 `.vscode-extension` 目录
4. 按 `F5` 启动扩展开发主机
5. 在新窗口中打开项目，即可使用

## 验证安装

1. 打开 `config/routes.ts` 文件
2. 将鼠标悬停在任意 `component` 字段的值上（如 `'./Home'`）
3. 按住 `Ctrl`（Mac 上是 `Cmd`）并点击，应该能跳转到对应的文件
4. 或者在 `component` 字段上方应该能看到 CodeLens 链接

## 故障排除

如果扩展不工作：

1. 检查扩展是否已激活：打开输出面板（`Ctrl+Shift+U`），选择 "Log (Extension Host)"，应该能看到 "Routes Component Navigation 扩展已激活" 的日志
2. 确保文件路径正确：扩展会在 `src/pages/` 目录下查找组件文件
3. 重新加载窗口：`Ctrl+Shift+P` → "Developer: Reload Window"

