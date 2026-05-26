/**
 * 五种 AI 一人公司启动身份的类型定义
 */
export type IdentityKey = "expressor" | "productizer" | "creator" | "deliverer" | "technician";

export interface Identity {
  key: IdentityKey;
  label: string;
  tags: string[];
  description: string;
  color: string;
}

export const IDENTITIES: Identity[] = [
  {
    key: "expressor",
    label: "表达者",
    tags: ["观点", "内容", "讲解", "信任"],
    description: "擅长用语言和内容建立影响力，让别人信任你、关注你",
    color: "#E21B2D",
  },
  {
    key: "productizer",
    label: "产品化者",
    tags: ["工具", "流程", "智能体", "小程序"],
    description: "擅长把解决方案打包成可复用的产品或工具",
    color: "#FF6B35",
  },
  {
    key: "creator",
    label: "创作者",
    tags: ["画面", "故事", "作品", "样片"],
    description: "擅长用视觉、故事和创意作品传达价值",
    color: "#9333EA",
  },
  {
    key: "deliverer",
    label: "交付者",
    tags: ["业务", "流程", "效率", "结果"],
    description: "擅长高效完成具体任务，用结果说话",
    color: "#0EA5E9",
  },
  {
    key: "technician",
    label: "技术者",
    tags: ["工程", "专业", "壁垒", "系统"],
    description: "擅长构建技术系统，有专业壁垒",
    color: "#10B981",
  },
];

/**
 * 题目权重：每题可同时为多个身份贡献得分
 * 格式：{ 身份key: 权重倍数 }
 * 最终该身份加分 = 用户选择分数 × 权重
 */
export type QuestionWeights = Partial<Record<IdentityKey, number>>;

export interface Question {
  id: number;
  text: string;          // 第一人称陈述句
  weights: QuestionWeights;
}

/**
 * 20 道题目 + 权重
 *
 * 设计原则：
 * - 主权重题（单身份权重=2）：强信号题，直接考察该身份核心特质
 * - 交叉权重题（双身份各1）：考察两种身份共有的特质，避免过度极化
 * - 每种身份在所有题中的总权重约为 16，确保满分可比
 */
export const QUESTIONS: Question[] = [
  // ── 表达者核心题（权重主力在 expressor）──
  {
    id: 1,
    text: "我比较擅长把复杂问题讲清楚，让别人听懂。",
    weights: { expressor: 2 },
  },
  {
    id: 2,
    text: "我喜欢输出观点，写文章或录视频对我来说不费劲。",
    weights: { expressor: 2 },
  },
  {
    id: 3,
    text: "我身边有人愿意听我分析事情，觉得我讲的有道理。",
    weights: { expressor: 2 },
  },
  {
    id: 4,
    text: "我觉得通过持续表达来建立个人品牌是适合我的路。",
    weights: { expressor: 2 },
  },

  // ── 产品化者核心题 ──
  {
    id: 5,
    text: "我喜欢把一个流程或解决方案打包成工具，让别人也能直接用。",
    weights: { productizer: 2 },
  },
  {
    id: 6,
    text: "我有过把某件事系统化、标准化的经历，并且做得不错。",
    weights: { productizer: 2 },
  },
  {
    id: 7,
    text: "我对「做一个小程序/智能体/模板卖给别人」这类方向很感兴趣。",
    weights: { productizer: 2 },
  },
  {
    id: 8,
    text: "我更想做一个能持续自动运转的产品，而不是每次都靠自己亲自交付。",
    weights: { productizer: 2 },
  },

  // ── 创作者核心题 ──
  {
    id: 9,
    text: "我有视觉审美或故事感，做出来的东西看起来比同类作品好看。",
    weights: { creator: 2 },
  },
  {
    id: 10,
    text: "我喜欢用画面、视频或设计来表达一个想法，而不只是用文字。",
    weights: { creator: 2 },
  },
  {
    id: 11,
    text: "我对 AI 图像、AI 视频、AI 设计这类创作方向有明显兴趣。",
    weights: { creator: 2 },
  },
  {
    id: 12,
    text: "我相信自己有创作潜力，只是以前缺少合适的工具和机会。",
    weights: { creator: 2 },
  },

  // ── 交付者核心题 ──
  {
    id: 13,
    text: "我做事执行力强，交给我的事情我会认真做好并按时完成。",
    weights: { deliverer: 2 },
  },
  {
    id: 14,
    text: "我擅长用 AI 工具大幅提升自己的工作效率，做同样的事情比别人快。",
    weights: { deliverer: 2 },
  },
  {
    id: 15,
    text: "我在某个行业或领域有实际的业务经验，知道怎么把事情做到位。",
    weights: { deliverer: 2 },
  },
  {
    id: 16,
    text: "我觉得靠接单、服务客户、交付结果来赚钱是适合我的起点。",
    weights: { deliverer: 2 },
  },

  // ── 技术者核心题 ──
  {
    id: 17,
    text: "我有编程基础，或者我对学习编程/开发有明显兴趣。",
    weights: { technician: 2 },
  },
  {
    id: 18,
    text: "我理解系统设计、API 调用或自动化流程的基本逻辑。",
    weights: { technician: 2 },
  },
  {
    id: 19,
    text: "我对构建技术壁垒、让别人难以复制我的产品感兴趣。",
    weights: { technician: 2 },
  },
  {
    id: 20,
    text: "我愿意花时间深入一个技术方向，成为那个垂直领域的专家。",
    weights: { technician: 2 },
  },
];

