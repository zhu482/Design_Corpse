# 多AI协作指南 - 设计师转行模拟器

## 📋 快速开始

本指南帮助多个AI（或人类）协作生产不同线路的剧情卡片，确保数据一致性和代码质量。

---

## 🎯 核心工作流程

### 1. 选择你的线路

查看 `storyLines.ts`，选择一个**待补充**的线路（标记为"待补充"的线路）。

**推荐优先级：**
- ✅ **CORPORATE** - 已有部分内容，可继续完善
- 🔄 **RESIGN** - Hub线路，连接其他线路
- ⚠️ 其他线路 - 大部分只有Stage 1的占位符

### 2. 查看线路结构

在 `storyLines.ts` 中找到你的线路，查看：
- 4个阶段的配置（`stages`）
- 每个阶段的 `normalPool`（普通卡池）和 `keyPool`（关键卡池）
- 结局规则（`endings`）

**示例：**
```typescript
'DELIVERY': {
  id: 'DELIVERY',
  name: '外卖骑士',
  stages: [
    {
      id: 1,
      title: '新手上路',
      normalPool: ['DEL_S1_N_INTRO'], // 已有1张
      keyPool: [] // 需要补充4张
    },
    {
      id: 2,
      title: '第2阶段：待补充',
      normalPool: [], // 需要补充10张
      keyPool: [] // 需要补充4张
    },
    // ... Stage 3, 4
  ],
  endings: [] // 需要补充结局规则
}
```

### 3. 创建/编辑卡片文件

根据线路类型，找到对应的文件：

- **公司线**: `src/data/scenarios/corporate.ts`
- **辞职线**: `src/data/scenarios/resign/common.ts`
- **线上职业**: `src/data/scenarios/online/[线路名].ts`
  - `crypto.ts`, `micro_drama.ts`, `mega_app.ts`, `x_platform.ts`, `metaphysics.ts`, `live.ts`, `free_day.ts`, `remote.ts`
- **线下职业**: `src/data/scenarios/offline/[线路名].ts`
  - `delivery.ts`, `stall.ts`, `security.ts`, `cult.ts`, `gym.ts`
- **家里蹲**: `src/data/scenarios/home/common.ts`

### 4. 添加卡片

#### 4.1 命名规范

**卡片ID格式**: `线路_阶段_类型_描述`

- `线路`: 线路缩写（如 `CORP`, `DEL`, `STALL`）
- `阶段`: `S1`, `S2`, `S3`, `S4`
- `类型`: `N` (普通卡) 或 `K` (关键卡)
- `描述`: 简短描述（大写，下划线分隔）

**示例：**
- `DEL_S1_N_INTRO` - 外卖线，阶段1，普通卡，介绍
- `DEL_S2_K_ACCIDENT` - 外卖线，阶段2，关键卡，事故

#### 4.2 普通卡模板

```typescript
'DEL_S1_N_RAIN': {
  id: 'DEL_S1_N_RAIN',
  text: '下大雨了。你的电动车在积水里熄火了。',
  visualStyle: 'delivery',
  leftChoice: { 
    text: '推车送单', 
    nextCardId: '', // 留空，系统自动从卡池抽取
    effects: { money: +20, san: -10, hair: -2 } 
  },
  rightChoice: { 
    text: '取消订单，回家', 
    nextCardId: '', 
    effects: { money: -50, san: +10 } 
  }
}
```

#### 4.3 关键卡模板（必须设置Flag）

```typescript
import { FLAGS } from '../flags';

'DEL_S1_K_CUSTOMER': {
  id: 'DEL_S1_K_CUSTOMER',
  text: '【关键抉择】客户给了差评，说你送晚了。你发现他根本没写门牌号。',
  visualStyle: 'delivery',
  leftChoice: { 
    text: '忍了，道歉', 
    nextCardId: '', 
    effects: { 
      setFlag: FLAGS.DELIVERY.CAREFUL, // ⚠️ 必须设置Flag！
      reputation: -5, 
      money: +10 
    } 
  },
  rightChoice: { 
    text: '怼回去！', 
    nextCardId: '', 
    effects: { 
      setFlag: FLAGS.DELIVERY.SPEED_DEMON, // ⚠️ 必须设置Flag！
      reputation: -20, 
      san: +10 
    } 
  }
}
```

