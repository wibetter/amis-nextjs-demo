import type { NextApiRequest, NextApiResponse } from 'next';
import { users, setUsers } from '@/data/userStore';

/**
 * /api/mock/users/[id] - 单个用户操作
 *
 * PUT    - 更新单个用户
 * DELETE - 删除单个用户
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { id } = req.query;
  const { method } = req;

  if (!id || Array.isArray(id)) {
    return res.status(400).json({ status: 1, msg: '无效的用户 ID' });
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

/** PUT - 更新单个用户 */
function handlePut(req: NextApiRequest, res: NextApiResponse, id: string) {
  const body = req.body;

  setUsers(users.map(u => u.id === id ? { ...u, ...body, id } : u));
  const updated = users.find(u => u.id === id);

  return res.status(200).json({
    status: 0,
    msg: '更新成功',
    data: updated || { id, ...body },
  });
}

/** DELETE - 删除单个用户 */
function handleDelete(req: NextApiRequest, res: NextApiResponse, id: string) {
  const beforeCount = users.length;
  setUsers(users.filter(u => u.id !== id));

  return res.status(200).json({
    status: 0,
    msg: `用户 ${id} 删除成功`,
    data: { deleted: beforeCount - users.length },
  });
}
