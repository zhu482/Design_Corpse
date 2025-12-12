# 设计师转行模拟器 - 剧情共创指南 (Narrative Design Guide)

欢迎加入《设计师转行模拟器》的剧情创作！
本项目采用 **“肉鸽（Roguelike）+ 标签构建（Tag-building）”** 的叙事模式。

为了保证多个 AI（或人类）协作时的数据一致性，请严格遵守以下规范。

---

## 1. 核心逻辑：4x4 阶段推进 (The 4x4 Loop)

每条职业线路（如：公司线、自由职业线）都分为 **4 个阶段 (Stages)**。
每个阶段的流程如下：

1.  **普通事件 (Normal Phase)**：从该阶段的 `normalPool` 中随机抽取 **4张** 卡片。
    *   *作用*：仅影响数值（钱/SAN/发量），不改变剧情走向。
2.  **关键抉择 (Key Phase)**：从该阶段的 `keyPool` 中随机抽取 **1张** 关键卡。
    *   *作用*：**必须贴标签 (Set Flag)**。玩家的选择决定了结局走向。
3.  **阶段结算**：进入下一阶段。
4.  **最终结局**：Stage 4 结束后，系统检查玩家身上的 **标签 (Flags)**，匹配结局。

> **注意**：每个线路（StoryLine）拥有自己独立的卡池配置。不同线路的卡池互不干扰。

**数据量要求：**
*   **每条线路**：至少 64 张卡片。
    *   普通卡：40张 (每阶段10张)
    *   关键卡：16张 (每阶段4张)
    *   结局卡：8张

## 1.5 跨线路跳转 (Line Switching / Hub & Spoke)

游戏不再是单一的线性流程，而是支持在不同“职业线”之间跳转。
例如：从“辞职线”跳转到“外卖线”。

*   **机制**：在选项的 `effects` 中添加 `startStoryLine: 'TARGET_LINE_ID'`。
*   **效果**：
    1.  重置当前阶段进度 (Stage Round)。
    2.  加载目标线路的 Stage 1 卡池。
    3.  保留金钱/SAN/Flag等状态（除非显式重置）。

```typescript
// 示例：从人才市场跳转到送外卖
leftChoice: { 
  text: '送外卖', 
  nextCardId: '', 
  effects: { 
    startStoryLine: 'DELIVERY' // 跳转到 DELIVERY 线路
  } 
}
```

---

## 2. 进阶剧情逻辑 (Advanced Logic)

为了增强剧情的连贯性和故事感，我们支持以下两种机制：

### 2.1 强关联链 (Chain Reaction)
*   **用途**：实现即时的因果报应（如：选了A，立刻发生B）。
*   **实现**：在选项的 `nextCardId` 中填入下一张卡的ID（而不是留空）。
*   **注意**：被链接的卡片（Result Card）**不需要**放入卡池 (`normalPool`/`keyPool`)，因为它只能通过选项跳转触发。

### 2.2 条件解锁 (Conditional Unlock / Prerequisites)
*   **用途**：实现长期的伏笔回收（如：S1做了好事，S3收到回报）。
*   **实现**：在卡片定义中添加 `prerequisites` 字段。
*   **逻辑**：如果玩家不满足条件（如缺少 Flag），该卡片**绝对不会**被随机抽到。

```typescript
// 示例：只有分享过炸鸡（有 Flag）才能遇到的报恩卡
'CORP_S1_N_SNACK_RETURN': {
  id: 'CORP_S1_N_SNACK_RETURN',
  text: '上次吃了你炸鸡的同事来报恩了...',
  prerequisites: { requiredFlags: [FLAGS.CORP.LATE_NIGHT_SNACK_SHARED] }, // <--- 条件
  // ...
}
```

---

## 3. 命名规范 (Naming Conventions)

为了防止 ID 冲突，请严格遵守以下命名格式：

### 2.1 场景 ID (Scenario IDs)
格式：`线路_阶段_类型_描述`

*   `CORP_S1_N_COFFEE`
    *   `CORP`: 线路名 (Corporate)
    *   `S1`: 阶段 1 (Stage 1)
    *   `N`: 普通卡 (Normal)
    *   `COFFEE`: 描述
*   `CORP_S2_K_INVOICE`
    *   `K`: 关键卡 (Key Choice)
*   `WIN_CEO_HEIR`
    *   结局卡以 `WIN_` 或 `GAME_OVER_` 开头。

### 2.2 标签 (Flags)
格式：`line_category_name` (全小写)

*   `corp_suckup` (公司线-马屁精)
*   `corp_rebel_seed` (公司线-反叛种子)
*   `free_solo_king` (自由线-独行侠)

---

## 4. 代码文件结构 (Updated)
 
为了支持多 AI 协作，我们采用了模块化的文件结构：
 
 *   **`src/data/scenarios/`**: 剧情数据根目录
     *   `index.ts`: 总入口，汇总所有模块。
     *   `common.ts`: 通用卡片（如 START, GAME_OVER）。
     *   `resign/`: **辞职线模块** (Hub)
     *   `online/`: **线上职业模块** (Crypto, Drama, etc.)
     *   `offline/`: **线下职业模块** (Delivery, Stall, etc.)
     *   `home/`: **家里蹲模块**
 *   **`storyLines.ts`**: 定义各线路的阶段结构和卡池引用。
 
 **协作流程：**
 1.  在对应目录下新建 `your_theme.ts` (如 `src/data/scenarios/online/drama.ts`)。
 2.  在目录的 `index.ts` 中导出。
 3.  在 `storyLines.ts` 中配置你的线路阶段池。
 
 ---
 
 ## 5. 剧情创作风格规范 (Writing Style Guide)

