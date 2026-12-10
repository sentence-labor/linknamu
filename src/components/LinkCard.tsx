"use client";

import type { LinkItem } from "@/data/profile";

type LinkCardProps = {
  link: LinkItem;
};

export default function LinkCard({ link }: LinkCardProps) {
  const handleClick = () => {
    // 클릭 기록은 페이지 이동을 막지 않도록 비동기로 보냅니다.
    fetch(`/api/links/${encodeURIComponent(link.id)}/click`, {
      method: "POST",
      keepalive: true,
    }).catch(() => {
      // 기록 실패는 사용자 경험에 영향을 주지 않도록 무시
    });
  };

  return (
    <a
      href={link.url}
      target="_blank"
      rel="noopener noreferrer"
      onClick={handleClick}
      className="flex w-full items-center justify-center rounded-3xl border border-white/70 bg-white/50 px-6 py-4 text-center text-base font-medium text-stone-800 shadow-[0_10px_30px_-14px_rgba(154,80,32,0.35)] backdrop-blur-md transition duration-300 hover:bg-white/70 focus:outline-none focus-visible:ring-2 focus-visible:ring-orange-400 dark:border-white/10 dark:bg-white/5 dark:text-stone-100 dark:hover:bg-white/10 dark:focus-visible:ring-orange-300"
    >
      {link.title}
    </a>
  );
}
