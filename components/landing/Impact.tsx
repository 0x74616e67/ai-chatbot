import { HelpCircle, BrainCircuit, FileText, ArrowRight } from 'lucide-react';

export function Impact() {
  return (
    <section className="py-16 lg:py-24 bg-blue-50 px-4">
      <div className="max-w-6xl mx-auto">
        <div className="text-center">
          <h2
            className="text-3xl lg:text-4xl font-semibold mb-6 text-gray-800"
            data-aos="fade-up"
          >
            助力新手快速上手 / Empower New Users
          </h2>
          <p
            className="max-w-3xl mx-auto text-lg text-gray-600 mb-12"
            data-aos="fade-up"
            data-aos-delay="100"
          >
            我们深知加密世界的复杂性。Crypto
            Insights致力于为您扫清障碍，将繁杂的数据和信息转化为简单、可行的洞察。
          </p>
        </div>

        <div className="flex flex-col lg:flex-row items-center gap-12 lg:gap-16">
          {/* Visual Element */}
          <div
            className="flex-1 flex items-center justify-center"
            data-aos="zoom-in-right"
            data-aos-delay="200"
          >
            <div className="relative w-64 h-64 flex items-center justify-center">
              <div className="absolute w-full h-full bg-blue-200 rounded-full opacity-30 animate-pulse"></div>
              <div className="absolute w-48 h-48 bg-blue-300 rounded-full opacity-40 animate-pulse [animation-delay:0.5s]"></div>
              <HelpCircle className="absolute text-blue-500 opacity-80" size={48} style={{ transform: 'translate(-60px, -60px)' }} />
              <BrainCircuit className="absolute text-blue-600 opacity-80" size={56} style={{ transform: 'translate(50px, -40px)' }} />
              <FileText className="absolute text-blue-700 opacity-80" size={48} style={{ transform: 'translate(-20px, 60px)' }} />
              <ArrowRight className="text-gray-800" size={40} />
            </div>
          </div>

          {/* Rich Content */}
          <div className="flex-1 space-y-8" data-aos="fade-left" data-aos-delay="300">
            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                <HelpCircle className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-gray-900">1. 提出任何问题</h3>
                <p className="text-gray-600">
                  无需专业术语，就像与专家对话一样。您可以问“比特币最近为什么下跌？”或“Solana生态有哪些值得关注的项目？”
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                <BrainCircuit className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-gray-900">2. AI 驱动的深度分析</h3>
                <p className="text-gray-600">
                  我们的 AI
                  引擎会立即启动，为您整合分析来自全球新闻、社交媒体、链上数据和技术指标的海量信息。
                </p>
              </div>
            </div>

            <div className="flex items-start gap-4">
              <div className="flex-shrink-0 w-12 h-12 bg-white rounded-lg shadow-md flex items-center justify-center">
                <FileText className="w-6 h-6 text-orange-500" />
              </div>
              <div>
                <h3 className="text-xl font-semibold mb-1 text-gray-900">3. 获取清晰易懂的报告</h3>
                <p className="text-gray-600">
                  告别复杂图表和行话。您将收到一份重点突出、逻辑清晰的摘要报告，助您快速理解市场动态，做出更明智的决策。
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}