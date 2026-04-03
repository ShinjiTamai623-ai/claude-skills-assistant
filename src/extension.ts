import * as vscode from 'vscode';
import Anthropic from '@anthropic-ai/sdk';

// ==========================================
// 💡 核心：你的优质 Skills 仓库 (可随时修改扩展)
// ==========================================
const SKILLS = [
    { 
        label: "$(comment-discussion) 1. 深度代码审查 (Code Review)", 
        id: "review", 
        prompt: "你是一个资深架构师。请审查以下代码，找出潜在的 Bug、性能问题或安全隐患，并给出修改建议：\n\n" 
    },
    { 
        label: "$(sparkle) 2. 优雅代码重构 (Clean Code)", 
        id: "refactor", 
        prompt: "你精通《代码整洁之道》。请重构以下代码，使其更易读、命名更规范、结构更合理。只输出重构后的代码，不要多余解释：\n\n" 
    },
    { 
        label: "$(beaker) 3. 生成单元测试 (Unit Test)", 
        id: "test", 
        prompt: "你是一个测试专家。请为以下代码编写健壮的单元测试用例，考虑各种边界条件：\n\n" 
    },
    { 
        label: "$(book) 4. 添加详细中文注释", 
        id: "comment", 
        prompt: "请为以下代码添加详尽的中文注释（包括函数说明、参数解释、复杂逻辑解释），只输出包含注释的代码：\n\n" 
    }
];

export function activate(context: vscode.ExtensionContext) {
    console.log('Claude Skills 插件已激活!');

    let disposable = vscode.commands.registerCommand('claude-skills.applySkill', async () => {
        // 1. 获取当前编辑器和选中的代码
        const editor = vscode.window.activeTextEditor;
        if (!editor) {
            return vscode.window.showErrorMessage('没有打开的代码编辑器');
        }

        const selection = editor.selection;
        const selectedText = editor.document.getText(selection);
        if (!selectedText) {
            return vscode.window.showInformationMessage('💡 请先用鼠标选中一段你需要处理的代码。');
        }

        // 2. 读取配置：API Key 和 自定义代理地址 (BaseURL)
        const config = vscode.workspace.getConfiguration('claude-skills');
        const apiKey = config.get<string>('apiKey');
        const baseURL = config.get<string>('baseURL'); // 新增：读取自定义地址

        if (!apiKey) {
            vscode.window.showErrorMessage('请先在 VS Code 设置中配置 claude-skills.apiKey');
            vscode.commands.executeCommand('workbench.action.openSettings', 'claude-skills.apiKey');
            return;
        }

        // 3. 弹出 Skills 选择菜单
        const skillChoice = await vscode.window.showQuickPick(SKILLS, {
            placeHolder: '🧠 选择一个 Skill 来处理你选中的代码...',
            matchOnDescription: true
        });

        if (!skillChoice) return;

        // 4. 调用 API 并使用 "流式输出 (Streaming)" 体验
        vscode.window.withProgress({
            location: vscode.ProgressLocation.Notification,
            title: `Claude 正在执行 [${skillChoice.label.split(' ')[1]}] 任务...`,
            cancellable: false
        }, async (progress) => {
            try {
                // 初始化配置项
                const clientOptions: any = { apiKey };
                if (baseURL) {
                    clientOptions.baseURL = baseURL; // 如果用户填了代理，就使用代理
                }
                const anthropic = new Anthropic(clientOptions);
                
                const finalPrompt = `${skillChoice.prompt}\n\`\`\`${editor.document.languageId}\n${selectedText}\n\`\`\``;

                // 先在右侧打开一个空的文档准备接收流式字符
                const doc = await vscode.workspace.openTextDocument({ content: "", language: 'markdown' });
                const newEditor = await vscode.window.showTextDocument(doc, vscode.ViewColumn.Beside);

                // 发起流式请求 (stream: true)
                const stream = await anthropic.messages.create({
                    model: "claude-3-5-sonnet-20240620", 
                    max_tokens: 4096,
                    messages: [{ role: "user", content: finalPrompt }],
                    stream: true, // 开启流式输出
                });

                // 像打字机一样，把字符一个一个追加到新窗口中
                for await (const chunk of stream) {
                    if (chunk.type === 'content_block_delta' && chunk.delta.type === 'text_delta') {
                        const text = chunk.delta.text;
                        // 执行编辑器修改操作
                        await newEditor.edit(editBuilder => {
                            const lastLine = doc.lineAt(doc.lineCount - 1);
                            const position = new vscode.Position(lastLine.lineNumber, lastLine.text.length);
                            editBuilder.insert(position, text);
                        });
                    }
                }

            } catch (error: any) {
                vscode.window.showErrorMessage(`❌ Claude API 调用失败: ${error.message}`);
            }
        });
    });

    context.subscriptions.push(disposable);
}

export function deactivate() {}