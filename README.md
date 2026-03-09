# Claude 桌面版（UOS 社区版）

> 这是一个**非官方**实现：把 `claude.ai` 封装为可在统信 UOS（Debian 系）运行的 Electron 桌面应用。

## 功能

- 启动后直接打开 Claude 网页端。
- 外部链接自动交给系统浏览器打开。
- 默认禁用 `F12` 与 `Ctrl+R`（防误触）。
- 可打包为 `.deb` 安装包，适配 UOS 分发方式。

## 环境要求

- Node.js 18+
- npm 9+

## 本地运行

```bash
npm install
npm run start
```

## 打包 UOS 安装包（deb）

```bash
npm run dist:linux
```

打包产物在 `dist/` 目录。

## 说明

- 本项目不包含 Claude 服务本体，仅提供桌面壳。
- 首次登录与会话策略由 `claude.ai` 官方网页控制。
- 若你公司内网有限制，可在系统层配置代理后再运行。

