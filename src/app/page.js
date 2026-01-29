"use client";

import Link from "next/link";

export default function Home() {
  return (
    <main className="min-h-screen flex items-center justify-center bg-gradient-to-br from-blue-500 to-indigo-600">
      <div className="bg-white p-8 rounded-2xl shadow-xl text-center max-w-sm w-full">
        <h1 className="text-3xl font-bold text-gray-800 mb-3">
          Welcome 👋
        </h1>

        <p className="text-gray-600 mb-6">
          Start chatting with our AI assistant
        </p>

        <Link
          href="/chatapp"
          className="inline-block bg-indigo-600 text-white px-6 py-3 rounded-xl font-medium hover:bg-indigo-700 transition"
        >
          Go to Chat 💬
        </Link>
      </div>
    </main>
  );
}
