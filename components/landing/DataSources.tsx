import Image from 'next/image';

const allSources = [
  // Social Media
  {
    name: 'CoinDesk',
    href: 'https://www.coindesk.com',
    domain: 'coindesk.com',
  },
  // { name: 'U.Today', href: 'https://u.today', domain: 'u.today' },
  { name: 'Decrypt', href: 'https://decrypt.co', domain: 'decrypt.co' },
  { name: 'The Block', href: 'https://www.theblock.co', domain: 'theblock.co' },
  { name: 'Reddit', href: 'https://www.reddit.com', domain: 'reddit.com' },
  { name: 'Twitter', href: 'https://twitter.com', domain: 'twitter.com' },
  {
    name: 'cointelegraph',
    href: 'https://cn.cointelegraph.com',
    domain: 'cointelegraph.com',
  },
  // Data Analysis
  { name: 'Messari', href: 'https://messari.io', domain: 'messari.io' },
  { name: 'GlassNode', href: 'https://glassnode.com', domain: 'glassnode.com' },
  {
    name: 'CryptoQuant',
    href: 'https://cryptoquant.com',
    domain: 'cryptoquant.com',
  },
  {
    name: 'Investing.com',
    href: 'https://www.investing.com',
    domain: 'investing.com',
  },
  {
    name: 'CoinGecko',
    href: 'https://www.coingecko.com',
    domain: 'coingecko.com',
  },
  { name: 'DeFiLlama', href: 'https://defillama.com', domain: 'defillama.com' },
  { name: 'Dune Analytics', href: 'https://dune.com', domain: 'dune.com' },
  { name: 'Nansen', href: 'https://www.nansen.ai', domain: 'nansen.ai' },
  {
    name: 'CoinMarketCap',
    href: 'https://coinmarketcap.com',
    domain: 'coinmarketcap.com',
  },
  // Exchange Analysis
  { name: 'Binance', href: 'https://www.binance.com', domain: 'binance.com' },
  // { name: 'OKX', href: 'https://www.okx.com', domain: 'okx.com' },
  // { name: 'The Graph', href: 'https://thegraph.com', domain: 'thegraph.com' },
  {
    name: 'Uniswap',
    href: 'https://app.uniswap.org',
    domain: 'app.uniswap.org',
  },
  { name: 'Gate.io', href: 'https://www.gate.io', domain: 'gate.io' },
  { name: 'Bybit', href: 'https://www.bybit.com', domain: 'bybit.com' },
  { name: 'Bitget', href: 'https://www.bitget.com', domain: 'bitget.com' },
  {
    name: 'Bitstamp',
    href: 'https://www.bitstamp.net',
    domain: 'bitstamp.net',
  },
  { name: 'Kraken', href: 'https://www.kraken.com', domain: 'kraken.com' },
  {
    name: 'Bitfinex',
    href: 'https://www.bitfinex.com',
    domain: 'bitfinex.com',
  },
  // Fallback text-only items
  { name: '区块客', href: '#', domain: 'blockcast.it' },
  // { name: 'wublock123', href: '#', domain: null },
];

export function DataSources() {
  return (
    <section className="py-16 bg-white px-4">
      <div className="max-w-6xl mx-auto">
        <h2
          className="text-3xl font-semibold text-center mb-12 text-gray-800"
          data-aos="fade-up"
        >
          AI 分析引用数据源 / Data Sources
        </h2>
        <div
          className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-6 gap-x-8 gap-y-10 items-center justify-center"
          data-aos="fade-up"
          data-aos-delay="100"
        >
          {allSources.map((site) => (
            <a
              key={site.name}
              href={site.href}
              target="_blank"
              rel="noopener noreferrer"
              className="flex justify-center items-center transition duration-300 ease-in-out grayscale hover:grayscale-0 hover:scale-110"
              title={site.name}
            >
              {site.domain ? (
                <Image
                  src={`https://logo.clearbit.com/${site.domain}`}
                  alt={`${site.name} Logo`}
                  width={120}
                  height={40}
                  className="object-contain"
                  unoptimized // Required for external dynamic URLs
                />
              ) : (
                <span className="text-gray-600 hover:underline">
                  {site.name}
                </span>
              )}
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
