"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { QUESTIONS } from "@/lib/quiz-data";
import type { Answers } from "@/lib/quiz-data";

/**
 * 答题页
 * 单题聚焦模式，1-5分横向打分，支持上一题/下一题
 */
export default function QuizPage() {
  const router = useRouter();

  // 当前题目索引（0-based）
  const [currentIndex, setCurrentIndex] = useState(0);
  // 所有题目的答案
  const [answers, setAnswers] = useState<Answers>({});

  const currentQuestion = QUESTIONS[currentIndex];
  const totalQuestions = QUESTIONS.length;
  const progress = ((currentIndex + 1) / totalQuestions) * 100;
  const currentAnswer = answers[currentQuestion.id];
  const isAnswered = currentAnswer !== undefined;
  const isLastQuestion = currentIndex === totalQuestions - 1;

  // 选择分数
  function handleSelect(score: number) {
    setAnswers((prev) => ({ ...prev, [currentQuestion.id]: score }));
  }

  // 下一题
  function handleNext() {
    if (!isAnswered) return;
    if (isLastQuestion) {
      // 跳转到结果页，将答案序列化到 URL query
      const params = new URLSearchParams();
      Object.entries(answers).forEach(([id, score]) => {
        params.set(`q${id}`, String(score));
      });
      router.push(`/result?${params.toString()}`);
    } else {
      setCurrentIndex((i) => i + 1);
    }
  }

  // 上一题
  function handlePrev() {
    if (currentIndex > 0) {
      setCurrentIndex((i) => i - 1);
    }
  }

  return (
    <div className="min-h-screen bg-[#F5F6F8] flex flex-col">
      {/* 顶部 Header */}
      <header className="bg-[#111214] relative">
        <div className="absolute top-0 left-0 right-0 h-[2px] bg-[#E21B2D]" />
        <div className="max-w-2xl mx-auto px-4 py-4 flex items-center justify-between">
          <button
            onClick={() => router.push("/")}
            className="text-[#6B7280] hover:text-white text-sm flex items-center gap-1.5 transition-colors"
          >
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M11 7H3M3 7L7 3M3 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
            返回
          </button>
          <span className="text-white font-medium text-sm">AI一人公司启动身份测评</span>
          <div className="text-[#E21B2D] text-sm font-mono">
            {currentIndex + 1}/{totalQuestions}
          </div>
        </div>

        {/* 进度条 */}
        <div className="w-full h-[3px] bg-[#1F2125]">
          <div
            className="h-full bg-[#E21B2D] transition-all duration-500 ease-out"
            style={{ width: `${progress}%` }}
          />
        </div>
      </header>

      {/* 答题主区域 */}
      <main className="flex-1 flex flex-col items-center justify-center px-4 py-6">
        <div className="w-full max-w-[680px]">
          {/* 题号提示 */}
          <div className="flex items-center gap-2 mb-5">
            <span className="text-[#E21B2D] text-xs font-mono font-medium">
              第 {currentIndex + 1} / {totalQuestions} 题
            </span>
            <div className="flex-1 h-px bg-[#E5E7EB]" />
            {/* 已答题目的进度点 */}
            <div className="flex gap-1">
              {QUESTIONS.map((q, idx) => (
                <div
                  key={q.id}
                  className={`w-1.5 h-1.5 rounded-full transition-colors ${
                    idx === currentIndex
                      ? "bg-[#E21B2D]"
                      : answers[q.id] !== undefined
                      ? "bg-[#E21B2D]/40"
                      : "bg-[#E5E7EB]"
                  }`}
                />
              ))}
            </div>
          </div>

          {/* 题目卡片：左对齐，红色左竖线，科技感标签 */}
          <div
            className="bg-white border border-[#E5E7EB] rounded-2xl mb-5 overflow-hidden"
            style={{ boxShadow: "0 2px 12px rgba(0,0,0,0.06)" }}
          >
            {/* 卡片顶部标签栏 */}
            <div className="flex items-center gap-2 px-5 py-2.5 border-b border-[#F0F1F3] bg-[#FAFAFA]">
              <span className="w-1.5 h-1.5 rounded-full bg-[#E21B2D]" />
              <span className="text-[#9CA3AF] text-[11px] font-medium tracking-widest uppercase">
                当前题目
              </span>
              <span className="ml-auto text-[#D1D5DB] text-[11px] font-mono">
                {String(currentIndex + 1).padStart(2, "0")} / {totalQuestions}
              </span>
            </div>

            {/* 题目内容：左侧红色竖线 + 左对齐文字 */}
            <div className="flex gap-0 p-5 sm:p-7">
              <div className="w-[3px] rounded-full bg-[#E21B2D] flex-shrink-0 mr-5" />
              <p
                className="text-[#111111] font-medium leading-[1.55] text-left"
                style={{ fontSize: "clamp(20px, 3.5vw, 26px)" }}
              >
                {currentQuestion.text}
              </p>
            </div>
          </div>

          {/* 打分区域：上移，和题目卡片距离紧凑 */}
          <div className="mb-6">
            {/* 分数按钮 */}
            <div className="flex items-center justify-center gap-2 sm:gap-3 mb-3">
              {[1, 2, 3, 4, 5].map((score) => {
                const isSelected = currentAnswer === score;
                return (
                  <button
                    key={score}
                    onClick={() => handleSelect(score)}
                    className={`
                      w-12 h-12 sm:w-14 sm:h-14 rounded-xl font-bold text-lg sm:text-xl
                      border-2 transition-all duration-150 active:scale-95
                      ${
                        isSelected
                          ? "bg-[#E21B2D] border-[#E21B2D] text-white shadow-lg"
                          : "bg-white border-[#E5E7EB] text-[#6B7280] hover:border-[#E21B2D]/60 hover:text-[#E21B2D]"
                      }
                    `}
                    style={
                      isSelected
                        ? { boxShadow: "0 4px 16px rgba(226,27,45,0.35)" }
                        : {}
                    }
                  >
                    {score}
                  </button>
                );
              })}
            </div>

            {/* 两端标签 */}
            <div className="flex justify-between px-1">
              <span className="text-[#9CA3AF] text-xs">不太像我</span>
              <span className="text-[#9CA3AF] text-xs">很像我</span>
            </div>
          </div>

          {/* 导航按钮 */}
          <div className="flex items-center gap-3">
            {/* 上一题按钮 */}
            <button
              onClick={handlePrev}
              disabled={currentIndex === 0}
              className={`
                flex items-center gap-1.5 px-5 py-3 rounded-xl border text-sm font-medium transition-all
                ${
                  currentIndex === 0
                    ? "border-[#E5E7EB] text-[#D1D5DB] cursor-not-allowed"
                    : "border-[#E5E7EB] text-[#6B7280] hover:border-[#2B2B2B] hover:text-[#2B2B2B]"
                }
              `}
            >
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M9 2L5 7L9 12" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
              上一题
            </button>

            {/* 下一题 / 查看结果按钮 */}
            <button
              onClick={handleNext}
              disabled={!isAnswered}
              className={`
                flex-1 flex items-center justify-center gap-2 py-3 rounded-xl font-semibold text-sm transition-all duration-200
                ${
                  isAnswered
                    ? "bg-[#E21B2D] hover:bg-[#FF3347] text-white active:scale-95"
                    : "bg-[#E5E7EB] text-[#9CA3AF] cursor-not-allowed"
                }
              `}
              style={isAnswered ? { boxShadow: "0 4px 16px rgba(226,27,45,0.3)" } : {}}
            >
              {isLastQuestion ? "查看我的结果" : "下一题"}
              <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
                <path d="M3 7H11M11 7L7 3M11 7L7 11" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
              </svg>
            </button>
          </div>

          {/* 未答题提示 */}
          {!isAnswered && (
            <p className="text-center text-[#9CA3AF] text-xs mt-3">
              请先选择一个分数，再进入下一题
            </p>
          )}
        </div>
      </main>
    </div>
  );
}
