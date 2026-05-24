import AmisPage from '@/components/AmisPage';

const crudSchema = {
  type: 'page',
  title: 'CRUD 列表',
  subTitle: '展示 AMIS CRUD 组件的完整增删改查能力',
  body: [
    {
      type: 'alert',
      level: 'info',
      body: '以下列表使用 AMIS CRUD 组件实现，支持搜索、筛选、排序、分页、新增、编辑、删除等操作。实际项目中可将 API 地址指向真实后端。',
      className: 'mb-4',
    },
    {
      type: 'crud',
      title: '用户管理列表',
      api: {
        method: 'get',
        url: '/api/mock/users',
        adaptor: `return {
          items: payload.data || payload.rows || payload,
          total: payload.total || payload.count || (Array.isArray(payload) ? payload.length : 0),
        }`,
      },
      quickSaveApi: {
        method: 'put',
        url: '/api/mock/users/${id}',
      },
      bulkActions: [
        {
          type: 'action',
          label: '批量删除',
          actionType: 'ajax',
          api: {
            method: 'post',
            url: '/api/mock/users/delete-batch',
            data: { ids: '${ids}' },
          },
          confirmText: '确定要批量删除选中的用户吗？',
          className: 'text-red-500',
        },
        {
          type: 'action',
          label: '批量导出',
          actionType: 'export-csv',
        },
        {
          type: 'action',
          label: '批量激活',
          actionType: 'ajax',
          api: {
            method: 'post',
            url: '/api/mock/users/active-batch',
            data: { ids: '${ids}' },
          },
        },
      ],
      actions: [
        {
          type: 'action',
          label: '编辑',
          level: 'link',
          actionType: 'dialog',
          dialog: {
            title: '编辑用户',
            size: 'md',
            body: {
              type: 'form',
              api: {
                method: 'put',
                url: '/api/mock/users/${id}',
              },
              body: [
                {
                  type: 'input-text',
                  name: 'name',
                  label: '姓名',
                  required: true,
                },
                {
                  type: 'input-email',
                  name: 'email',
                  label: '邮箱',
                },
                {
                  type: 'select',
                  name: 'role',
                  label: '角色',
                  options: [
                    { label: '管理员', value: 'admin' },
                    { label: '普通用户', value: 'user' },
                    { label: '编辑者', value: 'editor' },
                  ],
                },
                {
                  type: 'switch',
                  name: 'status',
                  label: '状态',
                  onText: '启用',
                  offText: '禁用',
                },
              ],
            },
          },
        },
        {
          type: 'action',
          label: '查看',
          level: 'link',
          actionType: 'drawer',
          drawer: {
            title: '用户详情',
            size: 'md',
            body: {
              type: 'form',
              static: true,
              body: [
                { type: 'input-text', name: 'name', label: '姓名', static: true },
                { type: 'input-text', name: 'email', label: '邮箱', static: true },
                { type: 'input-text', name: 'role', label: '角色', static: true },
                { type: 'input-text', name: 'createdAt', label: '创建时间', static: true },
              ],
            },
          },
        },
        {
          type: 'action',
          label: '删除',
          level: 'link',
          className: 'text-red-500',
          actionType: 'ajax',
          api: {
            method: 'delete',
            url: '/api/mock/users/${id}',
          },
          confirmText: '确定要删除用户「${name}」吗？',
        },
      ],
      headerToolbar: [
        {
          type: 'action',
          label: '新增用户',
          level: 'primary',
          icon: 'fa fa-plus',
          actionType: 'dialog',
          dialog: {
            title: '新增用户',
            size: 'md',
            body: {
              type: 'form',
              api: {
                method: 'post',
                url: '/api/mock/users',
              },
              body: [
                {
                  type: 'input-text',
                  name: 'name',
                  label: '姓名',
                  placeholder: '请输入姓名',
                  required: true,
                },
                {
                  type: 'input-email',
                  name: 'email',
                  label: '邮箱',
                  placeholder: '请输入邮箱地址',
                  required: true,
                },
                {
                  type: 'select',
                  name: 'role',
                  label: '角色',
                  placeholder: '请选择角色',
                  required: true,
                  options: [
                    { label: '管理员', value: 'admin' },
                    { label: '普通用户', value: 'user' },
                    { label: '编辑者', value: 'editor' },
                  ],
                },
                {
                  type: 'switch',
                  name: 'status',
                  label: '状态',
                  onText: '启用',
                  offText: '禁用',
                  value: true,
                },
                {
                  type: 'input-textarea',
                  name: 'remark',
                  label: '备注',
                  placeholder: '可选，输入备注信息',
                },
              ],
            },
          },
        },
        {
          type: 'action',
          label: '',
          icon: 'fa fa-refresh',
          actionType: 'reload',
          tooltip: '刷新列表',
        },
      ],
      columns: [
        {
          name: 'name',
          label: '姓名',
          searchable: true,
          sortable: true,
          type: 'text',
        },
        {
          name: 'email',
          label: '邮箱',
          type: 'text',
          searchable: true,
        },
        {
          name: 'role',
          label: '角色',
          type: 'mapping',
          map: {
            admin: '<span class="label label-info">管理员</span>',
            user: '<span class="label label-default">普通用户</span>',
            editor: '<span class="label label-warning">编辑者</span>',
          },
        },
        {
          name: 'status',
          label: '状态',
          type: 'switch',
          quickEdit: true,
          saveImmediately: true,
          map: {
            true: '<span class="text-green-600">启用</span>',
            false: '<span class="text-red-600">禁用</span>',
          },
        },
        {
          name: 'createdAt',
          label: '创建时间',
          type: 'date',
          format: 'YYYY-MM-DD HH:mm',
          sortable: true,
        },
        {
          name: 'loginCount',
          label: '登录次数',
          type: 'text',
          sortable: true,
        },
      ],
      perPage: 10,
      perPageAvailable: [5, 10, 20, 50],
      orderBy: 'createdAt',
      orderDir: 'desc',
      quickEditEnabled: false,
      footerToolbar: ['statistics', 'switch-per-page', 'pagination'],
      primaryField: 'id',
      keepItemSelectionOnPageChange: true,
      filter: {
        title: '筛选条件',
        submitOnInit: false,
        body: [
          {
            type: 'input-text',
            name: 'name',
            label: '姓名',
            placeholder: '请输入姓名搜索',
            size: 'md',
          },
          {
            type: 'select',
            name: 'role',
            label: '角色',
            placeholder: '全部角色',
            clearable: true,
            size: 'md',
            options: [
              { label: '管理员', value: 'admin' },
              { label: '普通用户', value: 'user' },
              { label: '编辑者', value: 'editor' },
            ],
          },
          {
            type: 'select',
            name: 'status',
            label: '状态',
            placeholder: '全部状态',
            clearable: true,
            size: 'md',
            options: [
              { label: '启用', value: 'true' },
              { label: '禁用', value: 'false' },
            ],
          },
        ],
        actions: [
          {
            type: 'submit',
            label: '搜索',
            level: 'primary',
          },
          {
            type: 'reset',
            label: '重置',
          },
        ],
      },
      placeholder: {
        type: 'tpl',
        tpl: '<div class="text-center text-gray-400 py-8"><i class="fa fa-inbox fa-3x mb-4"></i><p>暂无数据</p></div>',
      },
      loadDataOnce: false,
      showIndex: true,
    },
    { type: 'divider' },
    {
      type: 'panel',
      title: 'CRUD 配置说明',
      body: [
        {
          type: 'tpl',
          tpl: `<ul class="list-disc pl-5 space-y-2 text-sm text-gray-700">
            <li><strong>api</strong>: 数据请求地址，返回格式需包含 <code>items</code>（数据列表）和 <code>total</code>（总数）</li>
            <li><strong>columns</strong>: 表格列定义，支持 <code>sortable</code>（排序）、<code>searchable</code>（搜索）</li>
            <li><strong>filter</strong>: 查询条件表单，提交后会自动刷新列表数据</li>
            <li><strong>headerToolbar</strong>: 顶部工具栏（新增按钮、刷新等）</li>
            <li><strong>actions</strong>: 操作列（编辑、查看、删除等）</li>
            <li><strong>bulkActions</strong>: 批量操作（批量删除、导出等）</li>
            <li><strong>quickSaveApi</strong>: 快速保存 API（例如表格内直接编辑开关状态）</li>
            <li>目前数据由 <strong>前端 mock</strong> 提供，替换真实 API 后即可连接后端</li>
          </ul>`,
        },
      ],
    },
  ],
};

export default function CrudPage() {
  return <AmisPage schema={crudSchema} title="CRUD 列表" />;
}
