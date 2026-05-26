"use client";

import { useRouter } from "next/navigation";

/**
 * 首页 / 测评介绍页
 * 不提前展示五种身份，聚焦"你将获得什么"来激发测评动机
 */
export default function HomePage() {
  const router = useRouter();

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex flex-col">
      {/* 顶部深色 Header */}
      <header className="bg-[#111214] relative overflow-hidden">
        {/* 红色顶部线 */}
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#E21B2D]" />
        {/* HUD 边角装饰 */}
        <div className="absolute top-3 left-4 w-3 h-3 border-l-2 border-t-2 border-[#E21B2D] opacity-60" />
        <div className="absolute top-3 right-4 w-3 h-3 border-r-2 border-t-2 border-[#E21B2D] opacity-60" />

        <div className="max-w-2xl mx-auto px-4 py-10 sm:py-14 text-center">
          {/* 标签 */}
          <div className="inline-flex items-center gap-2 mb-5 px-3 py-1 border border-[#E21B2D]/40 rounded-sm">
            <span className="w-1.5 h-1.5 rounded-full bg-[#E21B2D] animate-pulse" />
            <span className="text-[#E21B2D] text-xs font-medium tracking-widest uppercase">
              AI 一人公司系列工具
            </span>
          </div>

          {/* 主标题 */}
          <h1 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white leading-tight tracking-tight mb-4">
            AI 一人公司
            <br />
            <span className="text-[#E21B2D]">启动身份测评</span>
          </h1>

          {/* 副标题 */}
          <p className="text-[#9CA3AF] text-sm sm:text-base mb-4">
            3 分钟测出你更适合从哪一种身份启动你的 AI 一人公司
          </p>

          {/* 简介 */}
          <p className="text-[#6B7280] text-sm leading-relaxed max-w-sm mx-auto">
            AI 机会很多，但不是每个机会都适合你。
            先搞清楚自己的启动身份，再选方向，胜率更高。
          </p>
        </div>
      </header>

      {/* 主内容区 */}
      <main className="flex-1 max-w-2xl mx-auto w-full px-4 py-8 sm:py-10">

        {/* 你将获得什么 */}
        <div className="mb-8">
          <h2 className="text-[#6B7280] text-xs font-medium tracking-widest uppercase mb-5 flex items-center gap-2">
            <span className="flex-1 h-px bg-[#E5E7EB]" />
            测完你将得到
            <span className="flex-1 h-px bg-[#E5E7EB]" />
          </h2>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
            {/* 卡片 1 */}
            <div
              className="bg-white border border-[#E5E7EB] rounded-xl p-5"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="w-7 h-7 rounded-lg bg-[#E21B2D]/10 flex items-center justify-center mb-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <circle cx="7" cy="7" r="5" stroke="#E21B2D" strokeWidth="1.4" />
                  <path d="M7 4V7L9 9" stroke="#E21B2D" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[#111111] font-semibold text-sm mb-1.5">主启动身份</h3>
              <p className="text-[#6B7280] text-xs leading-relaxed">
                判断你更适合从哪种方式进入 AI 一人公司，找到最顺手的起点
              </p>
            </div>

            {/* 卡片 2 */}
            <div
              className="bg-white border border-[#E5E7EB] rounded-xl p-5"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="w-7 h-7 rounded-lg bg-[#E21B2D]/10 flex items-center justify-center mb-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <path d="M2 10L5 7L7 9L10 5L12 7" stroke="#E21B2D" strokeWidth="1.4" strokeLinecap="round" strokeLinejoin="round" />
                </svg>
              </div>
              <h3 className="text-[#111111] font-semibold text-sm mb-1.5">优先 AI 方向</h3>
              <p className="text-[#6B7280] text-xs leading-relaxed">
                推荐你更适合先尝试的 AI 变现方向，避免追错风口浪费时间
              </p>
            </div>

            {/* 卡片 3 */}
            <div
              className="bg-white border border-[#E5E7EB] rounded-xl p-5"
              style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
            >
              <div className="w-7 h-7 rounded-lg bg-[#E21B2D]/10 flex items-center justify-center mb-3">
                <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                  <rect x="2" y="3" width="10" height="8" rx="1.2" stroke="#E21B2D" strokeWidth="1.4" />
                  <path d="M5 6H9M5 8.5H7.5" stroke="#E21B2D" strokeWidth="1.4" strokeLinecap="round" />
                </svg>
              </div>
              <h3 className="text-[#111111] font-semibold text-sm mb-1.5">最小入口产品</h3>
              <p className="text-[#6B7280] text-xs leading-relaxed">
                给你一个可以在 48 小时内验证的小产品建议，快速迈出第一步
              </p>
            </div>
          </div>
        </div>

        {/* 测评说明 */}
        <div
          className="bg-white border border-[#E5E7EB] rounded-xl p-5 mb-8"
          style={{ boxShadow: "0 1px 3px rgba(0,0,0,0.06)" }}
        >
          <div className="flex items-start gap-3">
            <div className="mt-0.5 w-5 h-5 rounded-full bg-[#E21B2D]/10 flex items-center justify-center flex-shrink-0">
              <span className="text-[#E21B2D] text-xs font-bold">i</span>
            </div>
            <div>
              <h3 className="text-[#111111] font-medium text-sm mb-1">测评说明</h3>
              <ul className="text-[#6B7280] text-xs space-y-1">
                <li>· 共 20 道题，每题 1-5 分，约 3 分钟完成</li>
                <li>· 凭第一直觉作答，不要过度思考</li>
                <li>· 结果仅供参考，帮助你找到优先启动方向</li>
                <li>· 所有数据在本地计算，不收集任何个人信息</li>
              </ul>
            </div>
          </div>
        </div>

        {/* 开始测评按钮 */}
        <div className="text-center">
          <button
            onClick={() => router.push("/quiz")}
            className="inline-flex items-center gap-3 bg-[#E21B2D] hover:bg-[#FF3347] text-white font-semibold px-10 py-4 rounded-xl text-base transition-all duration-200 hover:shadow-lg active:scale-95"
            style={{ boxShadow: "0 4px 20px rgba(226,27,45,0.3)" }}
          >
            开始测评
            <svg width="16" height="16" viewBox="0 0 16 16" fill="none">
              <path d="M3 8H13M13 8L9 4M13 8L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          </button>
          <p className="text-[#9CA3AF] text-xs mt-3">约 3 分钟 · 20 道题 · 即时出结果</p>
        </div>
      </main>

      {/* 底部 */}
      <footer className="border-t border-[#E5E7EB] py-4 text-center">
        <p className="text-[#9CA3AF] text-xs">AI 一人公司课程体系出品</p>
      </footer>
    </div>
  );
}
