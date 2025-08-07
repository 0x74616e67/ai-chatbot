import Link from 'next/link';

export function Footer() {
  return (
    <footer className="py-8 bg-gray-900 text-gray-400 px-4">
      <div className="max-w-6xl mx-auto flex flex-col md:flex-row justify-between items-center">
        <span>&copy; {new Date().getFullYear()} Crypto Insights</span>
        <div className="flex space-x-4 mt-4 md:mt-0">
          <Link href="/privacy" className="hover:text-white">
            隐私政策
          </Link>
          <Link href="/terms" className="hover:text-white">
            服务条款
          </Link>
          <button className="hover:text-white" type="button">
            中 / EN
          </button>
        </div>
      </div>
    </footer>
  );
}
