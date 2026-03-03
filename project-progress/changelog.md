# 📝 更新日志 (Changelog)

本文件记录项目的每次重要更新。

---

## [0.2.0] — 2026-03-03

### 🔧 技术债务 & 工程化升级

#### 新增
- **Zustand 状态管理**: 4 个 store (petStore/userStore/shopStore/communityStore)
- **TypeScript**: 52 个文件从 JS 迁移为 TS, strict mode
- **类型系统**: `src/types/index.ts` 定义 Pet/User/Product/Post 等接口
- **Vitest 单元测试**: 7 suites / 35 tests (Button/Card/Badge/Tag/Avatar + petStore/userStore)
- **Playwright E2E**: 页面导航 + 宠物档案 Tab 切换
- **CI/CD**: GitHub Actions (lint → test → build → e2e)
- **Web Vitals**: CLS/FCP/LCP/TTFB 性能监控

#### 变更
- `vite.config.js` → `vite.config.ts`
- `index.html` entry: `main.jsx` → `main.tsx`
- ESLint 扩展支持 `.ts`/`.tsx`
- `npm run build` 增加 `tsc --noEmit` 类型检查

---

## [0.1.0] — 2026-03-02

### 🎉 首次发布 — 基础框架搭建

#### 新增
- **项目初始化**: Vite + React 脚手架，React Router 路由
- **设计系统**: CSS Variables 设计令牌 (颜色/字体/间距/圆角/阴影)
- **通用组件 (10个)**:
  - Button, Card, Avatar, Badge, TabBar
  - NavHeader, Tag, ProductCard, PostCard, Input
- **页面 (5个)**:
  - 欢迎/注册页 — 引导轮播 + 登录 CTA
  - 宠物档案页 — 3 Tab (基本信息/健康记录/相册)
  - 商品主页 — Banner + 分类 + 推荐 + 热门
  - 社区/动态页 — 帖子 Feed + 标签筛选
  - 个人中心页 — 用户信息 + VIP + 订单 + 服务
- **布局**: MainLayout (含 TabBar) + 独立欢迎页布局

#### 技术细节
- 设计来源: Stitch (Google) 22 个屏幕
- 主色调: `#2bee5b`
- 字体: Plus Jakarta Sans
- 图标: Material Symbols Rounded
