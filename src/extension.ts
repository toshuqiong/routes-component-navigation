import * as vscode from 'vscode';
import * as path from 'path';
import * as fs from 'fs';

/**
 * 解析 component 路径，转换为实际文件路径
 */
function resolveComponentPath(componentPath: string, workspaceRoot: string): string | null {
  // 移除开头的 './' 和结尾的 '/'
  let cleanPath = componentPath.replace(/^\.\//, '').replace(/\/$/, '');
  
  // 构建可能的文件路径
  const possiblePaths = [
    path.join(workspaceRoot, 'src', 'pages', cleanPath, 'index.tsx'),
    path.join(workspaceRoot, 'src', 'pages', cleanPath, 'index.ts'),
    path.join(workspaceRoot, 'src', 'pages', `${cleanPath}.tsx`),
    path.join(workspaceRoot, 'src', 'pages', `${cleanPath}.ts`),
  ];

  // 查找存在的文件
  for (const filePath of possiblePaths) {
    if (fs.existsSync(filePath)) {
      return filePath;
    }
  }

  return null;
}

/**
 * 从文档中提取所有 component 字段的位置
 */
function findComponentProperties(document: vscode.TextDocument): Array<{ range: vscode.Range; componentPath: string }> {
  const text = document.getText();
  const results: Array<{ range: vscode.Range; componentPath: string }> = [];
  
  // 匹配 component: './xxx' 或 component: "./xxx"
  const componentRegex = /component:\s*['"]([^'"]+)['"]/g;
  let match;
  
  while ((match = componentRegex.exec(text)) !== null) {
    const componentPath = match[1];
    const startPos = document.positionAt(match.index + match[0].indexOf(componentPath));
    const endPos = document.positionAt(match.index + match[0].indexOf(componentPath) + componentPath.length);
    const range = new vscode.Range(startPos, endPos);
    
    results.push({ range, componentPath });
  }
  
  return results;
}

/**
 * Definition Provider - 支持 Ctrl+Click 跳转
 */
class RoutesDefinitionProvider implements vscode.DefinitionProvider {
  provideDefinition(
    document: vscode.TextDocument,
    position: vscode.Position,
    token: vscode.CancellationToken
  ): vscode.ProviderResult<vscode.Definition | vscode.LocationLink[]> {
    // 只处理 routes.ts 文件
    if (!document.fileName.endsWith('routes.ts') && !document.fileName.endsWith('routes.js')) {
      return null;
    }

    const componentProperties = findComponentProperties(document);
    const wordRange = document.getWordRangeAtPosition(position, /['"][^'"]+['"]/);
    
    if (!wordRange) {
      return null;
    }

    // 检查是否点击在 component 路径上
    for (const { range, componentPath } of componentProperties) {
      if (range.contains(position)) {
        const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);
        if (!workspaceFolder) {
          return null;
        }

        const targetPath = resolveComponentPath(componentPath, workspaceFolder.uri.fsPath);
        if (targetPath) {
          return new vscode.Location(
            vscode.Uri.file(targetPath),
            new vscode.Position(0, 0)
          );
        }
      }
    }

    return null;
  }
}

/**
 * CodeLens Provider - 在 component 字段上方显示可点击链接
 */
class RoutesCodeLensProvider implements vscode.CodeLensProvider {
  private _onDidChangeCodeLenses: vscode.EventEmitter<void> = new vscode.EventEmitter<void>();
  public readonly onDidChangeCodeLenses: vscode.Event<void> = this._onDidChangeCodeLenses.event;

  public fire(): void {
    this._onDidChangeCodeLenses.fire();
  }

  provideCodeLenses(
    document: vscode.TextDocument,
    token: vscode.CancellationToken
  ): vscode.ProviderResult<vscode.CodeLens[]> {
    // 只处理 routes.ts 文件
    if (!document.fileName.endsWith('routes.ts') && !document.fileName.endsWith('routes.js')) {
      return [];
    }

    const codeLenses: vscode.CodeLens[] = [];
    const componentProperties = findComponentProperties(document);
    const workspaceFolder = vscode.workspace.getWorkspaceFolder(document.uri);

    if (!workspaceFolder) {
      return [];
    }

    for (const { range, componentPath } of componentProperties) {
      const targetPath = resolveComponentPath(componentPath, workspaceFolder.uri.fsPath);
      
      // CodeLens 显示在 component 字段所在行的上方
      const codeLensRange = new vscode.Range(
        new vscode.Position(range.start.line, 0),
        new vscode.Position(range.start.line, 0)
      );
      
      if (targetPath) {
        const relativePath = path.relative(workspaceFolder.uri.fsPath, targetPath);
        const codeLens = new vscode.CodeLens(codeLensRange, {
          title: `$(link-external) ${componentPath} → ${relativePath}`,
          command: 'vscode.open',
          arguments: [vscode.Uri.file(targetPath)]
        });
        codeLenses.push(codeLens);
      } else {
        const codeLens = new vscode.CodeLens(codeLensRange, {
          title: `$(error) 未找到文件: ${componentPath}`,
          command: ''
        });
        codeLenses.push(codeLens);
      }
    }

    return codeLenses;
  }

  public resolveCodeLens(codeLens: vscode.CodeLens, token: vscode.CancellationToken): vscode.ProviderResult<vscode.CodeLens> {
    return codeLens;
  }
}

export function activate(context: vscode.ExtensionContext) {
  console.log('Routes Component Navigation 扩展已激活');

  // 注册 Definition Provider
  const definitionProvider = new RoutesDefinitionProvider();
  const definitionDisposable = vscode.languages.registerDefinitionProvider(
    { scheme: 'file', language: 'typescript' },
    definitionProvider
  );

  // 注册 CodeLens Provider
  const codeLensProvider = new RoutesCodeLensProvider();
  const codeLensDisposable = vscode.languages.registerCodeLensProvider(
    { scheme: 'file', language: 'typescript' },
    codeLensProvider
  );

  // 监听文件变化，刷新 CodeLens
  const fileWatcher = vscode.workspace.createFileSystemWatcher('**/routes.ts');
  fileWatcher.onDidChange(() => {
    codeLensProvider.fire();
  });
  fileWatcher.onDidCreate(() => {
    codeLensProvider.fire();
  });
  fileWatcher.onDidDelete(() => {
    codeLensProvider.fire();
  });

  context.subscriptions.push(definitionDisposable, codeLensDisposable, fileWatcher);
}

export function deactivate() {}
