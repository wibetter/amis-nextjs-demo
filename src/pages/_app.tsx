import type { AppProps } from 'next/app';
import NavLink from '@/components/NavLink';
import 'amis/lib/themes/default.css';
import 'amis/lib/helper.css';
import '@/styles/globals.css';

export default function MyApp({ Component, pageProps }: AppProps) {
  return (
    <>
      {/* 顶部导航栏 */}
      <nav className="bg-white shadow-sm border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex items-center justify-between h-16">
            {/* Logo/标题 */}
            <div className="flex items-center gap-2">
              <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                <span className="text-white font-bold text-sm">A</span>
              </div>
              <span className="font-semibold text-gray-800 text-lg hidden sm:block">
                Next.js + AMIS
              </span>
            </div>

            {/* 导航链接 */}
            <div className="flex items-center gap-1 sm:gap-2">
              <NavLink href="/" label="首页" />
              <NavLink href="/basic" label="基础组件" />
              <NavLink href="/form" label="表单" />
              <NavLink href="/crud" label="CRUD 列表" />
            </div>
          </div>
        </div>
      </nav>

      {/* 页面内容 */}
      <main>
        <Component {...pageProps} />
      </main>

      {/* 页脚 */}
      <footer className="bg-white border-t border-gray-200 py-6 mt-8">
        <div className="max-w-7xl mx-auto px-4 text-center text-sm text-gray-500">
          <p>Next.js + AMIS 集成示例 · 基于 Next.js 16 + AMIS 6.13.0</p>
        </div>
      </footer>
    </>
  );
}