#### 4.4 强关联链（Chain Reaction）

如果选择A后必须立即触发B，使用 `nextCardId`：

```typescript
'DEL_S1_N_ACCIDENT': {
  id: 'DEL_S1_N_ACCIDENT',
  text: '你撞到了路边的垃圾桶。',
  leftChoice: { 
    text: '检查车', 
    nextCardId: 'DEL_S1_N_ACCIDENT_REPAIR', // 立即跳转到结果卡
    effects: { money: -100 } 
  },
  // ...
}

// 结果卡（不需要放入卡池）
'DEL_S1_N_ACCIDENT_REPAIR': {
  id: 'DEL_S1_N_ACCIDENT_REPAIR',
  text: '修车花了100块。你决定以后小心点。',
  // ...
}
```

#### 4.5 条件解锁（Prerequisites）

只有满足条件才能抽到的卡片：

```typescript
'DEL_S2_N_RETURN_CUSTOMER': {
  id: 'DEL_S2_N_RETURN_CUSTOMER',
  text: '上次给差评的客户又下单了。',
  prerequisites: { 
    requiredFlags: [FLAGS.DELIVERY.CAREFUL] // 只有"小心"标签才能遇到
  },
  // ...
}
```

### 5. 更新 storyLines.ts

添加新卡片后，**必须**在 `storyLines.ts` 中更新卡池：

```typescript
'DELIVERY': {
  // ...
  stages: [
    {
      id: 1,
      title: '新手上路',
      normalPool: [
        'DEL_S1_N_INTRO',      // 已有
        'DEL_S1_N_RAIN',       // 新增
        'DEL_S1_N_ACCIDENT',   // 新增
        // ... 继续添加，至少10张
      ],
      keyPool: [
        'DEL_S1_K_CUSTOMER',  // 新增
        // ... 继续添加，至少4张
      ]
    },
    // ...
  ]
}
```

### 6. 添加Flag（如需要）

如果创建了新的Flag，在 `src/data/flags.ts` 中添加：

```typescript
export const FLAGS = {
  // ...
  DELIVERY: {
    SPEED_DEMON: 'del_speed_demon',
    CAREFUL: 'del_careful',
    // 新增Flag
    HERO: 'del_hero', // 新增
  },
  // ...
};
```

### 7. 添加结局规则（Stage 4完成后）

在 `storyLines.ts` 的 `endings` 数组中添加：

```typescript
'DELIVERY': {
  // ...
  endings: [
    {
      endingId: 'WIN_DELIVERY_KING',
      priority: 100, // 优先级（数字越大越优先）
      condition: {
        requiredFlags: [FLAGS.DELIVERY.HERO],
        minMoney: 10000,
        minReputation: 50
      },
      description: '英雄结局：城市守护者'
    },
    // ...
  ]
}
```

---

## 📊 数据量要求

**每条完整线路需要：**
- **普通卡**: 40张（每阶段10张）
- **关键卡**: 16张（每阶段4张）
- **结局卡**: 8张（可选，但建议至少3-5个结局）

**最低要求（可运行）：**
- 每阶段至少4张普通卡 + 1张关键卡
- 至少1个结局规则

---

## ⚠️ 注意事项

### 1. ID冲突检查
- 所有卡片ID必须**全局唯一**
- 使用 `grep` 搜索ID，确保不重复

### 2. 卡片ID必须存在
- `storyLines.ts` 中引用的所有ID必须在对应的场景文件中存在
- 否则游戏会报错

