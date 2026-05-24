// ============================================================
// 示例 API: /api/crud/[id]
// PUT   - 更新单条记录
// DELETE - 删除单条或多条记录（逗号分隔）
// ============================================================

import type { NextApiRequest, NextApiResponse } from 'next';
import type { Item } from './index';

declare global {
  var __crudData: Item[];
}

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const { method } = req;

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ status: 1, msg: '无效的 ID' });
  }

  switch (method) {
    case 'PUT':
      return handlePut(req, res, id);
    case 'DELETE':
      return handleDelete(req, res, id);
    default:
      return res.status(405).json({ status: 1, msg: '不支持的请求方法' });
  }
}

/** PUT: 更新 */
async function handlePut(req: NextApiRequest, res: NextApiResponse, id: string) {
  const recordId = parseInt(id, 10);
  const body = req.body;
  const store = global.__crudData;

  const index = store.findIndex((item) => item.id === recordId);
  if (index === -1) {
    return res.status(404).json({ status: 1, msg: '未找到该记录' });
  }

  store[index] = { ...store[index], ...body, id: store[index].id };

  return res.status(200).json({ status: 0, msg: '更新成功', data: store[index] });
}

/** DELETE: 删除 */
async function handleDelete(req: NextApiRequest, res: NextApiResponse, id: string) {
  const ids = id.split(',').map(Number).filter(Boolean);

  if (ids.length === 0) {
    return res.status(400).json({ status: 1, msg: '请指定要删除的 ID' });
  }

  const store = global.__crudData;
  const beforeCount = store.length;
  global.__crudData = store.filter((item) => !ids.includes(item.id));
  const deletedCount = beforeCount - global.__crudData.length;

  return res.status(200).json({
    status: 0,
    msg: `成功删除 ${deletedCount} 条记录`,
    data: { deletedCount },
  });
}
