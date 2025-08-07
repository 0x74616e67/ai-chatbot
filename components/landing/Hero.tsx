import Image from 'next/image';
import Link from 'next/link';

export function Hero() {
  return (
    <section className="min-h-screen flex items-center justify-center bg-gradient-to-b from-blue-900 to-blue-700 text-white px-4 lg:px-8 py-16">
      <div className="container mx-auto flex flex-col lg:flex-row items-center gap-12">
        {/* Text Content */}
        <div className="flex-1 text-center lg:text-left" data-aos="fade-right">
          <h1 className="text-4xl md:text-6xl font-bold mb-4">
            Crypto Insights
          </h1>
          <p className="text-lg md:text-2xl mb-6">由AI驱动的加密资产洞察平台</p>
          <p className="max-w-xl mb-8 mx-auto lg:mx-0">
            智能整理、总结与分析加密资产数据，让新手用户轻松上手，快速掌握市场脉动。
          </p>
          <Link
            href="/insights"
            className="inline-block px-6 py-3 bg-orange-500 rounded-lg hover:bg-orange-600 transition"
            data-aos="zoom-in"
            data-aos-delay="200"
          >
            立即体验AI报告
          </Link>
        </div>

        {/* Demo Content */}
        <div
          className="flex-1 w-full lg:w-auto"
          data-aos="fade-left"
          data-aos-delay="100"
        >
          <div className="bg-gray-800/50 p-4 rounded-lg shadow-2xl">
            <Image
              src="/images/demo-thumbnail.png"
              alt="Crypto Insights Demo"
              width={1024}
              height={576}
              className="rounded-lg shadow-xl"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
