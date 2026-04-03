# 🚀 Claude Skills Assistant for VS Code

A lightweight, context-aware VS Code extension that brings Claude 3.5 Sonnet and predefined "Expert Prompts" directly into your coding workflow. Stop context-switching and let AI work *where* you work.

![Extension Demo](https://via.placeholder.com/800x400?text=Insert+a+GIF+of+your+extension+working+here) *(Tip: You can record a short GIF of you using it and replace this link!)*

## ✨ Why I Built This

As developers, we often find ourselves copying code from our IDE, pasting it into ChatGPT/Claude, typing out the same long prompt ("You are a senior engineer, please refactor this..."), and pasting the result back. This breaks the state of flow.

**Claude Skills Assistant** solves this by:
1. **Keeping you in the IDE:** Right-click any selected code to trigger AI.
2. **Standardizing Prompts (Skills):** Built-in, battle-tested prompt templates for Code Review, Refactoring, Unit Testing, and Commenting.
3. **No Lock-in:** Bring Your Own Key (BYOK) approach.

## 🛠️ Key Features

* 🧠 **One-Click Expert Skills:** Choose from predefined prompts (Review, Refactor, Test, Comment) without typing a single word.
* ⚡ **Real-time Streaming Output:** Watch the AI generate code like a typewriter. No more waiting anxiously for a giant block of code to load.
* 🌍 **Custom Proxy / Base URL Support:** Fully supports custom API endpoints. Perfect for developers who use API proxies or middle-tier services.
* 🔒 **Privacy First:** Your code is only sent to the API endpoint you configure.

## 📦 Installation

Since this extension is currently in its early open-source stage, you can install it manually via the `.vsix` file:

1. Go to the [Releases](../../releases) page of this repository and download the latest `claude-skills-x.x.x.vsix` file.
2. Open VS Code.
3. Go to the **Extensions** view (`Ctrl+Shift+X` or `Cmd+Shift+X`).
4. Click the `...` menu at the top right of the Extensions view.
5. Select **Install from VSIX...** and choose the downloaded file.

## ⚙️ Configuration

Before using the extension, you need to configure your API key.

1. Open VS Code Settings (`Ctrl+,` or `Cmd+,`).
2. Search for `claude-skills`.
3. Configure the following settings:
   * **`Claude-skills: Api Key`**: Enter your Anthropic API Key (or your proxy API Key).
   * **`Claude-skills: Base URL`**: *(Optional)* If you are using an API proxy, enter the base URL here (e.g., `https://api.your-proxy.com`).

## 🚀 How to Use

1. Highlight/Select a block of code in your editor.
2. **Right-click** the selected code.
3. Select **`Claude: 使用 Skill 处理选中代码`** (Use Skill on Selected Code) from the context menu.
4. Choose the skill you want from the dropdown list.
5. A new split-screen editor will open automatically, streaming the AI's response in real-time!

## 🧑‍💻 Customizing Your Own Skills

Want to add your own custom prompts? It's incredibly easy!
Clone this repository, open `src/extension.ts`, and simply add a new object to the `SKILLS` array:

```typescript
const SKILLS = [
    // ... existing skills
    { 
        label: "🔍 5. Explain this code to a 5-year-old", 
        id: "explain", 
        prompt: "Please explain the following code in extremely simple terms:\n\n" 
    }
];这是我开发的 Claude 插件