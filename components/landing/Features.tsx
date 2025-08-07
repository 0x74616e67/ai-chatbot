import { BarChart, BotMessageSquare, Network, Users } from 'lucide-react';

const features = [
  {
    icon: <BotMessageSquare className="mx-auto mb-4 h-16 w-16 text-blue-500" />,
    title: 'AI 智能摘要',
    description: '一键生成报告，自动总结关键行情洞察与趋势分析。',
    delay: '100',
  },
  {
    icon: <BarChart className="mx-auto mb-4 h-16 w-16 text-blue-500" />,
    title: '技术指标分析',
    description: '根据MACD、RSI等多种技术指标，智能解读市场波动与趋势。',
    delay: '200',
  },
  {
    icon: <Users className="mx-auto mb-4 h-16 w-16 text-blue-500" />,
    title: '用户情绪分析',
    description: '社交媒体数据情感分析，直观展示恐惧与贪婪指数。',
    delay: '300',
  },
  {
    icon: <Network className="mx-auto mb-4 h-16 w-16 text-blue-500" />,
    title: '行业权威引用',
    description: '融合Ethereum、Polkadot、Solana等主流项目数据和研究。',
    delay: '400',
  },
];

export function Features() {
  return (
    <section id="features" className="py-16 px-4 bg-gray-50">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl font-semibold text-center mb-12 text-gray-800"
          data-aos="fade-up"
        >
          平台核心功能 / Core Features
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {features.map((feature) => (
            <div
              key={feature.title}
              className="bg-white rounded-xl shadow-lg p-6 text-center"
              data-aos="fade-up"
              data-aos-delay={feature.delay}
            >
              {feature.icon}
              <h3 className="text-xl font-medium mb-2 text-gray-900">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
