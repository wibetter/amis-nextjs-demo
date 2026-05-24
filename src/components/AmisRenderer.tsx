import React, { useRef, useEffect, useState, useCallback } from 'react';
import { createRoot, Root } from 'react-dom/client';
import axios from 'axios';

// ============================================================
// AMIS React 渲染器 —— 这是 Next.js 集成 AMIS 的核心组件
// 必须标记为 'use client'，因为 AMIS 依赖浏览器环境（DOM、window 等）
// ============================================================

interface AmisRendererProps {
  /** AMIS 页面 JSON Schema */
  schema: any;
  /** 页面标题（可选） */
  title?: string;
  /** 自定义 props，会透传给 AMIS 环境 */
  props?: Record<string, any>;
}

/**
 * AMIS 渲染器组件
 *
 * 工作原理:
 * 1. 动态导入 amis 库（确保仅在客户端执行）
 * 2. 使用 amis.render 将 JSON Schema 渲染为 React 元素
 * 3. 使用 createRoot 将元素渲染到容器 DOM 中
 * 4. 组件卸载时调用 root.unmount() 正确销毁 mobx-state-tree store
 *
 * 为什么使用 createRoot 而不是直接 render 元素到 JSX？
 * - React 18 StrictMode 会双次调用 effect，amis.render() 内部的
 *   mobx-state-tree store 在第一次调用后不会被销毁
 * - createRoot().unmount() 可确保 store 被正确销毁
 *
 * 关键约束：容器 div（带 containerRef）必须始终渲染在 DOM 中，
 * 否则 effect 运行时 containerRef.current 为 null 导致跳过渲染。
 */
