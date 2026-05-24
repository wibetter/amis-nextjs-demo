import AmisPage from '@/components/AmisPage';

const basicSchema = {
  type: 'page',
  title: '基础组件展示',
  subTitle: 'AMIS 内置的丰富 UI 组件，全部通过 JSON Schema 配置驱动',
  body: [
    {
      type: 'panel',
      title: '1. 文本与标题',
      body: [
        { type: 'tpl', tpl: '<h2>h2 标题</h2><p>这是一个段落文本。AMIS 支持 <strong>HTML</strong> 模板。</p>' },
        { type: 'divider' },
        {
          type: 'tpl',
          tpl: '<span class="label label-info">标签</span>&nbsp;<span class="label label-success">成功</span>&nbsp;<span class="label label-danger">危险</span>&nbsp;<span class="label label-warning">警告</span>',
        },
      ],
    },
    {
      type: 'panel',
      title: '2. 按钮',
      body: {
        type: 'flex',
        items: [
          { type: 'button', label: '默认按钮', actionType: 'button' },
          { type: 'button', label: '主要按钮', level: 'primary', actionType: 'button' },
          { type: 'button', label: '成功按钮', level: 'success', actionType: 'button' },
          { type: 'button', label: '危险按钮', level: 'danger', actionType: 'button' },
          { type: 'button', label: '警告按钮', level: 'warning', actionType: 'button' },
          { type: 'button', label: '信息按钮', level: 'info', actionType: 'button' },
          { type: 'button', label: '链接按钮', level: 'link', actionType: 'button' },
        ],
        justifyContent: 'flex-start',
        gap: 'sm',
      },
    },
    {
      type: 'panel',
      title: '3. 表单元素（只读展示）',
      body: {
        type: 'form',
        mode: 'horizontal',
        disabled: true,
        body: [
          { type: 'input-text', name: 'text', label: '文本输入', value: '示例文本' },
          { type: 'input-email', name: 'email', label: '邮箱输入', value: 'user@example.com' },
          {
            type: 'select', name: 'select', label: '下拉选择',
            options: [
              { label: '选项 A', value: 'a' },
              { label: '选项 B', value: 'b' },
              { label: '选项 C', value: 'c' },
            ],
            value: 'a',
          },
          { type: 'switch', name: 'switch', label: '开关', value: true },
          { type: 'date', name: 'date', label: '日期选择', value: '2026-05-12' },
        ],
      },
    },
    {
      type: 'panel',
      title: '4. 展示组件',
      body: [
        { type: 'tpl', tpl: '<h4>标签页示例</h4>' },
        {
          type: 'tabs',
          tabs: [
            { title: 'Tab 1', body: { type: 'tpl', tpl: '第一个标签页的内容' } },
            { title: 'Tab 2', body: { type: 'tpl', tpl: '第二个标签页的内容' } },
            { title: 'Tab 3', body: { type: 'tpl', tpl: '第三个标签页的内容' } },
          ],
        },
        { type: 'divider' },
        { type: 'tpl', tpl: '<h4>进度条</h4>' },
        { type: 'progress', value: 65, mode: 'circle', showLabel: true },
        { type: 'progress', value: 45, color: '#f59e0b', label: '进行中...' },
      ],
    },
  ],
};

export default function BasicPage() {
  return <AmisPage schema={basicSchema} />;
}
