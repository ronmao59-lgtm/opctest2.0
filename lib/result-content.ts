/**
 * 五种身份的详细结果文案 + 组合建议 + 方向卡模板
 * 所有内容均为前端内置，不调用 AI 接口
 */
import type { IdentityKey } from "./quiz-data";

// ─── 类型定义 ────────────────────────────────────────────────

export interface IdentityResult {
  key: IdentityKey;
  label: string;
  title: string;             // 标题
  tagline: string;           // 一句话总结
  interpretation: string;    // 身份解读
  recommendedDirections: string[];  // 适合方向
  notRecommended: string[];         // 当前不建议优先做
  minimalProduct: string[];         // 推荐最小入口产品（列表）
  positioningDraft: string;         // 定位句草稿
  verification48h: string;          // 48小时验证动作
  riskWarning: string;              // 风险提醒
  nextStep: string;                 // 下一步建议
}

// ─── 五种身份详细文案 ─────────────────────────────────────────

export const IDENTITY_RESULTS: Record<IdentityKey, IdentityResult> = {

  expressor: {
    key: "expressor",
    label: "表达者",
    title: "你更适合从「表达者」启动",
    tagline: "你适合靠观点、内容、讲解和信任启动 AI 一人公司。",
    interpretation:
      "你不一定要成为最懂技术的人，但你需要把复杂问题讲清楚，把客户的混乱变成路径。你的优势在于表达、理解、判断和建立信任。如果你能把经验整理成方法，再把方法变成客户能体验的小结果，就能形成很好的启动路径。",
    recommendedDirections: [
      "AI 个人 IP",
      "AI 课程",
      "AI 咨询",
      "AI 内容增长",
      "AI 训练营",
      "AI 知识产品",
    ],
    notRecommended: [
      "纯硬件技术原型",
      "过重工程类方案",
      "完全不依赖表达和信任建设的产品路线",
    ],
    minimalProduct: [
      "99 元方向诊断",
      "39 元体验课",
      "AI 一人公司方向测评",
      "7 天内容选题包",
      "个人 IP 体检报告",
    ],
    positioningDraft:
      "我帮助想做 AI 一人公司但不知道方向的人，通过方向测评和定位诊断，找到第一个可启动的商业入口。",
    verification48h:
      "找 5 个正在学 AI 但不知道如何变现的人，问他们是否愿意做一次方向测评或低价诊断。",
    riskWarning:
      "你容易只输出内容，却没有入口产品承接。下一步要尽快把表达能力变成可体验的小产品。",
    nextStep:
      "先围绕一个具体人群讲清一个具体问题，不要一开始讲太大的 AI 趋势。用内容建立信任，用一个小诊断或小测评承接客户行动。",
  },

  productizer: {
    key: "productizer",
    label: "产品化者",
    title: "你更适合从「产品化者」启动",
    tagline: "你适合靠工具、流程、智能体、模板和小程序启动 AI 一人公司。",
    interpretation:
      "你擅长把重复发生的事情拆成流程，并封装成可复用的小产品。你的核心优势是结构化能力、流程意识和产品化思维。如果你能找到一个高频、具体、愿意付费的问题，就可以先做一个小工具、小智能体或小测评来验证。",
    recommendedDirections: [
      "AI 智能体定制",
      "AI 小程序",
      "AI 测评工具",
      "报告生成器",
      "提示词工具",
      "内容生产工具",
    ],
    notRecommended: [
      "纯情绪表达型内容账号",
      "完全依赖高频直播成交的路线",
      "一上来就做复杂 SaaS 系统",
    ],
    minimalProduct: [
      "智能体体验版",
      "提示词包",
      "测评表",
      "小程序原型",
      "自动报告 Demo",
      "99 元工具体验包",
    ],
    positioningDraft:
      "我帮助知识博主，把重复的选题和脚本流程做成 AI 智能体，让他每天 30 分钟生成一周内容素材。",
    verification48h:
      "找 5 个知识博主或课程老师，给他们演示一次「输入一个主题，生成 3 个选题和 1 条脚本」的体验版。",
    riskWarning:
      "你容易只做工具，却没有建立信任和认知解释。下一步要补充最基本的表达与展示能力。",
    nextStep:
      "不要一开始做大系统。先做一个客户可以立刻体验的小版本，比如一个智能体体验版、一个测评表、一个自动报告 Demo。先验证客户是否愿意用，再考虑升级产品。",
  },

  creator: {
    key: "creator",
    label: "创作者",
    title: "你更适合从「创作者」启动",
    tagline: "你适合靠画面、故事、审美、视觉作品和内容样片启动 AI 一人公司。",
    interpretation:
      "你不一定要先讲很多理论，而是要先拿出一个让客户看见效果的作品。你的优势在于审美、创意、故事表达和视觉呈现。如果你能把作品和客户需求连接起来，就很适合从 AIGC 内容、动画、短视频、数字人、视觉设计等方向切入。",
    recommendedDirections: [
      "AIGC 短视频",
      "AI 动画",
      "AI 动漫",
      "AI 数字人",
      "AI 视觉设计",
      "AI 3D 建模",
      "AI 广告片",
      "AI 故事短剧",
    ],
    notRecommended: [
      "纯流程咨询型服务",
      "纯工程技术型深度交付",
      "没有作品展示的抽象课程路线",
    ],
    minimalProduct: [
      "15 秒 AI 动画小样",
      "角色设定图",
      "分镜脚本",
      "视觉 Demo",
      "数字人样片",
      "3D 模型草图",
    ],
    positioningDraft:
      "我帮助国学和文旅 IP，用 AI 制作低成本 3D 国风动画样片，让他们在 7 天内看到一个可传播的视频 Demo。",
    verification48h:
      "做一条 15 秒视觉样片或角色设定图，发给 5 个可能需要视觉内容的账号或商家，询问是否愿意继续定制。",
    riskWarning:
      "你容易只做作品，不做成交路径。下一步要让作品背后连接一个明确的入口产品。",
    nextStep:
      "先用一个小样证明你的能力。不要只说你会 AIGC，要让客户看到你能做出的结果。作品发布时，要明确告诉客户下一步可以如何找你体验或定制。",
  },

  deliverer: {
    key: "deliverer",
    label: "交付者",
    title: "你更适合从「交付者」启动",
    tagline: "你适合靠解决真实业务问题启动 AI 一人公司。",
    interpretation:
      "你的优势不是讲概念，而是帮客户降本、提效、转化、管理。你适合从客户真实业务流程切入，找到重复、耗时、低效的环节，再用 AI 做一个小流程、小工具或小系统来解决。",
    recommendedDirections: [
      "企业 AI 工作流",
      "AI 自动化",
      "AI 客服",
      "AI 销售跟进",
      "AI 知识库",
      "AI 会议纪要",
      "AI 报价系统",
      "AI SOP 助手",
    ],
    notRecommended: [
      "纯内容流量型个人 IP 路线",
      "过度依赖视觉创作的方向",
      "没有具体业务场景的大而全方案",
    ],
    minimalProduct: [
      "免费 AI 效率体检",
      "199 元流程诊断",
      "工作流 POC",
      "单流程自动化 Demo",
      "企业知识库体验版",
    ],
    positioningDraft:
      "我帮助 10 人以内的小团队，把重复客服和销售跟进流程做成 AI 工作流，每周节省 10 小时人工沟通时间。",
    verification48h:
      "找 3 个小团队老板，问他们团队里最重复、最耗时间的流程是什么，并免费做一次 AI 效率体检。",
    riskWarning:
      "你容易过早谈大方案。下一步要先用一个小流程、小场景切进去，不要一上来做大系统。",
    nextStep:
      "先找一个真实业务场景，不要一开始讲「企业 AI 转型」。你要帮助客户看到一个具体流程如何被 AI 优化，比如客服回复、销售跟进、会议纪要、报价生成。",
  },

  technician: {
    key: "technician",
    label: "技术者",
    title: "你更适合从「技术者」启动",
    tagline: "你适合靠工程能力、专业壁垒、硬件能力或复杂系统能力启动 AI 一人公司。",
    interpretation:
      "你的优势不是大众化传播，而是专业深度和交付门槛。你适合把技术能力转化成客户能理解的小结果，比如原型评估、技术诊断、脚本工具、建模方案、工程流程优化等。",
    recommendedDirections: [
      "AI 硬件原型",
      "AI PCB 辅助设计",
      "AI 嵌入式方案",
      "AI 3D 建模",
      "AI 工业设计",
      "AI 芯片辅助",
      "AI 工程脚本",
      "AI 技术插件",
    ],
    notRecommended: [
      "纯流量型短视频路线",
      "纯情绪价值型课程路线",
      "没有专业壁垒的泛 AI 工具教学",
    ],
    minimalProduct: [
      "技术诊断",
      "原型评估",
      "PCB 检查建议",
      "3D 模型初稿",
      "小型脚本工具",
      "工程流程优化建议",
    ],
    positioningDraft:
      "我帮助硬件创业团队，用 AI 辅助梳理原型方案和 PCB 设计检查，降低早期试错成本。",
    verification48h:
      "找 3 个硬件、软件、建模或工程类创业者，问他们早期技术验证中最卡的环节是什么，并提供一次低成本技术诊断。",
    riskWarning:
      "你容易技术很强，但市场表达不够清楚。下一步要把专业能力翻译成客户听得懂的小结果。",
    nextStep:
      "不要只展示技术能力，要把技术能力包装成客户能理解的结果。比如不是「我会写脚本」，而是「我能帮你把某个重复工程流程自动化」。",
  },
};

