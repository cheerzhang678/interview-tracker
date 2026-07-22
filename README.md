# 面试记录表 (Interview Tracker)

暖米色系的求职辅助工具，本地优先 + 可选云同步。

## 快速开始

```bash
npm install
npm run dev
```

浏览器打开 http://localhost:5177 即可使用。数据默认保存在浏览器 localStorage。

## 功能

- **日程**：未来 7 天内待面试的自动汇总。
- **求职漏斗**：已投递 / 进入面试 / 终面已过 / Offer，实时派生计数。
- **求职意向**：写下你的坐标（岗位类型、地点、薪资、Deal breaker…）。
- **已排期面试表**：新增/编辑/删除，按状态筛选，按公司/岗位搜索，导入/导出 JSON。
- **面试总结**：每条记录含 notes 字段，写下每次面试的问题、感受、反思。
- **可选云同步**：配置 Supabase 后点「同步到云」，跨设备用。

## 云同步（可选）

1. 复制 `.env.local.example` 为 `.env.local`，填入 Supabase URL 和 anon key。
2. 在 Supabase SQL editor 里执行 `supabase-schema.sql`。
3. 重启 `npm run dev`，点右上「同步到云」。

## 技术栈

Vite + React 18 + TypeScript + Tailwind + Zustand（persist）+ Supabase。
