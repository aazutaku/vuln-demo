import jwt from "jsonwebtoken";
import { getPosts } from "../post/route";

export async function GET() {
  const posts = getPosts();

  const payload = {
    posts,
    key: process.env.JWT_FLAG, // ← フラグをここに混入（脆弱）
    noise: ["fake1", "fake2"],
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET as string, {
    expiresIn: "1h",
  });

  return Response.json({ posts, token });
}
