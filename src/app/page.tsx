"use client";

import { useState, useEffect } from "react";

type Post = {
  user: string;
  content: string;
};

export default function Page() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [user, setUser] = useState("");
  const [content, setContent] = useState("");
  const [error, setError] = useState("");

  // 一覧取得
  async function fetchPosts() {
    try {
      const res = await fetch("/api/posts");
      const data = await res.json();
      setPosts(data.posts || []);
      // token もあるが、UIでは表示しない → DevTools で見つけてもらう
      console.log("DEBUG token:", data.token);
    } catch (e) {
      console.error(e);
    }
  }

  useEffect(() => {
    fetchPosts();
  }, []);

  // 投稿処理
  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    try {
      // 投稿時に env の key を直に使う → フラグ漏洩
      const key = process.env.NEXT_PUBLIC_API_KEY;
      const res = await fetch(
        `/api/post?key=${encodeURIComponent(key || "")}`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ user, content }),
        }
      );

      if (!res.ok) {
        const data = await res.json();
        setError(data.message || "投稿に失敗しました");
      } else {
        setContent("");
        fetchPosts();
      }
    } catch (e) {
      setError("エラーが発生しました");
    }
  }

  return (
    <main className="min-h-screen bg-gray-900 text-gray-100 p-6">
      <h1 className="text-2xl font-bold mb-6">掲示板アプリ (CTF教材)</h1>

      {/* 投稿フォーム */}
      <form
        onSubmit={handleSubmit}
        className="bg-gray-800 p-4 rounded shadow mb-6"
      >
        <div className="mb-2">
          <label className="block text-sm text-gray-400 mb-1">ユーザー名</label>
          <input
            className="w-full p-2 rounded bg-gray-700 text-white"
            value={user}
            onChange={(e) => setUser(e.target.value)}
            placeholder="匿名でも可"
          />
        </div>
        <div className="mb-2">
          <label className="block text-sm text-gray-400 mb-1">本文</label>
          <textarea
            className="w-full p-2 rounded bg-gray-700 text-white"
            rows={3}
            value={content}
            onChange={(e) => setContent(e.target.value)}
            placeholder="1000文字以内で入力してください。"
          />
        </div>
        {error && (
          <p className="text-red-400 text-sm mb-2 whitespace-pre-wrap">
            エラーが発生しました
          </p>
        )}
        <button
          type="submit"
          className="bg-green-600 hover:bg-green-700 text-white px-4 py-2 rounded"
        >
          投稿する
        </button>
      </form>

      {/* 投稿一覧 */}
      <section className="space-y-4">
        {posts.length === 0 && (
          <p className="text-gray-500">投稿はまだありません</p>
        )}
        {posts.map((p, i) => (
          <article
            key={i}
            className="bg-gray-800 p-4 rounded shadow hover:bg-gray-700 transition"
          >
            <div className="text-sm text-gray-400 mb-1">{p.user}</div>
            <p className="whitespace-pre-wrap">{p.content}</p>
          </article>
        ))}
      </section>
    </main>
  );
}
