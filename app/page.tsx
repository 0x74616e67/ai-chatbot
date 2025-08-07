import { ArrowRight, BarChart, BotMessageSquare, Newspaper, Users } from 'lucide-react';
import Link from 'next/link';

export default function LandingPage() {
  return (
    <div className="flex flex-col min-h-screen bg-gray-900 text-white">
      <main className="flex-grow">
        {/* Hero Section */}
        <section className="text-center py-20 md:py-32 bg-gradient-to-b from-blue-950 to-gray-900">
          <div className="container mx-auto px-4">
            <h1 className="text-4xl md:text-6xl font-bold tracking-tight mb-4">
              Crypto Insights
            </h1>
            <p className="text-lg md:text-xl text-blue-200 mb-8 max-w-3xl mx-auto">
              一站式全方位加密资产洞察平台。整合技术指标、社交情绪、政策动态和项目资讯，助你快速理解市场趋势。
            </p>
            <Link href="/chat">
              <button className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-full transition duration-300 ease-in-out transform hover:scale-105 flex items-center justify-center mx-auto">
                立即体验洞察
                <ArrowRight className="ml-2 h-5 w-5" />
              </button>
            </Link>
          </div>
        </section>

        {/* Features Section */}
        <section id="features" className="py-16 md:py-24 bg-gray-900">
          <div className="container mx-auto px-4">
            <div className="text-center mb-12">
              <h2 className="text-3xl md:text-4xl font-bold">核心功能亮点</h2>
              <p className="text-blue-300 mt-2">深入分析，轻松决策</p>
            </div>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
              <FeatureCard
                icon={<BarChart className="h-8 w-8 text-blue-400" />}
                title="技术指标分析"
                description="提供实时价格图表及指标，如均线、RSI、MACD等，帮助用户捕捉市场波动。"
              />
              <FeatureCard
                icon={<Users className="h-8 w-8 text-blue-400" />}
                title="用户情绪分析"
                description="结合社区讨论和社交媒体数据，实时分析市场情绪走向，了解大众对代币的态度。"
              />
              <FeatureCard
                icon={<Newspaper className="h-8 w-8 text-blue-400" />}
                title="政策与新闻解读"
                description="自动抓取全球政策新闻和行业动态，简明呈现对市场可能产生的影响。"
              />
              <FeatureCard
                icon={<BotMessageSquare className="h-8 w-8 text-blue-400" />}
                title="智能分析报告"
                description="结合数据生成简洁的文字报告，自动总结关键发现，快速梳理市场信号。"
              />
            </div>
          </div>
        </section>

        {/* Showcase Section */}
        <section className="py-16 md:py-24 bg-blue-950/50">
            <div className="container mx-auto px-4 text-center">
                <h2 className="text-3xl md:text-4xl font-bold mb-4">直观的分析示例</h2>
                <p className="text-blue-200 mb-8 max-w-2xl mx-auto">
                    输入任何代币，即刻获得深入的分析报告和数据可视化。
                </p>
                <div className="bg-gray-800 p-4 rounded-lg shadow-2xl max-w-4xl mx-auto">
                   <img
                        src="/chat/opengraph-image.png"
                        alt="Crypto Insights 分析报告示例"
                        className="rounded-md w-full"
                    />
                </div>
            </div>
        </section>
      </main>

      {/* Footer */}
      <footer className="bg-gray-900 py-6">
        <div className="container mx-auto px-4 text-center text-gray-500">
          <p>&copy; {new Date().getFullYear()} Crypto Insights. All rights reserved.</p>
        </div>
      </footer>
    </div>
  );
}

function FeatureCard({ icon, title, description }: { icon: React.ReactNode; title: string; description: string }) {
  return (
    <div className="bg-gray-800/50 p-6 rounded-lg text-center transform transition duration-500 hover:scale-105 hover:bg-gray-800">
      <div className="flex justify-center mb-4">{icon}</div>
      <h3 className="text-xl font-bold mb-2">{title}</h3>
      <p className="text-blue-200">{description}</p>
    </div>
  );
}