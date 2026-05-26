"use client";

import { useSearchParams, useRouter } from "next/navigation";
import { Suspense, useRef } from "react";
import {
  Radar,
  RadarChart,
  PolarGrid,
  PolarAngleAxis,
  ResponsiveContainer,
} from "recharts";
import { toPng } from "html-to-image";
import {
  QUESTIONS,
  IDENTITIES,
  calculateScores,
  calculatePercentages,
  getRankedIdentities,
  getGapType,
  GAP_TYPE_LABELS,
  GAP_TYPE_DESCRIPTIONS,
} from "@/lib/quiz-data";
import type { Answers } from "@/lib/quiz-data";
import { IDENTITY_RESULTS, getCombinationInterpretation, getDirectionCardContent } from "@/lib/result-content";

/**
 * 结果页内容组件（需要 useSearchParams，包在 Suspense 中）
 */
function ResultContent() {
  const searchParams = useSearchParams();
  const router = useRouter();
  // 方向卡容器 ref，用于导出 PNG
  const directionCardRef = useRef<HTMLDivElement>(null);
  // 完整报告区域 ref，用于导出长图
  const reportRef = useRef<HTMLDivElement>(null);

  // 从 URL 参数中解析答案
  const answers: Answers = {};
  QUESTIONS.forEach((q) => {
    const val = searchParams.get(`q${q.id}`);
    if (val) answers[q.id] = parseInt(val, 10);
  });

  // 如果答案不完整，跳回首页
  const answeredCount = Object.keys(answers).length;
  if (answeredCount < QUESTIONS.length) {
    return (
      <div className="min-h-screen bg-[#F5F6F8] flex items-center justify-center">
        <div className="text-center">
          <p className="text-[#6B7280] mb-4">
            {answeredCount === 0 ? "请先完成测评" : `答案不完整（${answeredCount}/${QUESTIONS.length}）`}
          </p>
          <button
            onClick={() => router.push("/")}
            className="bg-[#E21B2D] text-white px-6 py-2 rounded-lg text-sm"
          >
            返回首页
          </button>
        </div>
      </div>
    );
  }

  // 计算得分和百分比
  const scores = calculateScores(answers);
  const percentages = calculatePercentages(scores);
  const ranked = getRankedIdentities(scores, percentages);
  const primaryIdentity = ranked[0].identity;
  const secondaryIdentity = ranked[1].identity;
  const primaryResult = IDENTITY_RESULTS[primaryIdentity.key];
  const combination = getCombinationInterpretation(
    primaryIdentity.key,
    secondaryIdentity.key
  );
  const gapType = getGapType(ranked[0].percentage, ranked[1].percentage);
  const directionCard = getDirectionCardContent(primaryIdentity.key, secondaryIdentity.key);

  // 雷达图数据（满分用实际权重最大分，统一用100方便展示）
  const radarData = IDENTITIES.map((identity) => ({
    subject: identity.label,
    score: percentages[identity.key],
    fullMark: 100,
  }));

  // 保存完整报告为 PNG 长图
  async function handleSaveReport() {
    const node = reportRef.current;
    if (!node) return;
    try {
      const w = node.scrollWidth;
      const h = node.scrollHeight;
      const dataUrl = await toPng(node, {
        pixelRatio: 2,
        cacheBust: true,
        backgroundColor: "#F5F6F8",
        width: w,
        height: h,
        style: {
          width: `${w}px`,
          height: `${h}px`,
          transform: "none",
          margin: "0",
          left: "0",
          overflow: "visible",
        },
      });
      const link = document.createElement("a");
      link.download = "AI一人公司启动身份测评报告.png";
      link.href = dataUrl;
      link.click();
    } catch {
      alert("图片生成失败，请截图保存报告区域。");
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8]">
      {/* 顶部 Header */}
      <header className="bg-[#111214] relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#E21B2D]" />
        <div className="max-w-4xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-[#6B7280] hover:text-white text-sm flex items-center gap-1.5 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M11 7H3M3 7L7 3M3 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            重新测评
          </button>
          <span className="text-white font-medium text-sm">测评结果</span>
          <div className="w-16" />
        </div>
      </header>

      {/* 完整报告区域（导出长图的范围，必须是全宽容器） */}
      <div ref={reportRef} className="w-full bg-[#F5F6F8]">
        <div className="max-w-4xl mx-auto px-4 py-6 sm:py-8">
        {/* ── A. 顶部总结区 ── */}
        <div className="bg-[#111214] rounded-2xl p-6 sm:p-8 mb-6 relative overflow-hidden">
          {/* 背景装饰 */}
          <div className="absolute top-0 right-0 w-40 h-40 rounded-full bg-[#E21B2D]/5 -translate-y-1/2 translate-x-1/4" />
          <div className="absolute bottom-0 left-0 w-24 h-24 rounded-full bg-[#E21B2D]/5 translate-y-1/2 -translate-x-1/4" />
          <div className="absolute top-3 left-4 w-3 h-3 border-l-2 border-t-2 border-[#E21B2D] opacity-40" />
          <div className="absolute top-3 right-4 w-3 h-3 border-r-2 border-t-2 border-[#E21B2D] opacity-40" />

          <div className="relative">
            <div className="text-[#E21B2D] text-xs font-medium tracking-widest uppercase mb-4 flex items-center gap-2">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E21B2D]" />
              测评完成
            </div>

            <div className="flex flex-col sm:flex-row sm:items-center gap-4 mb-4">
              {/* 主身份 */}
              <div>
                <div className="text-[#6B7280] text-xs mb-1">主启动身份</div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-1 h-8 rounded-full"
                    style={{ backgroundColor: primaryIdentity.color }}
                  />
                  <span className="text-white text-3xl sm:text-4xl font-bold">
                    {primaryIdentity.label}
                  </span>
                </div>
              </div>

              <div className="hidden sm:block text-[#3F4146] text-2xl font-light">+</div>

              {/* 副身份 */}
              <div>
                <div className="text-[#6B7280] text-xs mb-1">副启动身份</div>
                <div className="flex items-center gap-2">
                  <div
                    className="w-1 h-6 rounded-full"
                    style={{ backgroundColor: secondaryIdentity.color }}
                  />
                  <span className="text-[#D1D5DB] text-xl sm:text-2xl font-semibold">
                    {secondaryIdentity.label}
                  </span>
                </div>
              </div>
            </div>

            {/* 一句话总结 */}
            <p className="text-[#9CA3AF] text-sm leading-relaxed border-l-2 border-[#E21B2D] pl-3 mb-4">
              {primaryResult.tagline}
            </p>

            {/* 分差标签 */}
            <div className="flex items-center gap-2">
              <span className="text-[10px] px-2 py-1 rounded border font-medium tracking-wide"
                style={{
                  borderColor: gapType === "clear" ? "#E21B2D" : gapType === "moderate" ? "#FF6B35" : "#9333EA",
                  color:       gapType === "clear" ? "#E21B2D" : gapType === "moderate" ? "#FF6B35" : "#9333EA",
                  backgroundColor: gapType === "clear" ? "rgba(226,27,45,0.08)" : gapType === "moderate" ? "rgba(255,107,53,0.08)" : "rgba(147,51,234,0.08)",
                }}
              >
                {GAP_TYPE_LABELS[gapType]}
              </span>
              <span className="text-[#6B7280] text-xs">{GAP_TYPE_DESCRIPTIONS[gapType]}</span>
            </div>
          </div>
        </div>

        {/* ── B. 可视化区 ── */}
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-4 mb-6">
          {/* 雷达图（桌面端显示，移动端放在得分条下方） */}
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl p-5 order-2 lg:order-1"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
          >
            <h3 className="text-[#111111] font-semibold text-sm mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#E21B2D] rounded-full" />
              能力雷达图
            </h3>
            <div className="h-52 sm:h-60">
              <ResponsiveContainer width="100%" height="100%">
                <RadarChart data={radarData} margin={{ top: 10, right: 20, bottom: 10, left: 20 }}>
                  <PolarGrid stroke="#E5E7EB" />
                  <PolarAngleAxis
                    dataKey="subject"
                    tick={{ fontSize: 12, fill: "#6B7280" }}
                  />
                  <Radar
                    name="得分"
                    dataKey="score"
                    stroke="#E21B2D"
                    fill="#E21B2D"
                    fillOpacity={0.15}
                    strokeWidth={2}
                  />
                </RadarChart>
              </ResponsiveContainer>
            </div>
          </div>

          {/* 五条横向得分条 */}
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl p-5 order-1 lg:order-2"
            style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
          >
            <h3 className="text-[#111111] font-semibold text-sm mb-4 flex items-center gap-2">
              <span className="w-1 h-4 bg-[#E21B2D] rounded-full" />
              五项得分
            </h3>
            <div className="space-y-3">
              {ranked.map((item, idx) => (
                <div key={item.identity.key}>
                  <div className="flex items-center justify-between mb-1">
                    <div className="flex items-center gap-2">
                      {/* 排名 */}
                      <span className="text-[#9CA3AF] text-xs w-4">{idx + 1}</span>
                      <span
                        className={`text-sm font-medium ${
                          idx === 0 ? "text-[#111111]" : "text-[#2B2B2B]"
                        }`}
                      >
                        {item.identity.label}
                      </span>
                      {idx === 0 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#E21B2D]/10 text-[#E21B2D] rounded font-medium">
                          主
                        </span>
                      )}
                      {idx === 1 && (
                        <span className="text-[10px] px-1.5 py-0.5 bg-[#F5F6F8] text-[#6B7280] rounded border border-[#E5E7EB] font-medium">
                          副
                        </span>
                      )}
                    </div>
                    <span className="text-[#6B7280] text-xs">
                      {item.percentage}%
                    </span>
                  </div>
                  {/* 得分条 */}
                  <div className="h-2 bg-[#F5F6F8] rounded-full overflow-hidden">
                    <div
                      className="h-full rounded-full transition-all duration-700"
                      style={{
                        width: `${item.percentage}%`,
                        backgroundColor: item.identity.color,
                        opacity: idx === 0 ? 1 : 0.6,
                      }}
                    />
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* ── C. 详细建议区 ── */}
        <div className="space-y-4 mb-6">
          <h2 className="text-[#111111] font-bold text-lg flex items-center gap-2">
            <span className="w-1 h-5 bg-[#E21B2D] rounded-full" />
            详细建议
          </h2>

          {/* 身份解读 */}
          <DetailCard
            icon="01"
            title={`${primaryIdentity.label} · 身份解读`}
          >
            <p className="text-[#2B2B2B] text-sm leading-relaxed">{primaryResult.interpretation}</p>
          </DetailCard>

          {/* 身份组合解读 */}
          <DetailCard icon="02" title="身份组合解读">
            <div className="mb-2">
              <span className="text-[10px] font-medium tracking-wide text-[#E21B2D] bg-[#E21B2D]/8 px-2 py-0.5 rounded">
                适合路线：{combination.route}
              </span>
            </div>
            <p className="text-[#2B2B2B] text-sm leading-relaxed">{combination.advice}</p>
          </DetailCard>

          {/* 推荐优先方向 */}
          <DetailCard icon="03" title="推荐优先方向">
            <ul className="space-y-2">
              {primaryResult.recommendedDirections.map((dir, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#E21B2D] text-xs mt-0.5 font-mono">✓</span>
                  <span className="text-[#2B2B2B] text-sm">{dir}</span>
                </li>
              ))}
            </ul>
          </DetailCard>

          {/* 当前不建议优先做 */}
          <DetailCard icon="04" title="当前不建议优先做">
            <ul className="space-y-2">
              {primaryResult.notRecommended.map((dir, i) => (
                <li key={i} className="flex items-start gap-2">
                  <span className="text-[#9CA3AF] text-xs mt-0.5 font-mono">×</span>
                  <span className="text-[#6B7280] text-sm">{dir}</span>
                </li>
              ))}
            </ul>
          </DetailCard>

          {/* 推荐最小入口产品 */}
          <DetailCard icon="05" title="推荐最小入口产品" highlight>
            <div className="flex flex-wrap gap-2">
              {primaryResult.minimalProduct.map((item, i) => (
                <span
                  key={i}
                  className="text-sm px-3 py-1 rounded-lg border border-[#E21B2D]/30 text-[#E21B2D] bg-[#E21B2D]/5 font-medium"
                >
                  {item}
                </span>
              ))}
            </div>
          </DetailCard>

          {/* 定位句草稿 */}
          <DetailCard icon="06" title="定位句草稿">
            <div className="bg-[#F5F6F8] rounded-lg p-4 border border-[#E5E7EB]">
              <p className="text-[#111111] text-sm font-medium leading-relaxed">
                {primaryResult.positioningDraft}
              </p>
            </div>
            <p className="text-[#9CA3AF] text-xs mt-2">* 请根据你的实际情况填入具体内容</p>
          </DetailCard>

          {/* 48小时验证动作 */}
          <DetailCard icon="07" title="48小时验证动作" highlight>
            <div className="flex items-start gap-3">
              <span className="flex-shrink-0 w-5 h-5 rounded-full bg-[#E21B2D] text-white text-xs font-bold flex items-center justify-center mt-0.5">
                ▶
              </span>
              <p className="text-[#2B2B2B] text-sm leading-relaxed">{primaryResult.verification48h}</p>
            </div>
          </DetailCard>

          {/* 风险提醒 */}
          <DetailCard icon="08" title="当前风险提醒">
            <div className="flex items-start gap-3">
              <svg className="flex-shrink-0 mt-0.5" width="16" height="16" viewBox="0 0 16 16" fill="none">
                <path d="M8 2L14 13H2L8 2Z" stroke="#E21B2D" strokeWidth="1.5" strokeLinejoin="round" />
                <path d="M8 7V9" stroke="#E21B2D" strokeWidth="1.5" strokeLinecap="round" />
                <circle cx="8" cy="11" r="0.5" fill="#E21B2D" />
              </svg>
              <p className="text-[#2B2B2B] text-sm leading-relaxed">{primaryResult.riskWarning}</p>
            </div>
          </DetailCard>

          {/* 下一步建议 */}
          <DetailCard icon="09" title="下一步建议" highlight>
            <p className="text-[#2B2B2B] text-sm leading-relaxed">{primaryResult.nextStep}</p>
          </DetailCard>
        </div>

          {/* ── D. 方向卡分享区域 ── */}
        <div className="mb-6">
          <h2 className="text-[#111111] font-bold text-lg flex items-center gap-2 mb-4">
            <span className="w-1 h-5 bg-[#E21B2D] rounded-full" />
            我的方向卡
            <span className="text-[#9CA3AF] text-xs font-normal ml-1">（适合截图分享）</span>
          </h2>

          {/* 方向卡：白底浅灰科技风，适合截图 */}
          <div
            ref={directionCardRef}
            className="bg-white border border-[#E5E7EB] rounded-2xl overflow-hidden"
            id="direction-card"
            style={{ boxShadow: "0 2px 16px rgba(0,0,0,0.07)" }}
          >
            {/* 卡头：深色顶部 */}
            <div className="bg-[#111214] px-6 py-4 relative overflow-hidden">
              <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#E21B2D]" />
              <div className="absolute top-2 left-4 w-2.5 h-2.5 border-l-2 border-t-2 border-[#E21B2D] opacity-50" />
              <div className="absolute top-2 right-4 w-2.5 h-2.5 border-r-2 border-t-2 border-[#E21B2D] opacity-50" />
              <div className="flex items-center justify-between relative">
                <div>
                  <div className="text-[#E21B2D] text-[10px] font-medium tracking-widest uppercase flex items-center gap-1.5 mb-1">
                    <span className="w-1 h-1 rounded-full bg-[#E21B2D]" />
                    AI 一人公司启动身份卡
                  </div>
                  <div className="flex items-center gap-3">
                    <span className="text-white text-xl font-bold">{directionCard.primaryLabel}</span>
                    <span className="text-[#4B5563] text-sm">+</span>
                    <span className="text-[#9CA3AF] text-sm font-medium">{directionCard.secondaryLabel}</span>
                  </div>
                </div>
                <div className="text-right">
                  <div className="text-[#3F4146] text-[10px]">主身份得分</div>
                  <div className="text-[#E21B2D] text-lg font-mono font-bold">{ranked[0].percentage}%</div>
                </div>
              </div>
            </div>

            {/* 卡体：白底，六行内容 */}
            <div className="px-6 py-5 space-y-0 divide-y divide-[#F0F1F3]">
              <CardRowLight
                label="我的优先 AI 方向"
                value={directionCard.aiDirection}
                highlight
              />
              <CardRowLight
                label="副身份增强方式"
                value={directionCard.secondaryBoost}
              />
              <CardRowLight
                label="我的最小入口产品"
                value={directionCard.minimalProduct}
                highlight
              />
              <CardRowLight
                label="我的48小时验证动作"
                value={directionCard.verification}
              />
            </div>

            {/* 卡尾 */}
            <div className="px-6 py-3 bg-[#FAFAFA] border-t border-[#F0F1F3] flex items-center justify-between">
              <span className="text-[#9CA3AF] text-[10px]">AI 一人公司课程体系出品</span>
              <div className="flex gap-1">
                {ranked.slice(0, 3).map((r) => (
                  <span
                    key={r.identity.key}
                    className="text-[10px] px-1.5 py-0.5 rounded font-medium"
                    style={{
                      backgroundColor: r.identity.color + "18",
                      color: r.identity.color,
                    }}
                  >
                    {r.identity.label} {r.percentage}%
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>

      </div>
      </div>

      {/* 操作按钮（不导出进图片） */}
      <div className="max-w-4xl mx-auto px-4 pb-8 flex flex-col sm:flex-row gap-3">
        <button
          onClick={handleSaveReport}
          className="flex-1 flex items-center justify-center gap-2 bg-[#E21B2D] hover:bg-[#FF3347] text-white font-semibold py-3 rounded-xl text-sm transition-all duration-200 active:scale-95"
          style={{ boxShadow: "0 4px 16px rgba(226,27,45,0.3)" }}
        >
          <svg width="15" height="15" viewBox="0 0 15 15" fill="none">
            <path d="M7.5 1V10M7.5 10L4 6.5M7.5 10L11 6.5" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            <path d="M1 11V13C1 13.5523 1.44772 14 2 14H13C13.5523 14 14 13.5523 14 13V11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" />
          </svg>
          保存完整报告
        </button>
        <button
          onClick={() => router.push("/")}
          className="flex-1 flex items-center justify-center gap-2 bg-[#F5F6F8] border border-[#E5E7EB] text-[#6B7280] hover:text-[#111111] hover:border-[#111111] font-medium py-3 rounded-xl text-sm transition-all duration-200"
        >
          <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
            <path d="M11 7H3M3 7L7 3M3 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
          重新测评
        </button>
      </div>
    </div>
  );
}

/** 详细建议卡片组件 */
function DetailCard({
  icon,
  title,
  highlight,
  children,
}: {
  icon: string;
  title: string;
  highlight?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={`bg-white rounded-xl p-5 border transition-all ${
        highlight
          ? "border-[#E21B2D]/30"
          : "border-[#E5E7EB]"
      }`}
      style={{
        boxShadow: highlight
          ? "0 1px 3px rgba(0,0,0,0.06), 0 0 0 1px rgba(226,27,45,0.08)"
          : "0 1px 3px rgba(0,0,0,0.06)",
      }}
    >
      <div className="flex items-center gap-2 mb-3">
        <span className="text-[#E21B2D] text-xs font-mono font-bold">{icon}</span>
        <h3 className="text-[#111111] font-semibold text-sm">{title}</h3>
      </div>
      {children}
    </div>
  );
}

/** 旧版深色方向卡行（已不用，保留以防引用） */
function CardRow({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-start gap-1 sm:gap-3">
      <span className="text-[#6B7280] text-xs w-32 flex-shrink-0 pt-0.5">{label}</span>
      <span className={`text-sm font-medium ${highlight ? "text-[#E21B2D]" : "text-white"}`}>
        {value}
      </span>
    </div>
  );
}

/** 浅色方向卡行组件（白底科技风） */
function CardRowLight({
  label,
  value,
  highlight,
}: {
  label: string;
  value: string;
  highlight?: boolean;
}) {
  return (
    <div className="flex flex-col sm:flex-row sm:items-baseline gap-1 sm:gap-4 py-3">
      <span className="text-[#9CA3AF] text-[11px] font-medium tracking-wide w-36 flex-shrink-0">
        {label}
      </span>
      <span className={`text-sm leading-relaxed font-medium ${highlight ? "text-[#E21B2D]" : "text-[#111111]"}`}>
        {value}
      </span>
    </div>
  );
}

/**
 * 结果页（包裹 Suspense 用于 useSearchParams）
 */
export default function ResultPage() {
  return (
    <Suspense
      fallback={
        <div className="min-h-screen bg-[#F5F6F8] flex items-center justify-center">
          <div className="text-center">
            <div className="w-8 h-8 border-2 border-[#E21B2D] border-t-transparent rounded-full animate-spin mx-auto mb-3" />
            <p className="text-[#6B7280] text-sm">正在计算结果...</p>
          </div>
        </div>
      }
    >
      <ResultContent />
    </Suspense>
  );
}
