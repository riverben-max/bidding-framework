# AGENTS.md

## 项目简介
- 项目类型：前端 Web 项目（Vue 3 + Vite）
- UI 框架：Element Plus
- 状态管理：Vuex 4
- 路由：Vue Router 4
- 基础模板：RuoYi-Vue（已按业务做了较多定制）
- 主要业务域：招投标信息、企业投标、投诉、资讯、积分/商城、聊天记录等

## 运行与构建
- 安装依赖：`npm install`
- 本地开发：`npm run dev`
- 生产构建：`npm run build` 或 `npm run build:prod`
- 预览构建：`npm run preview`
- 预发构建：`npm run build:stage`

## 目录结构（核心）
- `src/main.js`：应用入口，注册全局组件、插件、权限、Element Plus
- `src/App.vue`：应用根组件（主要为 `router-view`）
- `src/router/`：路由配置
- `src/store/`：Vuex 模块
- `src/views/`：页面视图（按业务模块划分）
- `src/api/`：接口封装（按业务模块划分）
- `src/components/`：通用组件
- `src/layout/`：布局组件
- `src/utils/`：请求封装、工具函数、权限工具等
- `src/assets/`：样式、图片、图标
- `vite/`：Vite 插件配置

## 当前已知业务模块（节选）
- `src/views/enterprise/`：企业端招投标相关页面（如 `bidding.vue`）
- `src/views/bid/`：招标列表/详情等
- `src/views/index.vue`：首页（轮播 + 信息分栏）
- `src/api/bid/`：招投标相关 API
- `src/api/chat/history.js`：聊天历史记录 CRUD/导出接口

## 开发约定（建议遵循）
- 优先复用现有 API 封装与通用组件（如 `Pagination`、`RightToolbar`）。
- 保持与现有代码风格一致：Options API 与 Composition API 并存时，按所在文件风格继续实现。
- 新增接口优先放入 `src/api/<module>/`，命名与后端资源路径保持一致。
- 页面内列表查询参数统一使用 `pageNum/pageSize`（项目现有约定）。
- 尽量避免在页面中写死后端 URL，统一走 `@/utils/request`。

## 注意事项（重要）
- 大小写敏感：Windows 本地可能忽略路径大小写，但 Linux 部署会报错。
  - 例如：`@/api/bid/Bidding` 应与真实文件名 `bidding.js` 的大小写保持一致。
- 编码问题：部分文件注释在终端显示可能出现乱码，通常是终端编码与文件编码不一致。修改文件前先确认编码，避免二次乱码。
- 全局能力：`src/main.js` 已注册部分全局方法/组件，开发前先检查是否已存在可复用能力。

## 修改前检查清单
- 是否确认目标文件使用的是 Vue2 风格（Options API）还是 Vue3 `script setup`？
- 是否复用了已有 API 与工具函数（如 `parseTime`、`request`）？
- 是否检查了导入路径大小写一致性？
- 是否考虑了分页、空态、接口异常提示？

## 交付建议（给协作 Agent）
- 小改动：直接修改并说明影响范围。
- 中等改动：先说明方案（涉及页面/API/路由），再改代码。
- 涉及编码/重命名：优先最小化修改，避免一次性大范围格式化。

## 后端服务
- **路径**：`D:\enrionment\框架\后端服务`
- **类型**：Maven 多模块 Java 项目
- **模块说明**：

| 模块 | 说明 |
|---|---|
| `neu-admin` | 后台管理入口模块 |
| `neu-carbon-bid` | 招投标核心业务 |
| `neu-carbon-chat` | 聊天/消息模块 |
| `neu-carbon-distribusion` | 配送/分销模块 |
| `neu-carbon-footprint` | 碳足迹模块 |
| `neu-carbon-mapper` | 数据映射/MyBatis Mapper |
| `neu-carbon-mes` | 制造执行系统（MES）模块 |
| `neu-carbon-report` | 报表模块 |
| `neu-carbon-scm` | 供应链管理模块 |
| `neu-carbon-service` | 公共服务模块 |
| `neu-carbon-wms` | 仓库管理模块 |
| `neu-common` | 公共工具/常量 |
| `neu-common-biz` | 公共业务逻辑 |
| `neu-framework` | 框架核心（Security/权限等） |
| `neu-quartz` | 定时任务模块 |
| `neu-system` | 系统管理模块（用户/角色/菜单） |

- **查阅接口实现**时，招投标相关逻辑优先查看 `neu-carbon-bid` 模块。