/**
 * 每种身份在所有题目中的最大理论得分（满分 5 × 所有权重之和）
 * 用于计算百分比，保证五种身份的百分比在同一基准下可比
 */
export function getMaxScoreForIdentity(key: IdentityKey): number {
  let total = 0;
  for (const q of QUESTIONS) {
    total += (q.weights[key] ?? 0) * 5;
  }
  return total;
}

/**
 * 测评答案：题目id → 用户选择的分数(1-5)
 */
export type Answers = Record<number, number>;

/**
 * 计算五种身份的原始得分
 * 得分 = Σ(用户选择分数 × 该题对应身份的权重)
 */
export function calculateScores(answers: Answers): Record<IdentityKey, number> {
  const scores: Record<IdentityKey, number> = {
    expressor: 0,
    productizer: 0,
    creator: 0,
    deliverer: 0,
    technician: 0,
  };

  for (const question of QUESTIONS) {
    const userScore = answers[question.id] ?? 0;
    for (const [identityKey, weight] of Object.entries(question.weights) as [IdentityKey, number][]) {
      scores[identityKey] += userScore * weight;
    }
  }

  return scores;
}

/**
 * 计算五种身份的百分比得分（0-100）
 * percentage = rawScore / maxPossibleScore × 100
 */
export function calculatePercentages(
  scores: Record<IdentityKey, number>
): Record<IdentityKey, number> {
  const percentages = {} as Record<IdentityKey, number>;
  for (const identity of IDENTITIES) {
    const max = getMaxScoreForIdentity(identity.key);
    percentages[identity.key] = max > 0 ? Math.round((scores[identity.key] / max) * 100) : 0;
  }
  return percentages;
}

/**
 * 主副身份分差类型
 */
export type IdentityGapType =
  | "clear"    // 分差 ≥ 12：主身份清晰
  | "moderate" // 分差 6-11：主身份明确，副身份也明显
  | "compound"; // 分差 ≤ 5：复合型启动身份

export function getGapType(primaryPct: number, secondaryPct: number): IdentityGapType {
  const diff = primaryPct - secondaryPct;
  if (diff >= 12) return "clear";
  if (diff >= 6) return "moderate";
  return "compound";
}

export const GAP_TYPE_LABELS: Record<IdentityGapType, string> = {
  clear: "主身份清晰",
  moderate: "主副身份明显",
  compound: "复合型启动",
};

export const GAP_TYPE_DESCRIPTIONS: Record<IdentityGapType, string> = {
  clear: "你的主身份方向非常突出，优先沿主身份路径推进即可。",
  moderate: "你的主身份明确，但副身份也很显著，两者可以协同发力。",
  compound: "你是典型的复合型，主副身份难以明显区分，建议先选一个方向全力推进，再整合另一个。",
};

/**
 * 获取排序后的身份列表（按百分比从高到低）
 */
export function getRankedIdentities(
  scores: Record<IdentityKey, number>,
  percentages: Record<IdentityKey, number>
): { identity: Identity; score: number; percentage: number }[] {
  return IDENTITIES.map((identity) => ({
    identity,
    score: scores[identity.key],
    percentage: percentages[identity.key],
  })).sort((a, b) => b.percentage - a.percentage);
}
