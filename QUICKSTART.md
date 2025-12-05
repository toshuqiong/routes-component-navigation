# 快速开始

## 最简单的使用方法

1. **打开扩展目录**
   ```bash
   cd .vscode-extension
   ```

2. **安装依赖**
   ```bash
   npm install
   ```

3. **编译扩展**
   ```bash
   npm run compile
   ```

4. **启动扩展**
   
   **步骤 4.1：打开扩展目录**
   - 在 VS Code / Cursor 中，点击菜单栏的 `文件` → `打开文件夹...`（Mac）或 `File` → `Open Folder...`（Windows/Linux）
   - 或者使用快捷键 `Cmd+O`（Mac）或 `Ctrl+K Ctrl+O`（Windows/Linux）
   - 导航到项目目录，选择 `.vscode-extension` 文件夹并打开
   - 或者直接在终端中运行：`code .vscode-extension`（VS Code）或 `cursor .vscode-extension`（Cursor）
   
   **步骤 4.2：启动扩展开发主机**
   - 确保当前窗口显示的是 `.vscode-extension` 目录的内容
   - 按 `F5` 键（如果 F5 被其他功能占用，可以按 `Fn+F5`）
   - 或者点击菜单栏的 `运行` → `启动调试`（Mac）或 `Run` → `Start Debugging`（Windows/Linux）
   - 或者使用命令面板：按 `Cmd+Shift+P`（Mac）或 `Ctrl+Shift+P`（Windows/Linux），输入 "Debug: Start Debugging" 并回车
   
   **步骤 4.3：在新窗口中打开项目根目录**
   - 按 F5 后，会自动打开一个新的 VS Code / Cursor 窗口（标题栏显示 "[扩展开发主机]"）
   - 在这个新窗口中：
     - 点击菜单栏的 `文件` → `打开文件夹...`（Mac）或 `File` → `Open Folder...`（Windows/Linux）
     - 或者使用快捷键 `Cmd+O`（Mac）或 `Ctrl+K Ctrl+O`（Windows/Linux）
     - 导航到项目根目录（`/Users/qiongshu/Documents/yike/project/slh_factory_web`）并打开
   - 现在这个新窗口就是运行扩展的环境，可以在这里测试扩展功能

5. **测试功能**
   - 打开 `config/routes.ts` 文件
   - 找到任意 `component` 字段（如第 13 行的 `component: './Login'`）
   - **方式一**：按住 `Ctrl`（Mac 上是 `Cmd`）并点击 `'./Login'`，应该能跳转到 `src/pages/Login/index.tsx`
   - **方式二**：在 `component` 字段上方应该能看到一个链接，点击即可跳转

## 功能演示

### Ctrl+Click 跳转
```
{
  name: '登录',
  path: '/login',
  component: './Login',  // ← 按住 Ctrl 并点击这里
  layout: false,
}
```

### CodeLens 链接
```
🔗 ./Login → src/pages/Login/index.tsx  // ← 点击这个链接
{
  name: '登录',
  path: '/login',
  component: './Login',
  layout: false,
}
```

## 支持的路径格式

- `'./Home'` → `src/pages/Home/index.tsx`
- `'./GoodManage/GoodList'` → `src/pages/GoodManage/GoodList/index.tsx`
- `'./Template/'` → `src/pages/Template/index.tsx`
- `'./Design/Add'` → `src/pages/Design/Add/index.tsx`

## 常见问题

**Q: 点击后没有跳转？**
A: 确保：
1. 扩展已正确编译（运行 `npm run compile`）
2. 文件路径正确（组件文件在 `src/pages/` 目录下）
3. 重新加载窗口（`Ctrl+Shift+P` → "Developer: Reload Window"）

**Q: 看不到 CodeLens 链接？**
A: 确保：
1. CodeLens 功能已启用（VS Code 设置中搜索 "CodeLens"）
2. 扩展已激活（查看输出面板的日志）

**Q: 如何禁用 CodeLens？**
A: 可以在扩展设置中禁用，或者直接在 VS Code 设置中关闭 CodeLens 功能。
