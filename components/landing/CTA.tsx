import Link from 'next/link';

export function CTA() {
  return (
    <section className="py-16 bg-gradient-to-r from-blue-800 to-blue-600 text-white px-4">
      <div className="max-w-4xl mx-auto text-center" data-aos="fade-up">
        <h2 className="text-3xl font-semibold mb-4">准备开启加密洞察之旅？</h2>
        <p className="mb-10">
          使用 Crypto Insights，AI 助力新手轻松掌握市场脉动，快来体验！
        </p>
        <Link
          href="/chat"
          className="px-8 py-4 bg-orange-500 rounded-lg hover:bg-orange-600 transition"
        >
          立即开始
        </Link>
      </div>
    </section>
  );
}