// ─── 身份组合建议 ─────────────────────────────────────────────

export interface CombinationResult {
  route: string;    // 适合路线
  advice: string;   // 组合建议
}

/** 通用组合建议（无预设时使用） */
const FALLBACK_COMBINATION: CombinationResult = {
  route: "主身份启动 + 副身份增强",
  advice:
    "你的主身份决定启动方式，副身份决定增强方式。建议先围绕主身份设计最小入口产品，再用副身份补足传播、产品、创作、交付或技术能力。",
};

/** 预设组合建议表 */
const COMBINATION_MAP: Partial<Record<IdentityKey, Partial<Record<IdentityKey, CombinationResult>>>> = {
  expressor: {
    productizer: {
      route: "AI 个人 IP + 智能体 / 测评工具",
      advice:
        "你适合一边讲清问题，一边把方法封装成工具，形成内容 + 产品双轮驱动。你可以先用内容建立信任，再用测评、智能体、小程序或模板包承接客户行动。",
    },
    creator: {
      route: "内容 IP + 视觉表达",
      advice:
        "你适合用观点和画面双重方式建立影响力。可以用短视频、图文、故事化视觉内容来放大表达效果。",
    },
    deliverer: {
      route: "行业认知 + 业务诊断",
      advice:
        "你适合用内容讲清行业问题，再用诊断服务承接客户。你的优势是既能建立认知信任，也能落到真实业务问题。",
    },
    technician: {
      route: "内容表达 + 技术背书",
      advice:
        "你能讲清楚技术在做什么，这是大多数技术者缺失的能力。先用内容建立信任，再把技术能力作为交付壁垒。",
    },
  },
  productizer: {
    expressor: {
      route: "智能体 / 测评工具 + 内容信任",
      advice:
        "你适合先做一个小工具或智能体，再通过内容讲清它解决了什么问题。你的关键不是做更多功能，而是让客户理解为什么需要这个工具。",
    },
    creator: {
      route: "工具产品 + AIGC 展示",
      advice:
        "你适合把工具和视觉效果结合起来。先做一个小工具，再用作品或案例展示工具的实际效果，会比单纯讲功能更容易被客户理解。",
    },
    deliverer: {
      route: "工具产品 + 业务落地",
      advice:
        "你适合从一个小工具切入，再逐步延伸为客户解决方案。你的优势是既能做工具，也能理解工具如何真正落到业务流程里。",
    },
    technician: {
      route: "技术能力 + 工具产品",
      advice:
        "你适合把技术能力封装成小工具、小插件或自动化脚本。先用一个明确的小结果切入，不要一开始做复杂平台。",
    },
  },
  creator: {
    expressor: {
      route: "视觉作品 + 内容解释",
      advice:
        "你适合先用作品抓住注意力，再用表达讲清作品背后的价值。作品负责吸引，表达负责建立信任。",
    },
    productizer: {
      route: "AIGC 内容 + 模板工具 / 自动化流程",
      advice:
        "你不仅能做作品，还适合把自己的创作流程包装成模板、工具或智能体。你可以先用作品吸引客户，再用产品化流程提高交付效率。",
    },
    deliverer: {
      route: "视觉创作 + 业务交付",
      advice:
        "你有创作能力，也有业务执行力。可以先做作品建立信任，再用真实业务案例证明你的交付质量，形成作品 + 案例双重背书。",
    },
    technician: {
      route: "视觉创作 + 技术实现",
      advice:
        "你有审美，也有技术能力，可以做出既好看又能跑起来的 AI 产品。先用视觉样片打开客户兴趣，再用技术能力保障交付质量。",
    },
  },
  deliverer: {
    expressor: {
      route: "业务诊断 + 内容表达",
      advice:
        "你先交付建立口碑，再用内容扩大影响力。靠实际案例说话，是建立信任最快的方式。",
    },
    productizer: {
      route: "业务诊断 + 工具封装",
      advice:
        "你适合先做业务流程诊断，再把重复需求封装成工具或模板。先服务一个具体场景，再把它产品化。",
    },
    creator: {
      route: "业务交付 + 视觉展示",
      advice:
        "你有业务经验，也有视觉创作能力。可以用真实案例 + 视觉展示双重方式建立说服力，让客户既看到结果又看到效果。",
    },
    technician: {
      route: "企业 AI 工作流 + 技术实施方案",
      advice:
        "你适合从真实业务场景切入，再用技术能力增强壁垒。不要先讲复杂技术，要先找到客户最重复、最耗时、最想解决的流程。",
    },
  },
  technician: {
    expressor: {
      route: "技术原型 + 内容表达",
      advice:
        "技术 + 表达是 AI 时代的黄金组合。你能做出好东西，又能让别人听懂你在解决什么问题。先用内容建立信任，再用技术能力作为核心交付壁垒。",
    },
    productizer: {
      route: "技术能力 + 工具产品",
      advice:
        "你适合把技术能力封装成小工具、小插件或自动化脚本。先用一个明确的小结果切入，不要一开始做复杂平台。",
    },
    creator: {
      route: "技术原型 + 视觉展示",
      advice:
        "你有技术深度，也有视觉表达能力。可以做出既能跑起来又好看的 AI 产品原型，先用视觉样片打动客户，再用技术实力保障交付。",
    },
    deliverer: {
      route: "技术原型 + 业务落地",
      advice:
        "你适合用技术解决真实业务问题。你的重点不是炫技，而是把专业能力变成客户能看懂的效率提升、成本降低或流程优化。",
    },
  },
};

