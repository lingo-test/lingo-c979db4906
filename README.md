# Airbnb 克隆项目

这是一个使用 React、TypeScript 和 Tailwind CSS 构建的 Airbnb 房源列表页面克隆项目。该项目实现了类似 Airbnb 的主要功能，包括房源筛选、地图视图切换和价格区间选择等。

## 项目结构

```
.
├── index.html                 # HTML 入口文件
├── package.json               # 项目依赖和脚本配置
├── postcss.config.js          # PostCSS 配置文件
├── tailwind.config.js         # Tailwind CSS 配置文件
├── tsconfig.json              # TypeScript 配置文件
├── tsconfig.node.json         # Node.js TypeScript 配置文件
├── vite.config.ts             # Vite 构建工具配置文件
├── src/
│   ├── main.tsx               # React 应用入口文件
│   ├── index.css              # 全局样式文件
│   ├── mock-data.ts           # 模拟数据文件
│   ├── App.tsx                # 主应用组件
│   └── components/
│       ├── Header/            # 页面头部组件
│       │   └── index.tsx
│       ├── FilterPanel/       # 筛选面板组件
│       │   └── index.tsx
│       ├── PropertyCard/      # 房源卡片组件
│       │   └── index.tsx
│       └── MapView/           # 地图视图组件
│           └── index.tsx
└── README.md                  # 项目说明文档
```

## 功能特性

1. **响应式设计** - 适配不同屏幕尺寸
2. **房源筛选** - 支持按地点、价格、房源类型和便利设施筛选
3. **视图切换** - 可在列表视图和地图视图之间切换
4. **价格区间选择** - 使用滑块选择价格范围
5. **房源收藏** - 可以标记喜欢的房源
6. **图片轮播** - 房源图片支持轮播展示

## 技术栈

- React 18
- TypeScript
- Tailwind CSS
- Vite
- Lucide React (图标库)
- date-fns (日期处理)

## 安装和运行

1. 安装依赖：
   ```bash
   pnpm install
   ```

2. 启动开发服务器：
   ```bash
   pnpm run dev
   ```

3. 构建生产版本：
   ```bash
   pnpm run build
   ```

## 组件说明

### Header 组件
页面顶部导航栏，包含品牌标识、搜索框和用户菜单。

### FilterPanel 组件
侧边筛选面板，提供详细的筛选选项，包括：
- 地点搜索
- 入住/退房日期选择
- 客人数量调整
- 价格区间滑块
- 房源类型筛选
- 便利设施筛选

### PropertyCard 组件
房源卡片组件，展示房源的主要信息：
- 房源图片（带轮播功能）
- 标题和位置
- 评分和评论数
- 价格信息
- 收藏按钮

### MapView 组件
地图视图组件，展示房源在地图上的分布情况。

## 样式定制

项目使用 Tailwind CSS 进行样式设计，并自定义了以下颜色主题：

- `airbnb-red`: #FF5A5F (Airbnb 品牌红)
- `airbnb-dark`: #222222 (深色文字)
- `airbnb-light`: #F7F7F7 (浅色背景)

## 开发说明

1. 所有组件都使用 TypeScript 编写，具有完整的类型定义
2. 使用 Tailwind CSS 实现响应式设计和现代化 UI
3. 模拟数据存储在 `mock-data.ts` 文件中
4. 项目采用模块化结构，便于维护和扩展