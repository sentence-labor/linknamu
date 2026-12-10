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
      className="flex w-full items-center justify-center rounded-2xl border border-zinc-200 bg-white px-5 py-4 text-center text-base font-medium shadow-sm transition hover:-translate-y-0.5 hover:shadow-md focus:outline-none focus-visible:ring-2 focus-visible:ring-zinc-900 dark:border-zinc-800 dark:bg-zinc-900 dark:focus-visible:ring-zinc-100"
    >
      {link.title}
    </a>
  );
}
