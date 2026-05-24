// ============================================================
// 示例 API: /api/sample
// 供 AMIS 表单提交使用
// ============================================================

import type { NextApiRequest, NextApiResponse } from 'next';

export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: 1, msg: '仅支持 POST 请求' });
  }

  try {
    const body = req.body;
    console.log('[API] POST /api/sample 收到数据:', body);

    // 模拟延迟
    await new Promise((resolve) => setTimeout(resolve, 500));

    return res.status(200).json({
      status: 0,
      msg: '提交成功',
      data: {
        id: Date.now(),
        ...body,
        createdAt: new Date().toISOString(),
      },
    });
  } catch (error) {
    console.error('[API] POST /api/sample 错误:', error);
    return res.status(500).json({ status: 1, msg: '服务器内部错误' });
  }
}
