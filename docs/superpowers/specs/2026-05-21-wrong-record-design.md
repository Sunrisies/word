# 错题本(WrongRecord)功能设计

**日期**: 2026-05-21
**作者**: WordFlow 团队
**状态**: 设计完成,待实现

## 背景与动机

当前 WordFlow 测试模式(`/quiz`)的三种玩法 —— 英译中、中译英、听写 —— 在完成时只显示一个正确率百分比,**用户答错的题完全没有持久化**。这意味着:

1. 测试模式是一条断头路:用户错完就忘,下次只能从头再测。
2. 数据库 `Progress.wrongCount` 字段记了次数但没有"哪些词错了"的明细。
3. 测试和学习闭环之间缺一环:错题无法定向复习。

错题本是市场上所有主流背单词 App 的核心留存功能,而本项目数据模型已经为它预留了空间,实现成本极低。

## 目标

- 用户在 quiz 答错的单词自动进入错题本。
- 提供 `/wrong` 页面查看所有未掌握的错题。
- 支持"再练一遍"快速复测错题。
- 用户可主动标记某词"已掌握"将其移出错题本。

## 非目标

- 不修改 SM-2 间隔重复算法。
- 不影响 study(学习)模式 —— 学习模式是自评,不算"答错"。
- 不做错题分类、错题导出、错题统计图等延伸功能(留给后续迭代)。

## 数据模型

### 新增表:`WrongRecord`

```prisma
model WrongRecord {
  id          String    @id @default(cuid())
  wordId      String
  word        Word      @relation(fields: [wordId], references: [id], onDelete: Cascade)
  source      String    // "quiz-en-zh" | "quiz-zh-en" | "quiz-listening"
  userAnswer  String?   // 用户答错时填的内容(便于事后复盘)
  attemptedAt DateTime  @default(now())
  resolvedAt  DateTime? // null = 还在错题本中;非空 = 已掌握并移出

  @@index([wordId])
  @@index([resolvedAt])
}
```

### 修改:`Word` 模型

添加反向关系:

```prisma
model Word {
  // ... existing fields
  wrongRecords WrongRecord[]
}
```

### 设计决策:不复用 `Progress.wrongCount`

- SM-2 用的 `familiarity` 是用户自评信心值,quiz 答错写入会污染算法。
- 新表能记录 `source / userAnswer / 时间戳`,为以后做"哪种模式更容易错"等统计预留空间。
- 增量成本只有一张表,迁移可忽略。

## API 设计

### `POST /api/wrong`

quiz 答错时调用,fire-and-forget。

**Request body**:
```ts
{
  wordId: string;
  source: "quiz-en-zh" | "quiz-zh-en" | "quiz-listening";
  userAnswer?: string;
}
```

**Response**: 200 / 500。客户端不阻塞、不显示错误(辅助功能不应卡主流程)。

**实现要点**: 直接 `prisma.wrongRecord.create()`,不去重 —— 每次错都新增一行,UI 层聚合显示。

### `POST /api/wrong/resolve`

用户主动标"已掌握"时调用。

**Request body**:
```ts
{ wordId: string }
```

**Response**: 200 / 500。

**实现要点**: 批量将该 `wordId` 下所有 `resolvedAt = null` 的记录 `update` 为 `resolvedAt = now()`。失败时客户端 toast 提示,按钮回到可点状态。

### 不新增 GET 路由

错题列表通过 Next.js 服务端组件直接 `prisma.word.findMany({ where: { wrongRecords: { some: { resolvedAt: null } } } })` 取数,省一层 API。

## 页面设计

### 新增:`/wrong` 页面

**布局**: 复用 `/words` 的列表样式(毛玻璃卡片、暗色渐变背景),最小化新设计成本。

**顶部统计条**:
- `未掌握 N` · `已掌握 M`(本月)
- "再练一遍" 按钮 → 跳 `/quiz?source=wrong`(当 `N = 0` 时按钮置灰禁用)

**每张卡片**:
- 单词 + 音标 + 中文释义
- 红色徽章: `错 X 次`(聚合该词所有未 resolved 记录的次数)
- 灰色小字: `上次填: "xxx"`(最近一次的 `userAnswer`)
- 右侧按钮: "已掌握"(点击 → `/api/wrong/resolve` → 卡片消失)

**空态**: "还没有错题,去测试一下吧 →"(跳 `/quiz`)

### 修改:`quiz-client.tsx`

三种模式答错时新增 fire-and-forget 请求:

```ts
fetch("/api/wrong", {
  method: "POST",
  headers: { "Content-Type": "application/json" },
  body: JSON.stringify({
    wordId: currentWord.id,
    source: `quiz-${mode}`,
    userAnswer: mode === "en-zh" ? selectedAnswer : userInput,
  }),
}).catch(() => { /* 静默失败 */ });
```

