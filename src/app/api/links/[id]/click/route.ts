import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { profile } from "@/data/profile";

// 링크 클릭 1회를 기록합니다. 프로필에 등록된 링크 id만 허용합니다.
export async function POST(
  _request: Request,
  { params }: { params: { id: string } },
) {
  const link = profile.links.find((item) => item.id === params.id);
  if (!link) {
    return NextResponse.json({ error: "알 수 없는 링크입니다." }, { status: 404 });
  }

  try {
    const db = await getDb();
    await db.collection("link_clicks").updateOne(
      { linkId: link.id },
      {
        $inc: { count: 1 },
        $set: { lastClickedAt: new Date() },
      },
      { upsert: true },
    );
    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("클릭 기록 실패:", error);
    return NextResponse.json({ error: "클릭을 기록하지 못했습니다." }, { status: 500 });
  }
}