export default function AmisRenderer({ schema, title, props: extraProps }: AmisRendererProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const rootRef = useRef<Root | null>(null);
  const [amisLib, setAmisLib] = useState<any>(null);
  const [error, setError] = useState<string | null>(null);
  const [ready, setReady] = useState(false);

  // ---------- 动态加载 AMIS 库 ----------
  useEffect(() => {
    let cancelled = false;

    async function loadAmis() {
      try {
        const amis = await import('amis');

        if (!cancelled) {
          setAmisLib(amis);
        }
      } catch (err: any) {
        console.error('AMIS 加载失败:', err);
        if (!cancelled) {
          setError(`AMIS 库加载失败: ${err.message}`);
        }
      }
    }

    loadAmis();
    return () => { cancelled = true; };
  }, []);

  // ---------- 渲染 AMIS 页面 ----------
  useEffect(() => {
    if (!amisLib || !containerRef.current) return;

    // 销毁之前的 root（处理 StrictMode 双次调用和 schema 变更）
    if (rootRef.current) {
      try { rootRef.current.unmount(); } catch (e) { /* ignore */ }
      rootRef.current = null;
    }

    try {
      const env = buildEnv();
      const props = {
        title: title || '',
        data: {
          currentUser: { name: 'Demo User' },
        },
        ...extraProps,
      };

      // amis.render() 将 JSON Schema 编译为 React 元素
      const element = amisLib.render(schema, props, env);

      // 使用 createRoot 管理渲染生命周期
      const root = createRoot(containerRef.current);
      rootRef.current = root;
      root.render(element);

      setReady(true);
      setError(null);
    } catch (err: any) {
      console.error('AMIS 渲染失败:', err);
      setError(`AMIS 渲染失败: ${err.message}`);
    }

    // 组件卸载时销毁 root（连带销毁 mobx-state-tree store）
    return () => {
      if (rootRef.current) {
        try { rootRef.current.unmount(); } catch (e) { /* ignore */ }
        rootRef.current = null;
      }
    };
  }, [amisLib, schema, title, extraProps]);

  // ---------- 构建 env 适配器 ----------
  const buildEnv = useCallback(() => ({
    // ---------- 数据请求适配器 ----------
    fetcher: async ({
      url,
      method,
      data,
      config,
    }: {
      url: string;
      method: string;
      data?: any;
      config?: Record<string, any>;
    }) => {
      const fullUrl = url.startsWith('http') ? url : `${window.location.origin}${url}`;

      try {
        const response = await axios({
          url: fullUrl,
          method: (method || 'get').toLowerCase() as any,
          data: method?.toLowerCase() !== 'get' ? data : undefined,
          params: method?.toLowerCase() === 'get' ? data : undefined,
          ...config,
        });

        return {
          status: response.status,
          headers: response.headers,
          data: response.data,
        };
      } catch (err: any) {
        if (err.response) {
          return {
            status: err.response.status,
            headers: err.response.headers,
            data: err.response.data,
          };
        }
        throw err;
      }
    },

    // ---------- 判断请求是否被取消 ----------
    isCancel: (value: any) => axios.isCancel(value),

    // ---------- 通知/弹窗适配器 ----------
    notify: (type: 'success' | 'error' | 'info' | 'warning', msg: string) => {
      if (type === 'success') console.log('[AMIS]', msg);
      else if (type === 'error') console.error('[AMIS]', msg);
      else console.info('[AMIS]', msg);
    },

    // ---------- 跳转适配器 ----------
    jumpTo: (to: string, action?: any) => {
      if (action?.actionType === 'url') {
        window.location.replace(to);
      } else {
        window.history.pushState({}, '', to);
        window.dispatchEvent(new PopStateEvent('popstate'));
      }
    },

    // ---------- 更新当前地址 ----------
    updateLocation: (location: string, replace?: boolean) => {
      if (replace) {
        window.history.replaceState({}, '', location);
      } else {
        window.history.pushState({}, '', location);
      }
    },

    // ---------- 是否在移动端 ----------
    isMobile: () => window.innerWidth < 768,

    // ---------- 主题 ----------
    theme: 'default',

    // ---------- 获取弹窗容器 ----------
    getModalContainer: () => document.body,

    // ---------- 确认对话框 ----------
    confirm: (msg: string) => window.confirm(msg),

    // ---------- 消息提示 ----------
    alert: (msg: string) => window.alert(msg),

    // ---------- 跟踪用户行为（埋点） ----------
    tracker: (event: any) => {
      console.log('[AMIS Tracker]', event);
    },

    // ---------- 复制到剪贴板 ----------
    copy: (content: string) => {
      navigator.clipboard.writeText(content);
    },

    // ---------- 加载外部 JavaScript ----------
    loadScript: (url: string) => {
      return new Promise<void>((resolve, reject) => {
        const script = document.createElement('script');
        script.src = url;
        script.onload = () => resolve();
        script.onerror = () => reject(new Error(`脚本加载失败: ${url}`));
        document.head.appendChild(script);
      });
    },

    // ---------- 加载 CSS ----------
    loadStyle: (url: string) => {
      return new Promise<void>((resolve, reject) => {
        const link = document.createElement('link');
        link.rel = 'stylesheet';
        link.href = url;
        link.onload = () => resolve();
        link.onerror = () => reject(new Error(`样式加载失败: ${url}`));
        document.head.appendChild(link);
      });
    },
  }), []);

  // ---------- 渲染 ----------
  // 关键：容器 div 始终渲染，这样 ref 始终可用
  // 加载/错误状态通过 CSS 覆盖层实现，而非条件渲染切换
  return (
    <div style={{ position: 'relative', minHeight: 200 }}>
      {/* AMIS 渲染容器 - 始终在 DOM 中 */}
      <div ref={containerRef} className="amis-container" />

      {/* 加载状态覆盖层 */}
      {!ready && !error && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            background: '#f5f5f5',
            zIndex: 10,
          }}
        >
          <div className="flex flex-col items-center gap-4">
            <div className="w-10 h-10 border-4 border-blue-500 border-t-transparent rounded-full animate-spin" />
            <p className="text-gray-500 text-sm">正在加载 AMIS 引擎...</p>
          </div>
        </div>
      )}

      {/* 错误状态覆盖层 */}
      {error && (
        <div
          style={{
            position: 'absolute',
            inset: 0,
            display: 'flex',
            alignItems: 'center',
            justifyContent: 'center',
            zIndex: 10,
          }}
        >
          <div className="bg-red-50 border border-red-200 rounded-lg p-6 max-w-lg">
            <h3 className="text-red-800 font-semibold text-lg mb-2">渲染错误</h3>
            <p className="text-red-600 text-sm">{error}</p>
          </div>
        </div>
      )}
    </div>
  );
}
