// import { UserCircle2 } from 'lucide-react';

const testimonials = [
  {
    name: 'Alex L.',
    quote:
      '作为一名彻底的新手，Crypto Insights 帮我消除了对加密世界的恐惧。它的 AI 报告清晰易懂，让我第一次感觉自己看懂了市场。',
    delay: '100',
  },
  {
    name: 'CryptoNewbie88',
    quote:
      '我以前总被各种复杂的图表劝退。这里的 AI 摘要功能简直是救星，几秒钟就能让我抓住核心信息，大大节省了我的学习时间。',
    delay: '200',
  },
  {
    name: 'Jessica P.',
    quote:
      '这个平台对新人太友好了！我可以直接问“为什么以太坊最近在涨？”这种基础问题，然后得到一个我能完全理解的答案。',
    delay: '300',
  },
  {
    name: 'David C.',
    quote:
      '用户情绪分析功能非常直观，它帮助我理解了价格波动背后的“群众情绪”，这对我建立市场感觉非常有帮助。',
    delay: '400',
  },
  {
    name: 'Sarah W.',
    quote:
      '从零到一的感觉太棒了！在朋友���推荐下使用 Crypto Insights，我从一个什么都不懂的小白，到现在敢于自己做一些小决策。',
    delay: '100',
  },
  {
    name: 'Tom H.',
    quote:
      '我最喜欢它将复杂概念分解成简单语言的能力。这里的报告没有废话，全是干货，对新手来说是完美的入门工具。',
    delay: '200',
  },
  {
    name: 'Emily R.',
    quote:
      '对于想进入 Web3 世界的新人来说，这是一个必不可少的工具。它为我节省了无数个小时的盲目搜索和无效学习。',
    delay: '300',
  },
  {
    name: 'Michael B.',
    quote:
      '“零基础上手”的承诺是真的。我只需要输入问题，就能得到清晰的回答。对于学习者来说，这种即时反馈体验太棒了！',
    delay: '400',
  },
];

export function Testimonials() {
  return (
    <section id="testimonials" className="py-16 bg-gray-100 px-4">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl font-semibold text-center mb-12 text-gray-800"
          data-aos="fade-up"
        >
          用户反馈 / Testimonials
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
          {testimonials.map((testimonial) => (
            <div
              key={testimonial.name}
              className="bg-white rounded-xl shadow-lg p-6 text-center flex flex-col items-center"
              data-aos="fade-up"
              data-aos-delay={testimonial.delay}
            >
              {/* <UserCircle2 className="w-12 h-12 text-gray-400 mb-4" /> */}
              <h3 className="text-lg font-semibold mb-2 text-gray-900">
                {testimonial.name}
              </h3>
              <p className="text-gray-600 text-sm">
                &quot;{testimonial.quote}&quot;
              </p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