### 3. Flag命名规范
- 格式：`线路_类别_名称`（全小写，下划线分隔）
- 示例：`del_speed_demon`, `corp_suckup`

### 4. 跨线路跳转
- 使用 `startStoryLine: 'TARGET_LINE_ID'` 实现跳转
- 跳转会重置阶段进度，但保留状态（金钱/SAN/Flag）

### 5. 视觉风格（visualStyle）
可用值：`'minimal' | 'chaos' | 'security' | 'vendor' | 'delivery' | 'pixel' | 'corporate' | 'street' | 'event' | 'home' | 'love' | 'hospital' | 'freelance' | 'livestream' | 'farm' | 'ai_lab' | 'temple' | 'noir' | 'cyber' | 'soap' | 'rich' | 'crypto' | 'pet' | 'cult' | 'abstract'`

---

## 🔍 验证清单

完成工作后，检查：

- [ ] 所有新卡片ID在 `storyLines.ts` 中被引用
- [ ] 所有引用的卡片ID在场景文件中存在
- [ ] 关键卡都设置了 `setFlag`
- [ ] Flag定义在 `flags.ts` 中
- [ ] 命名规范正确（ID格式、Flag格式）
- [ ] 至少每阶段有4张普通卡 + 1张关键卡
- [ ] Stage 4完成后有结局规则

---

## 🚀 协作流程建议

1. **声明线路**: 在开始前，说明你要处理哪个线路
2. **分阶段工作**: 先完成Stage 1，再逐步推进
3. **及时更新**: 每完成一批卡片，立即更新 `storyLines.ts`
4. **测试运行**: 确保游戏能正常运行（至少不报错）
5. **文档同步**: 如有新Flag或机制，更新本指南

---

## 📝 示例：完善 DELIVERY 线路

### Step 1: 查看现状
```typescript
// storyLines.ts
'DELIVERY': {
  stages: [
    { id: 1, normalPool: ['DEL_S1_N_INTRO'], keyPool: [] },
    // ... 其他阶段都是空的
  ]
}
```

### Step 2: 添加卡片
```typescript
// src/data/scenarios/offline/delivery.ts
export const DELIVERY_SCENARIOS: Record<string, Scenario> = {
  'DEL_S1_N_INTRO': { /* 已有 */ },
  
  // 新增普通卡
  'DEL_S1_N_RAIN': { /* ... */ },
  'DEL_S1_N_TRAFFIC': { /* ... */ },
  // ... 继续添加
  
  // 新增关键卡
  'DEL_S1_K_CUSTOMER': { /* ... */ },
  // ... 继续添加
};
```

### Step 3: 更新配置
```typescript
// storyLines.ts
'DELIVERY': {
  stages: [
    {
      id: 1,
      normalPool: ['DEL_S1_N_INTRO', 'DEL_S1_N_RAIN', 'DEL_S1_N_TRAFFIC', /* ... */],
      keyPool: ['DEL_S1_K_CUSTOMER', /* ... */]
    },
    // ...
  ]
}
```

---

## 🎨 创作建议

1. **保持风格一致**: 参考 `corporate.ts` 的写作风格
2. **数值平衡**: 不要设置过于极端的数值变化
3. **剧情连贯**: 考虑前后关联，使用Flag和条件解锁
4. **幽默感**: 保持游戏的黑色幽默风格
5. **多样性**: 每阶段的卡片应该有不同场景和选择

---

## ❓ 常见问题

**Q: 我可以修改已有线路吗？**  
A: 可以，但建议先沟通，避免冲突。

**Q: 卡片数量不够会怎样？**  
A: 游戏仍可运行，但会重复抽取已有卡片，体验较差。

**Q: 如何测试我的卡片？**  
A: 运行游戏，选择对应线路，观察卡片是否正常出现。

**Q: Flag可以跨线路使用吗？**  
A: 可以！这是实现跨线路联动的关键。

---

**祝创作愉快！** 🎉
