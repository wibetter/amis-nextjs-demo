import React from 'react';
import dynamic from 'next/dynamic';

// ============================================================
// 高阶组件: 在 Next.js 中安全使用 AMIS
//
// 关键点:
// - 使用 next/dynamic 的 ssr: false 确保 AMIS 仅在客户端渲染
// - AMIS 依赖浏览器 API (window, document)，SSR 会报错
// - 将 AmisRenderer 包装为动态导入组件
// ============================================================

const AmisRenderer = dynamic(() => import('./AmisRenderer'), {
  ssr: false,
  loading: () => (
    <div className="flex items-center justify-center p-12">
      <div className="flex flex-col items-center gap-4">
        <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
        <p className="text-gray-500 text-sm">正在加载 AMIS 页面...</p>
      </div>
    </div>
  ),
});

interface AmisPageProps {
  schema: any;
  title?: string;
  className?: string;
}

/**
 * AmisPage —— 在 Next.js 服务端组件中使用的 AMIS 页面组件
 *
 * 用法 (在 page.tsx 中):
 * ```tsx
 * import AmisPage from '@/components/AmisPage';
 *
 * const schema = { type: 'page', body: [...] };
 *
 * export default function MyPage() {
 *   return <AmisPage schema={schema} title="我的页面" />;
 * }
 * ```
 */
export default function AmisPage({ schema, title, className = '' }: AmisPageProps) {
  return (
    <div className={`amis-wrapper ${className}`}>
      <AmisRenderer schema={schema} title={title} />
    </div>
  );
}
