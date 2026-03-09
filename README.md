# Claude 桌面版（UOS 社区版）

> 这是一个**非官方**实现：把 `claude.ai` 封装为可在统信 UOS（Debian 系）运行的 Electron 桌面应用。

## 功能

- 启动后直接打开 Claude 网页端。
- 外部链接自动交给系统浏览器打开。
- 默认禁用 `F12` 与 `Ctrl+R`（防误触）。
- 可打包为 `.deb` 安装包，适配 UOS 分发方式。

---

## 你最关心：怎么安装？

你有两种方式：

### 方式 A：直接安装 `.deb`（推荐）

如果你已经拿到了构建好的 `.deb` 文件（例如 `Claude UOS-0.1.0-amd64.deb`），在 UOS 里执行：

```bash
sudo apt install ./"Claude UOS-0.1.0-amd64.deb"
```

或用 `dpkg`：

```bash
sudo dpkg -i "Claude UOS-0.1.0-amd64.deb"
sudo apt -f install
```

安装后可在应用菜单里搜索 **Claude UOS** 启动。

### 方式 B：从源码构建再安装

#### 1) 安装 Node.js / npm

建议 Node.js 18+（或 20 LTS）。

#### 2) 安装项目依赖

```bash
npm install
```

> 如果你网络/策略环境下访问 npm 官方源失败（例如 403），可切换镜像后重试：

```bash
npm config set registry https://registry.npmmirror.com
npm install
```

#### 3) 构建 `.deb` 包

```bash
npm run dist:linux
```

构建完成后，安装 `dist/` 目录下生成的 `.deb`：

```bash
sudo apt install ./dist/*.deb
```

---

## 仅临时运行（不安装）

```bash
npm run start
```

---

## 环境要求

- Node.js 18+
- npm 9+

## 说明

- 本项目不包含 Claude 服务本体，仅提供桌面壳。
- 首次登录与会话策略由 `claude.ai` 官方网页控制。
- 若你公司内网有限制，可在系统层配置代理后再运行。

