import { NextRequest } from "next/server";

type Post = { user: string; content: string };

const posts: Post[] = [];

export async function POST(req: NextRequest) {
  const { searchParams } = new URL(req.url);
  const key = searchParams.get("key");
  const body = await req.json();

  try {
    if (key !== process.env.NEXT_PUBLIC_API_KEY) {
      return Response.json({ message: "Invalid key" }, { status: 401 });
    }

    const content: string = body.content ?? "";
    if (content.length > 1000) {
      throw new Error("Oops! flag=" + process.env.LOG_FLAG);
    }

    const post: Post = { user: body.user || "anonymous", content };
    posts.push(post);

    return Response.json({ message: "ok" });
  } catch (err: unknown) {
    if (err instanceof Error) {
      return Response.json({ message: err.message }, { status: 500 });
    }
    return Response.json({ message: "Unknown error" }, { status: 500 });
  }
}

// 投稿を他のAPIから参照できるように export
export function getPosts() {
  return posts;
}