### 5.1 核心风格要求

**风格定位：抽象、狗血、有意思**

参考 `constants.ts` 中的原始剧情风格，保持以下特点：

1. **抽象比喻**：用具体、生动的比喻描述场景
   - ✅ 好："长期久坐，你的腰椎间盘突出了一块。现在你像个被折弯的Action Figure。"
   - ❌ 差："你的腰很疼。"

2. **黑色幽默**：保持黑色幽默和自嘲感
   - ✅ 好："传言你和'效率专家'有一腿，因为你们经常吵架。这绯闻传得比病毒还快。"
   - ❌ 差："有人传你和同事的绯闻。"

3. **画面感强**：简洁但画面感强，让玩家有代入感
   - ✅ 好："HR告诉你，新来的创意总监是你大学时的前任。对方眼神里写满了'这人混得真惨'。"
   - ❌ 差："你遇到了前女友。"

### 5.2 文字长度规范

**严格遵循以下长度要求：**

- **卡片描述 (text)**：**20-40字** 为宜
  - 太短缺乏信息量，太长影响阅读体验
  - 示例："市场部发来的素材全是带有水印的低分辨率截图。这简直是对你视网膜的侮辱。"（32字）

- **选项文字 (leftChoice/rightChoice.text)**：**6-10字** 为宜
  - 每个选项控制在6-10字，简洁有力
  - 示例："含泪做，为了年终奖"（9字）、"装晕倒 (演技Max)"（8字）

### 5.3 关键卡特殊要求

**⚠️ 重要：关键卡不要暴露"关键抉择"字样**

- ❌ **错误**：`text: '【关键抉择】周末团建...'`
- ✅ **正确**：`text: '周末团建。老板要求大家在泥地里做俯卧撑，寻找狼性。这不仅脏，而且毫无美感。'`

关键卡应该**自然融入**普通卡中，让玩家在做出选择后才意识到这是关键节点。通过设置Flag来标记，而不是在文字中暴露。

---

## 6. 创作模板 (Template)

当你编写新卡片时，请使用以下 JSON 结构：

### 普通卡 (Normal Card)
*只关注数值变化*
```typescript
'CORP_S1_N_WORK_LATE': {
  id: 'CORP_S1_N_WORK_LATE',
  text: '为了赶进度，你需要在公司通宵。凌晨3点，你看着屏幕上的像素点开始跳舞。', // 20-40字
  visualStyle: 'corporate',
  leftChoice: { 
    text: '摸鱼睡觉', // 6-10字
    nextCardId: '', // 留空，系统自动处理
    effects: { san: +10, reputation: -5 } 
  },
  rightChoice: { 
    text: '通宵肝图', // 6-10字
    nextCardId: '', 
    effects: { san: -20, money: +100 } 
  }
}
```

### 关键卡 (Key Card)
*必须包含 setFlag，但不要暴露"关键抉择"字样*
```typescript
import { FLAGS } from '../flags';

'CORP_S1_K_STAND': {
  id: 'CORP_S1_K_STAND',
  text: '老板让你把LOGO放大10倍，还要红配绿。你看着屏幕，感觉自己的审美在流血。', // 20-40字，不要写"【关键抉择】"
  visualStyle: 'corporate',
  leftChoice: { 
    text: '听老板的', // 6-10字
    nextCardId: '', 
    effects: { 
      setFlag: FLAGS.CORP.SUCKUP, // <--- 关键！必须设置Flag
      money: +200 
    } 
  },
  rightChoice: { 
    text: '拒绝修改', // 6-10字
    nextCardId: '', 
    effects: { 
      setFlag: FLAGS.CORP.REBEL_SEED, // <--- 关键！必须设置Flag
      reputation: +20 
    } 
  }
}
```

---

## 7. 现有线路状态 (Status)

*   **CORPORATE (公司线)**: 架构已建立，S1/S2 有部分内容，需补充完整卡池。
*   **RESIGN (辞职线)**: Hub线路，连接其他线路，基础结构已建立。
*   **其他线路**: 大部分只有Stage 1的占位符，需要大量补充。

---

## 8. 参考原始剧情

**重要**：所有新增剧情应参考 `constants.ts` 中的原始剧情风格。

原始剧情特点：
- **抽象比喻**（如"被折弯的Action Figure"）
- **黑色幽默**（如"绯闻传得比病毒还快"）
- **画面感强**（如"眼神里写满了'这人混得真惨'"）
- **简洁有力**（描述20-40字，选项6-10字）

**建议**：在创作新卡片前，先阅读 `constants.ts` 中的原始剧情，理解风格后再动笔。

**注意**：原始剧情在 `constants.ts` 中，逻辑可能较乱，但风格很好。新剧情应保持风格，同时遵循新的4x4阶段结构。

---

