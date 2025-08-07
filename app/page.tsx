import type { Metadata } from 'next';
import { AOSInitializer } from '@/components/AOSInitializer';
import { Hero } from '@/components/landing/Hero';
import { Features } from '@/components/landing/Features';
import { Impact } from '@/components/landing/Impact';
import { Testimonials } from '@/components/landing/Testimonials';
import { DataSources } from '@/components/landing/DataSources';
import { CTA } from '@/components/landing/CTA';
import { Footer } from '@/components/landing/Footer';

export const metadata: Metadata = {
  title: 'Crypto Insights',
  description:
    'Crypto Insights – 全面、专业的加密资产洞察平台，整合AI智能分析、技术指标、社交情绪，助你快速理解市场趋势。',
};

export default function LandingPage() {
  return (
    <div className="bg-gray-50 text-gray-800">
      <AOSInitializer />
      <main>
        <Hero />
        <Features />
        <Impact />
        <Testimonials />
        <DataSources />
        <CTA />
      </main>
      <Footer />
    </div>
  );
}
