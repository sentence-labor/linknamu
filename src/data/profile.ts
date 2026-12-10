export type LinkItem = {
  id: string;
  title: string;
  url: string;
};

export type Profile = {
  name: string;
  bio: string;
  /** 프로필 사진 URL. 없으면 이름 첫 글자를 보여준다. */
  avatarUrl?: string;
  links: LinkItem[];
};

// TODO: 실제 내용으로 채우기 전까지 사용하는 더미 데이터입니다.
export const profile: Profile = {
  name: "이우창",
  bio: "문장노동 하던 사람",
  avatarUrl: "/profile.jpg",
  links: [
    { id: "github", title: "🐙 깃허브", url: "https://github.com/sentence-labor" },
    { id: "blog", title: "✍️ 블로그", url: "https://blog.naver.com/notunez" },
    { id: "email", title: "📧 이메일", url: "mailto:notunez@naver.com" },
  ],
};
