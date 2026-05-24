import type { NextApiRequest, NextApiResponse } from 'next';
import { users, setUsers, User } from '@/data/userStore';

/**
 * /api/mock/users - 用户 CRUD 接口
 *
 * GET    - 获取用户列表（支持分页、搜索、筛选、排序）
 * POST   - 创建用户
 * PUT    - 批量操作
 * DELETE - 批量删除
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  const { method } = req;

  switch (method) {
    case 'GET':
      return handleGet(req, res);
    case 'POST':
      return handlePost(req, res);
    case 'PUT':
      return handlePut(req, res);
    case 'DELETE':
      return handleDelete(req, res);
    default:
      return res.status(405).json({ status: 1, msg: '不支持的请求方法' });
  }
}

/** GET - 获取用户列表 */
function handleGet(req: NextApiRequest, res: NextApiResponse) {
  const { page = '1', perPage = '10', name, email, role, status, keywords, orderBy = 'createdAt', orderDir = 'desc' } = req.query;

  // 过滤数据
  let filtered = [...users];

  if (name && typeof name === 'string') filtered = filtered.filter(u => u.name.includes(name));
  if (email && typeof email === 'string') filtered = filtered.filter(u => u.email.includes(email));
  if (role && typeof role === 'string') filtered = filtered.filter(u => u.role === role);
  if (status && typeof status === 'string' && status !== '') filtered = filtered.filter(u => String(u.status) === status);
  if (keywords && typeof keywords === 'string') {
    const kw = keywords.toLowerCase();
    filtered = filtered.filter(u => u.name.includes(kw) || u.email.includes(kw) || u.role.includes(kw));
  }

  // 排序
  filtered.sort((a: any, b: any) => {
    const va = a[orderBy as string] as string | number;
    const vb = b[orderBy as string] as string | number;
    if (typeof va === 'string') return orderDir === 'asc' ? va.localeCompare(vb as string) : (vb as string).localeCompare(va);
    return orderDir === 'asc' ? (va as number) - (vb as number) : (vb as number) - (va as number);
  });

  // 分页
  const total = filtered.length;
  const pageNum = parseInt(page as string, 10);
  const perPageNum = parseInt(perPage as string, 10);
  const start = (pageNum - 1) * perPageNum;
  const items = filtered.slice(start, start + perPageNum);

  return res.status(200).json({ status: 0, msg: 'ok', data: { items, total } });
}

/** POST - 创建用户 */
function handlePost(req: NextApiRequest, res: NextApiResponse) {
  const body = req.body;
  const newUser: User = {
    id: String(Date.now()),
    name: body.name || '新用户',
    email: body.email || '',
    role: body.role || 'user',
    status: body.status !== undefined ? body.status : true,
    createdAt: new Date().toISOString().replace('T', ' ').slice(0, 16),
    loginCount: 0,
    remark: body.remark || '',
  };
  setUsers([newUser, ...users]);

  return res.status(200).json({ status: 0, msg: '创建成功', data: newUser });
}

/** PUT - 批量操作 */
function handlePut(req: NextApiRequest, res: NextApiResponse) {
  const body = req.body;

  if (body.ids && body.status) {
    const ids = Array.isArray(body.ids) ? body.ids : [body.ids];
    setUsers(users.map(u => ids.includes(u.id) ? { ...u, status: body.status === 'active' } : u));
    return res.status(200).json({ status: 0, msg: '批量操作成功' });
  }

  return res.status(200).json({ status: 0, msg: 'ok' });
}

/** DELETE - 批量删除 */
function handleDelete(req: NextApiRequest, res: NextApiResponse) {
  const body = req.body;
  const ids: string[] = body.ids || [];

  if (ids.length > 0) {
    setUsers(users.filter(u => !ids.includes(u.id)));
  }

  return res.status(200).json({ status: 0, msg: `成功删除 ${ids.length} 条记录` });
}
