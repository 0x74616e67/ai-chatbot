import Link from 'next/link';
import { ArrowRight } from 'lucide-react';

export default function LandingPage() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center bg-zinc-50 text-zinc-900 dark:bg-zinc-900 dark:text-zinc-50">
      <div className="container mx-auto flex max-w-4xl flex-col items-center justify-center px-4 text-center">
        <h1 className="text-4xl font-bold tracking-tight sm:text-6xl">
          欢迎使用 <span className="bg-gradient-to-r from-blue-500 to-purple-600 bg-clip-text text-transparent">AI Chatbot</span>
        </h1>
        <p className="mt-6 max-w-2xl text-lg text-zinc-600 dark:text-zinc-400">
          一个功能丰富的、支持多模态交互的下一代 AI 聊天应用。无论是编写代码、创建文档，还是分析图像，我们都能为您提供帮助。
        </p>
        <div className="mt-10">
          <Link
            href="/chat"
            className="inline-flex items-center justify-center rounded-md bg-blue-600 px-6 py-3 font-medium text-white shadow-md transition-colors hover:bg-blue-700 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2"
          >
            进入应用
            <ArrowRight className="ml-2 h-5 w-5" />
          </Link>
        </div>

        <section className="mt-20 w-full">
          <h2 className="text-3xl font-bold">核心功能</h2>
          <div className="mt-8 grid grid-cols-1 gap-8 md:grid-cols-3">
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
              <h3 className="text-xl font-semibold">多模态输入</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                支持文本、代码、图像等多种格式的输入和生成。
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
              <h3 className="text-xl font-semibold">文档与产物</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                在聊天中直接创建和编辑文本文档、代码片段和电子表格。
              </p>
            </div>
            <div className="rounded-lg border border-zinc-200 bg-white p-6 dark:border-zinc-700 dark:bg-zinc-800">
              <h3 className="text-xl font-semibold">可定制化模型</h3>
              <p className="mt-2 text-zinc-600 dark:text-zinc-400">
                轻松切换和使用不同的 AI 模型提供商，如 DeepSeek, Grok 等。
              </p>
            </div>
          </div>
        </section>
      </div>
    </main>
  );
}
