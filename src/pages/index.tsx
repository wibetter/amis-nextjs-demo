import AmisPage from '@/components/AmisPage';

const dashboardSchema = {
  type: 'page',
  title: 'Next.js + AMIS 集成示例',
  subTitle: '展示如何在 Next.js 应用中使用百度 AMIS 低代码框架',
  body: [
    // ---- 统计卡片 ----
    {
      type: 'grid',
      columns: [
        {
          type: 'card',
          body: [
            { type: 'tpl', tpl: '<div class="text-3xl font-bold text-blue-600">1,286</div>' },
            { type: 'tpl', tpl: '<div class="text-gray-500 text-sm mt-1">活跃用户</div>' },
          ],
          className: 'text-center',
        },
        {
          type: 'card',
          body: [
            { type: 'tpl', tpl: '<div class="text-3xl font-bold text-green-600">¥ 58,390</div>' },
            { type: 'tpl', tpl: '<div class="text-gray-500 text-sm mt-1">今日收入</div>' },
          ],
          className: 'text-center',
        },
        {
          type: 'card',
          body: [
            { type: 'tpl', tpl: '<div class="text-3xl font-bold text-orange-600">87%</div>' },
            { type: 'tpl', tpl: '<div class="text-gray-500 text-sm mt-1">转化率</div>' },
          ],
          className: 'text-center',
        },
        {
          type: 'card',
          body: [
            { type: 'tpl', tpl: '<div class="text-3xl font-bold text-purple-600">12</div>' },
            { type: 'tpl', tpl: '<div class="text-gray-500 text-sm mt-1">待处理订单</div>' },
          ],
          className: 'text-center',
        },
      ],
    },
    { type: 'divider' },
    {
      type: 'panel',
      title: '快速导航',
      body: {
        type: 'grid',
        columns: [
          {
            type: 'action',
            actionType: 'link',
            link: '/basic',
            label: '基础组件展示',
            level: 'primary',
            size: 'lg',
            className: 'w-full text-center',
          },
          {
            type: 'action',
            actionType: 'link',
            link: '/form',
            label: '表单示例',
            level: 'success',
            size: 'lg',
            className: 'w-full text-center',
          },
          {
            type: 'action',
            actionType: 'link',
            link: '/crud',
            label: 'CRUD 列表',
            level: 'warning',
            size: 'lg',
            className: 'w-full text-center',
          },
        ],
      },
    },
    { type: 'divider' },
    {
      type: 'panel',
      title: '集成要点',
      body: [
        {
          type: 'tpl',
          tpl: `<ol class="list-decimal pl-5 space-y-3 text-sm text-gray-700">
            <li><strong>使用 next/dynamic + ssr:false</strong> 加载 AMIS 渲染器</li>
            <li>在 <code>next.config.js</code> 中配置 next-transpile-modules 转译 amis</li>
            <li>在 <code>_app.tsx</code> 中全局导入 AMIS 样式文件</li>
            <li>实现 <code>fetcher</code> 适配器处理 API 请求</li>
            <li>AMIS 组件仅在客户端运行，SSR 时显示加载状态</li>
          </ol>`,
        },
      ],
    },
  ],
};

export default function HomePage() {
  return <AmisPage schema={dashboardSchema} />;
}
