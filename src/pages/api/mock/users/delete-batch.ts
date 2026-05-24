import type { NextApiRequest, NextApiResponse } from 'next';
import { users, setUsers } from '@/data/userStore';

/**
 * POST /api/mock/users/delete-batch - 批量删除用户
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: 1, msg: '仅支持 POST 请求' });
  }

  const body = req.body;
  const ids: string[] = body.ids || [];

  if (ids.length > 0) {
    setUsers(users.filter(u => !ids.includes(u.id)));
  }

  return res.status(200).json({
    status: 0,
    msg: `成功删除 ${ids.length} 条记录`,
    data: { deleted: ids.length },
  });
}
