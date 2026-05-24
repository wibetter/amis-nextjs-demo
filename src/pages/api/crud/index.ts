// ============================================================
// 示例 API: /api/crud
// GET  - 列表查询（分页 + 排序 + 搜索）
// POST - 新增记录
// ============================================================

import type { NextApiRequest, NextApiResponse } from 'next';

export interface Item {
  id: number;
  title: string;
  content: string;
  status: 'published' | 'draft' | 'archived';
  author: string;
  priority: 'high' | 'medium' | 'low';
  views: number;
  createdAt: string;
}

// 模拟数据存储
function createSampleData(): Item[] {
  const titles = [
    'Next.js 入门指南',
    'AMIS 低代码框架介绍',
    'React 最佳实践',
    'TypeScript 高级类型',
    'Tailwind CSS 使用技巧',
    'Node.js 后端开发',
    '前端性能优化指南',
    '微前端架构设计',
    'Docker 容器化部署',
    'CI/CD 流水线搭建',
    'GraphQL API 设计',
    'WebSocket 实时通信',
    '数据库索引优化',
    '安全开发实践',
    '测试驱动开发',
  ];
  const statuses: Item['status'][] = ['published', 'draft', 'archived'];
  const priorities: Item['priority'][] = ['high', 'medium', 'low'];
  const authors = ['张三', '李四', '王五', '赵六', '陈七'];

  return Array.from({ length: 46 }, (_, i) => ({
    id: i + 1,
    title: titles[i % titles.length] + (i >= titles.length ? ` (${Math.floor(i / titles.length) + 1})` : ''),
    content: `这是第 ${i + 1} 篇文章的详细内容。这里包含了一些示例文本用于演示 CRUD 功能。`,
    status: statuses[i % 3],
    author: authors[i % 5],
    priority: priorities[i % 3],
    views: Math.floor(Math.random() * 10000) + 100,
    createdAt: new Date(2024, 0, i + 1).toISOString(),
  }));
}

// 使用 global 避免热重载时数据丢失
declare global {
  var __crudData: Item[];
}
if (!global.__crudData) {
  global.__crudData = JSON.parse(JSON.stringify(createSampleData()));
}
const dataStore = () => global.__crudData;

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      return handleGet(req, res);
    case 'POST':
      return handlePost(req, res);
    default:
      return res.status(405).json({ status: 1, msg: '不支持的请求方法' });
  }
}

/** GET: 列表查询 */
async function handleGet(req: NextApiRequest, res: NextApiResponse) {
  await new Promise((resolve) => setTimeout(resolve, 200));

  const { page = '1', perPage = '10', orderBy, orderDir = 'asc', keywords, title, status } = req.query;

  let filtered = [...dataStore()];

  if (keywords && typeof keywords === 'string') {
    filtered = filtered.filter(
      (item) =>
        item.title.includes(keywords) ||
        item.content.includes(keywords) ||
        item.author.includes(keywords)
    );
  }
  if (title && typeof title === 'string') {
    filtered = filtered.filter((item) => item.title.includes(title));
  }
  if (status && typeof status === 'string') {
    filtered = filtered.filter((item) => item.status === status);
  }

  if (orderBy && typeof orderBy === 'string') {
    filtered.sort((a: any, b: any) => {
      const va = a[orderBy];
      const vb = b[orderBy];
      return va < vb ? (orderDir === 'asc' ? -1 : 1) : va > vb ? (orderDir === 'asc' ? 1 : -1) : 0;
    });
  }

  const total = filtered.length;
  const pageNum = parseInt(page as string, 10);
  const perPageNum = parseInt(perPage as string, 10);
  const offset = (pageNum - 1) * perPageNum;
  const items = filtered.slice(offset, offset + perPageNum);

  return res.status(200).json({
    status: 0,
    msg: 'ok',
    data: { items, total, count: items.length, page: pageNum, perPage: perPageNum },
  });
}

/** POST: 新增 */
async function handlePost(req: NextApiRequest, res: NextApiResponse) {
  const body = req.body;
  const store = dataStore();
  const newItem: Item = {
    id: store.length > 0 ? Math.max(...store.map((i) => i.id)) + 1 : 1,
    title: body.title || '未命名',
    content: body.content || '',
    status: body.status || 'draft',
    author: body.author || '匿名',
    priority: body.priority || 'medium',
    views: 0,
    createdAt: new Date().toISOString(),
  };
  store.unshift(newItem);

  return res.status(200).json({ status: 0, msg: '创建成功', data: newItem });
}