完成页(`completed === true`)新增:
- 显示 `本次错 K 题`
- "去错题本" 按钮 → `/wrong`
- "练习所有错题" 按钮(仅当 `K > 0` 显示)→ `/quiz?source=wrong`(从错题本拉**所有未掌握的词**,不限于本次的 K 题)

### 修改:`/quiz/page.tsx`

支持 `?source=wrong` 参数,从错题本取词:

```ts
const source = searchParams.source;
const words = source === "wrong"
  ? await prisma.word.findMany({
      where: { wrongRecords: { some: { resolvedAt: null } } },
      take: 20,
    })
  : /* 原有逻辑 */;
```

### 修改:`home-client.tsx`

- 网格从 `lg:grid-cols-4` 改为 `lg:grid-cols-5`
- 新增"错题本"卡片(红色调,放在"开始学习"和"测试模式"之间)
- 统计区从 3 项变为 4 项,新增"错题数"指标,网格 `md:grid-cols-3` 改为 `md:grid-cols-4`

### 修改:`app/page.tsx`(首页 Server Component)

新增 `prisma.wrongRecord.count({ where: { resolvedAt: null } })` 查询,以 `wrongCount` 传给 `HomeClient`。

### 不修改的页面

- `/study` —— 学习模式是自评,不算"答错"
- `/words` —— 词库浏览,与错题独立
- `/stats` —— 不影响统计逻辑
- `/settings` —— 与设置无关

## 数据流

```
用户在 /quiz 答错 "ephemeral"
   ↓
POST /api/wrong { wordId, source: "quiz-en-zh", userAnswer: "短暂的" }
   ↓ (fire-and-forget,不阻塞下一题)
WrongRecord 表插一行,resolvedAt = null
   ↓
用户 quiz 结束 → 完成页 "本次错 3 题 [去错题本] [再练这 3 题]"
   ↓
进 /wrong → 看到所有未解决错题
   ↓
方式 A:点单张卡片"已掌握" → POST /api/wrong/resolve → 该词所有未 resolved 记录批量标记
方式 B:点顶部"再练一遍" → /quiz?source=wrong → 答对也不会自动 resolve(答错则继续累加)
```

## 边界情况

| 场景 | 处理 |
|---|---|
| 同一词在 quiz 错 3 次 | 插 3 条记录,UI 聚合显示"错 3 次",`userAnswer` 取最近一次 |
| 已在错题本的词再次答错 | 再插一条,徽章数 +1 |
| 用户标"已掌握"后再次错 | 插新记录,该词再次进 `/wrong`(`resolvedAt = null` 查询自动包含) |
| 单词被删除 | `onDelete: Cascade` 自动清理 |
| `/api/wrong` 失败 | 静默失败 `.catch(() => {})`,不弹错 |
| `/api/wrong/resolve` 失败 | 弹 toast,按钮恢复可点(用户主动操作需反馈) |
| `?source=wrong` 但错题本为空 | quiz 页面显示空态,复用现有 `words.length === 0` 分支 |
| quiz 答错后立刻关浏览器 | fire-and-forget 请求已发出,服务器照常处理,不丢失 |

## 测试方案(手动验证 golden path)

1. 跑 quiz,故意答错 3 题 → 进 `/wrong` 看是否有 3 条
2. 点其中一张"已掌握" → 该卡片消失,徽章数减少
3. 点"再练一遍" → 进 quiz 拿到剩余 2 题
4. quiz 完成页"本次错 K 题"显示正确
5. 错题本为空时 `/wrong` 显示空态
6. `?source=wrong` 且错题本为空时 quiz 显示空态
7. 首页统计区错题数实时更新(刷新后)

## 实现工作量预估

| 项 | 估计 |
|---|---|
| Prisma schema + migration | ~10 行 |
| `POST /api/wrong` 路由 | ~25 行 |
| `POST /api/wrong/resolve` 路由 | ~20 行 |
| `/wrong/page.tsx` + `wrong-client.tsx` | ~150 行(大量复用 `/words` 样式) |
| `quiz-client.tsx` 接入 fire-and-forget + 完成页改造 | 改 ~30 行 |
| `quiz/page.tsx` 支持 `?source=wrong` | 改 ~10 行 |
| `home-client.tsx` 新卡片 + 统计 | 改 ~30 行 |
| `app/page.tsx` 查询错题数 | 改 ~5 行 |

**总计** ≈ 280 行新增 / 75 行修改,单次开发可完成。

## 未来扩展(本次不做)

- 错题分类(按词性、按错误模式)
- 按 `source` 维度的错题统计图
- 错题导出
- 连续 N 次答对自动 resolve
