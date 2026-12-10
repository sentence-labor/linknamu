type ProfileHeaderProps = {
  name: string;
  bio: string;
  avatarUrl?: string;
};

export default function ProfileHeader({ name, bio, avatarUrl }: ProfileHeaderProps) {
  return (
    <header className="flex flex-col items-center text-center">
      {avatarUrl ? (
        // 외부 이미지 도메인 설정을 피하려고 일반 img 사용
        // eslint-disable-next-line @next/next/no-img-element
        <img
          src={avatarUrl}
          alt={`${name} 프로필 사진`}
          className="h-36 w-36 rounded-full object-cover ring-4 ring-white/80 shadow-[0_18px_40px_-12px_rgba(154,80,32,0.45),inset_0_-6px_12px_rgba(0,0,0,0.08)] dark:ring-white/10"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-36 w-36 items-center justify-center rounded-full bg-gradient-to-br from-orange-300 to-orange-500 text-5xl font-semibold text-white ring-4 ring-white/80 shadow-[0_18px_40px_-12px_rgba(154,80,32,0.45),inset_0_-6px_12px_rgba(0,0,0,0.08)] dark:ring-white/10"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-6 text-2xl font-bold tracking-tight">{name}</h1>
      <p className="mt-2 text-sm text-stone-600 dark:text-stone-400">{bio}</p>
    </header>
  );
}
