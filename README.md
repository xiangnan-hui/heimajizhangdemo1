# 🐎 黑马记账

一款轻量级个人记账桌面应用，支持 Windows 和 Mac，帮你轻松记录和管理日常花销。

---

## ✨ 功能特性

- 📝 **快速记账** — 金额、日期、分类、备注，几步搞定一笔记录
- 📂 **两级分类** — 11 个一级大类 + 48 个二级小类，覆盖日常所有花销场景
- 📋 **账单列表** — 按月份筛选，一目了然查看所有支出
- 📊 **图表统计** — 饼图 + 柱状图，直观展示花销占比和排名
- 💾 **本地存储** — 数据保存在浏览器 IndexedDB，无需联网，隐私安全
- 🖥️ **桌面应用** — 基于 Tauri 打包为原生桌面程序，启动快、体积小

---

## 📂 花销分类

| 一级分类 | 二级小类 |
|----------|----------|
| 🍽️ 餐饮 | 日常三餐、零食小吃、饮品、外卖、聚餐聚会 |
| 🚗 交通 | 公共交通、出租车/网约车、加油充电、停车费、车辆保养维修 |
| 🛒 购物 | 服饰鞋包、数码电子、家居日用、美妆护肤、运动户外 |
| 🏠 住房 | 房租、水电燃气、物业费、维修装修 |
| 🎮 娱乐 | 影视音乐、游戏、运动健身、旅游度假、休闲玩乐 |
| 💊 医疗健康 | 看病就医、药品、体检、保健品 |
| 📚 教育学习 | 培训课程、书籍资料、文具用品、考试认证 |
| 🎁 人情往来 | 送礼、红包、捐赠、婚礼丧葬 |
| 📱 通讯 | 手机话费、网络宽带、快递物流 |
| 💰 金融保险 | 保险、手续费、贷款还款 |
| 📦 其他 | 其他支出 |

---

## 🛠️ 技术栈

| 层面 | 技术 |
|------|------|
| 桌面框架 | [Tauri](https://tauri.app/) |
| 前端框架 | [React](https://react.dev/) |
| UI 组件库 | [Ant Design](https://ant.design/) |
| 图表库 | [Recharts](https://recharts.org/) |
| 数据存储 | IndexedDB（[idb](https://github.com/jakearchibald/idb)） |
| 构建工具 | [Vite](https://vitejs.dev/) |

---

## 🚀 本地运行

### 环境要求

- [Node.js](https://nodejs.org/) >= 16
- [Rust](https://www.rust-lang.org/) >= 1.70

### 开发模式（浏览器）

```bash
# 安装依赖
npm install

# 启动前端开发服务器
npm run dev
```

浏览器打开 `http://localhost:5173` 即可使用。

### 桌面应用模式

```bash
# 以 Tauri 桌面窗口运行
npx tauri dev
```

### 打包为安装包

```bash
# 打包为 .exe (Windows) 或 .dmg (Mac)
npx tauri build
```

---

## 📁 项目结构

```
黑马记账/
├── src/
│   ├── components/
│   │   ├── AddExpense.jsx      # 记账表单
│   │   ├── ExpenseList.jsx     # 账单列表
│   │   └── Statistics.jsx      # 统计图表
│   ├── data/
│   │   └── categories.js       # 分类数据 & 工具函数
│   ├── db/
│   │   └── index.js            # IndexedDB 数据库封装
│   ├── App.jsx                 # 主界面布局
│   ├── App.css                 # 主界面样式
│   ├── index.css               # 全局样式
│   └── main.jsx                # 入口文件
├── src-tauri/                  # Tauri 后端（Rust）
├── scripts/
│   └── generate-icon.js        # 图标生成脚本
├── index.html                  # HTML 入口
├── vite.config.js              # Vite 配置
├── package.json                # 项目依赖
└── README.md
```

---

## 📄 开源协议

MIT License

---

> 💡 本项目为个人学习作品，如有问题或建议欢迎提 [Issue](https://github.com/xiangnan-hui/heimajizhangdemo1/issues)。
