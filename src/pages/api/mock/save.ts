import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * POST /api/mock/save - 模拟表单提交
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: 1, msg: '仅支持 POST 请求' });
  }

  const body = req.body;

  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 500));

  return res.status(200).json({
    status: 0,
    msg: '提交成功',
    data: {
      id: Math.random().toString(36).slice(2, 10),
      ...body,
      createdAt: new Date().toISOString(),
    },
  });
}
