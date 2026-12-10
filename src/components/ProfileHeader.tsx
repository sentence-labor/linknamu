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
          className="h-36 w-36 rounded-full object-cover ring-4 ring-white shadow-md dark:ring-zinc-800"
        />
      ) : (
        <div
          aria-hidden="true"
          className="flex h-36 w-36 items-center justify-center rounded-full bg-zinc-300 text-5xl font-semibold text-zinc-600 ring-4 ring-white shadow-md dark:bg-zinc-700 dark:text-zinc-200 dark:ring-zinc-800"
        >
          {name.charAt(0)}
        </div>
      )}

      <h1 className="mt-4 text-xl font-bold">{name}</h1>
      <p className="mt-1 text-sm text-zinc-600 dark:text-zinc-400">{bio}</p>
    </header>
  );
}
