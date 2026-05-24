import type { NextApiRequest, NextApiResponse } from 'next';

/**
 * POST /api/mock/upload - 模拟文件上传
 */
export default async function handler(req: NextApiRequest, res: NextApiResponse) {
  if (req.method !== 'POST') {
    return res.status(405).json({ status: 1, msg: '仅支持 POST 请求' });
  }

  // 模拟网络延迟
  await new Promise((resolve) => setTimeout(resolve, 300));

  return res.status(200).json({
    status: 0,
    msg: '上传成功',
    data: {
      value: 'https://via.placeholder.com/300x300/1677ff/ffffff?text=Uploaded',
      filename: 'avatar.png',
      url: 'https://via.placeholder.com/300x300/1677ff/ffffff?text=Uploaded',
    },
  });
}
