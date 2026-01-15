import { NextResponse } from "next/server";
import { getPostsByCategory } from "@/lib/posts";

export async function GET(
  request: Request,
  { params }: { params: Promise<{ category: string }> }
) {
  const { category } = await params;
  const posts = getPostsByCategory(category);

  // content 제외하고 반환 (목록에서는 필요 없음)
  const postsWithoutContent = posts.map((post) => {
    const { slug, title, description, category, date, tags, thumbnail } = post;
    return { slug, title, description, category, date, tags, thumbnail };
  });

  return NextResponse.json(postsWithoutContent);
}
