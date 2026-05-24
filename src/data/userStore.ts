// 共享用户数据存储
// 实际项目中请替换为数据库查询

export interface User {
  id: string;
  name: string;
  email: string;
  role: 'admin' | 'user' | 'editor';
  status: boolean;
  createdAt: string;
  loginCount: number;
  remark: string;
}

export let users: User[] = [
  { id: '1', name: '张三', email: 'zhangsan@example.com', role: 'admin', status: true, createdAt: '2024-01-15 09:30:00', loginCount: 128, remark: '系统管理员' },
  { id: '2', name: '李四', email: 'lisi@example.com', role: 'user', status: true, createdAt: '2024-02-20 14:20:00', loginCount: 56, remark: '' },
  { id: '3', name: '王五', email: 'wangwu@example.com', role: 'editor', status: false, createdAt: '2024-03-10 10:00:00', loginCount: 23, remark: '请假中' },
  { id: '4', name: '赵六', email: 'zhaoliu@example.com', role: 'user', status: true, createdAt: '2024-04-05 16:45:00', loginCount: 89, remark: '' },
  { id: '5', name: '孙七', email: 'sunqi@example.com', role: 'admin', status: true, createdAt: '2024-05-12 08:15:00', loginCount: 200, remark: '超级管理员' },
  { id: '6', name: '周八', email: 'zhouba@example.com', role: 'user', status: false, createdAt: '2024-06-01 11:30:00', loginCount: 12, remark: '新员工' },
  { id: '7', name: '吴九', email: 'wujiu@example.com', role: 'editor', status: true, createdAt: '2024-06-18 09:00:00', loginCount: 45, remark: '' },
  { id: '8', name: '郑十', email: 'zhengshi@example.com', role: 'user', status: true, createdAt: '2024-07-22 13:20:00', loginCount: 67, remark: '优秀员工' },
  { id: '9', name: '陈晓', email: 'chenxiao@example.com', role: 'user', status: true, createdAt: '2024-08-03 15:10:00', loginCount: 34, remark: '' },
  { id: '10', name: '林月', email: 'linyue@example.com', role: 'editor', status: true, createdAt: '2024-08-20 10:30:00', loginCount: 78, remark: '编辑组组长' },
  { id: '11', name: '黄明', email: 'huangming@example.com', role: 'user', status: false, createdAt: '2024-09-10 09:00:00', loginCount: 5, remark: '试用期' },
  { id: '12', name: '杨华', email: 'yanghua@example.com', role: 'admin', status: true, createdAt: '2024-09-25 14:00:00', loginCount: 156, remark: '技术总监' },
  { id: '13', name: '朱红', email: 'zhuhong@example.com', role: 'user', status: true, createdAt: '2024-10-08 11:15:00', loginCount: 42, remark: '' },
  { id: '14', name: '马超', email: 'machao@example.com', role: 'editor', status: true, createdAt: '2024-10-20 16:30:00', loginCount: 91, remark: '内容审核' },
  { id: '15', name: '刘洋', email: 'liuyang@example.com', role: 'user', status: true, createdAt: '2024-11-05 08:45:00', loginCount: 18, remark: '' },
];

export function setUsers(newUsers: User[]) {
  users = newUsers;
}
