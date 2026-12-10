"use client";

import { useEffect, useState } from "react";

export default function ThemeToggle() {
  const [isDark, setIsDark] = useState(false);
  const [mounted, setMounted] = useState(false);

  // 마운트 후 실제 DOM 상태(init 스크립트가 적용한 값)와 동기화
  useEffect(() => {
    setIsDark(document.documentElement.classList.contains("dark"));
    setMounted(true);
  }, []);

  const toggle = () => {
    const next = !isDark;
    setIsDark(next);
    document.documentElement.classList.toggle("dark", next);
    try {
      localStorage.setItem("theme", next ? "dark" : "light");
    } catch {
      // 저장소 접근이 막혀 있어도 화면 전환은 동작하도록 무시
    }
  };

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label={isDark ? "라이트 모드로 전환" : "다크 모드로 전환"}
      className="flex h-10 w-10 items-center justify-center rounded-full border border-white/70 bg-white/50 text-lg shadow-sm backdrop-blur-md transition hover:bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10 dark:focus-visible:ring-orange-300"
    >
      {/* 마운트 전에는 아이콘을 비워 서버/클라이언트 불일치를 피함 */}
      <span aria-hidden="true">{mounted ? (isDark ? "☀️" : "🌙") : ""}</span>
    </button>
  );
}
