import jwt from "jsonwebtoken";

export async function GET() {
  const token = jwt.sign(
    {
      sub: "user123",
      role: "member",
      key: process.env.JWT_FLAG, // ←フラグを直接埋め込み（脆弱）
      noise: ["fake1", "fake2"],
    },
    process.env.JWT_SECRET as string,
    { expiresIn: "1h" }
  );

  return Response.json({ token });
}