/**
 * 获取主副身份组合建议
 */
export function getCombinationInterpretation(
  primary: IdentityKey,
  secondary: IdentityKey
): CombinationResult {
  return COMBINATION_MAP[primary]?.[secondary] ?? FALLBACK_COMBINATION;
}

// ─── 方向卡模板 ───────────────────────────────────────────────

export interface DirectionCardContent {
  primaryLabel: string;
  secondaryLabel: string;
  aiDirection: string;
  secondaryBoost: string;
  minimalProduct: string;
  verification: string;
}

const DIRECTION_CARD_PRIMARY: Record<
  IdentityKey,
  { aiDirection: string; minimalProduct: string; verification: string }
> = {
  expressor: {
    aiDirection: "AI 个人 IP 孵化 / AI 课程方向诊断",
    minimalProduct: "一次 AI 方向诊断，或一份个人 IP 体检报告",
    verification:
      "找 5 位正在学 AI 但不知道如何变现的人，发出一次方向诊断邀请，询问他们是否愿意体验一次低价诊断。",
  },
  productizer: {
    aiDirection: "AI 智能体搭建 / AI 测评工具产品化",
    minimalProduct: "一个智能体体验版，或一个测评表原型",
    verification:
      "找 5 位知识博主或课程老师，演示一次「输入主题生成选题和脚本」的体验版，并收集他们的反馈。",
  },
  creator: {
    aiDirection: "AIGC 视觉内容创作 / AI 动画样片",
    minimalProduct: "15 秒 AI 视觉样片，或一张完整的角色设定图",
    verification:
      "做一个小样，发给 5 个文旅、国学、品牌或内容账号，询问他们是否愿意继续定制。",
  },
  deliverer: {
    aiDirection: "企业 AI 工作流优化 / AI 自动化落地",
    minimalProduct: "一次 AI 效率体检，或单流程 POC 演示",
    verification:
      "找 3 位小团队老板，问他们团队里最重复、最耗时的流程是什么，并给出一条可自动化的具体建议。",
  },
  technician: {
    aiDirection: "AI 技术原型开发 / 工程辅助工具",
    minimalProduct: "技术诊断报告、原型评估，或一个解决具体痛点的小型脚本工具",
    verification:
      "找 3 位硬件、软件、建模或工程类创业者，问他们早期技术验证中最卡的环节，并提供一次低成本技术诊断。",
  },
};

const DIRECTION_CARD_SECONDARY: Record<IdentityKey, string> = {
  expressor: "用内容表达和案例讲解建立信任，让客户更容易理解你的价值。",
  productizer: "把方法封装成工具、模板或智能体，提高复用和交付效率。",
  creator: "用视觉样片、案例图和作品展示增强吸引力。",
  deliverer: "把方向落到真实业务场景里，用结果增强说服力。",
  technician: "用专业能力和技术实现增强壁垒与可信度。",
};

/**
 * 根据主身份和副身份生成方向卡内容
 */
export function getDirectionCardContent(
  primary: IdentityKey,
  secondary: IdentityKey
): DirectionCardContent {
  const primaryData = DIRECTION_CARD_PRIMARY[primary];
  return {
    primaryLabel: IDENTITY_RESULTS[primary].label,
    secondaryLabel: IDENTITY_RESULTS[secondary].label,
    aiDirection: primaryData.aiDirection,
    secondaryBoost: DIRECTION_CARD_SECONDARY[secondary],
    minimalProduct: primaryData.minimalProduct,
    verification: primaryData.verification,
  };
}
