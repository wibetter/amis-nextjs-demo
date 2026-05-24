/**
 * postinstall.js
 * ================================================================
 * 在每次 npm install 后自动执行，修补依赖兼容性问题。
 *
 * 本项目的技术栈：Next.js 16 (Pages Router) + React 18 + AMIS 6.13.0
 *
 * 补丁清单：
 *
 * 1. 【AMIS CSS 修补】amis 6.13.0 的 CSS 文件中存在 `calc(var(3000) + 1)`
 *    这样的写法，这不是合法的 CSS var() 语法，Turbopack/PostCSS 解析会报错。
 *    将其替换为字面量 `3001`。
 *
 * 2. 【@types 模块解析修补】部分 @types 包的 package.json 中 main 字段
 *    为空字符串，在 Node.js 22 下 require.resolve 会失败。此脚本
 *    为这些包补充 main 字段和 exports 条件，确保 Next.js 构建时
 *    能正确解析类型包。
 *
 * 运行时机：npm install 后自动执行（由 package.json 的 postinstall 钩子触发）
 *
 *  "scripts": {
 *    "postinstall": "node postinstall.js"
 *  }
 *
 * ================================================================
 */
const fs = require('fs');
const path = require('path');

// ============================================================
// 补丁 1：修复 AMIS CSS 中的非法 var() 语法
// ============================================================
// amis 6.13.0 的 CSS 中有 z-index: calc(var(3000) + 1); 这样的写法，
// 这不是合法的 CSS var() 调用（应该用 -- 前缀的自定义属性），
// Next.js 16 + Turbopack 的 PostCSS 解析器会因此报错。
// 将其替换为字面量 z-index: 3001。
// 同时检查 amis-ui 中是否存在同样的问题。
// ============================================================
const fixAmisCssVar = (pkg, dirName) => {
  const themesDir = path.join(__dirname, 'node_modules', dirName, 'lib', 'themes');
  if (!fs.existsSync(themesDir)) {
    console.log(`[postinstall] ⚠️  ${pkg} themes directory not found, skipping CSS patch.`);
    return;
  }

  try {
    const files = fs.readdirSync(themesDir).filter(f => f.endsWith('.css'));
    let patchedCount = 0;

    for (const file of files) {
      const filePath = path.join(themesDir, file);
      let content = fs.readFileSync(filePath, 'utf8');
      // 替换 calc(var(3000) + 1) → 3001
      const newContent = content.replace(/calc\(var\(3000\)\s*\+\s*1\)/g, '3001');
      if (content !== newContent) {
        fs.writeFileSync(filePath, newContent);
        patchedCount++;
      }
    }

    if (patchedCount > 0) {
      console.log(`[postinstall] ✅ Fixed ${patchedCount} CSS files in ${pkg} (var(3000) → 3001)`);
    } else {
      console.log(`[postinstall] ℹ️  No CSS var(3000) patterns found in ${pkg}, skipping.`);
    }
  } catch (err) {
    console.log(`[postinstall] ⚠️  Failed to patch CSS in ${pkg}: ${err.message}`);
  }
};

fixAmisCssVar('amis', 'amis');
fixAmisCssVar('amis-ui', 'amis-ui');

// ============================================================
// 补丁 2：修补 @types 包的模块解析兼容性
// ============================================================
// 这些包是纯类型声明包，package.json 中只有 types 字段，main 字段为空。
// 在 Node.js 22 下，require.resolve('@types/react') 会失败。
//
// 问题有两种情况：
//   a) 新版定义了 exports 字段，但只有 types 条件入口，缺少 default
//      和 require 条件。Node.js 22 在解析 exports 时会完全忽略 main
//      字段，导致 require.resolve 失败。
//   b) 旧版没有 exports 字段，但 main 字段为空字符串。
//
// 修复策略：两种情况都处理。
// ============================================================
const fixTypePackage = (pkg) => {
  const pkgPath = path.join(__dirname, 'node_modules', pkg, 'package.json');
  if (!fs.existsSync(pkgPath)) return;

  const data = JSON.parse(fs.readFileSync(pkgPath, 'utf8'));
  let fixed = false;

  // 情况 A：修补 exports 字段中缺少的 default / require 入口
  if (data.exports && typeof data.exports === 'object') {
    for (const subpath of Object.keys(data.exports)) {
      const entry = data.exports[subpath];
      if (entry && typeof entry === 'object' && !entry.default && !entry.require) {
        const resolvedPath =
          (entry.types && entry.types.default) || entry.types || './index.d.ts';
        entry.default = resolvedPath;
        data.exports[subpath] = entry;
        fixed = true;
      }
    }
  }

  // 情况 B：修补 main 字段（当没有 exports 或者 main 为空时）
  if (!data.main || data.main === '') {
    data.main = data.types || data.typings || 'index.d.ts';
    fixed = true;
  }

  if (fixed) {
    fs.writeFileSync(pkgPath, JSON.stringify(data, null, 2));
    console.log(`[postinstall] ✅ Fixed ${pkg} (exports/main)`);
  }

  // 验证修复结果
  try {
    require.resolve(pkg);
  } catch {
    console.log(`[postinstall] ⚠️  ${pkg} still not resolvable - may cause build errors`);
  }
};

// 需要修补的 @types 包列表
['@types/react', '@types/react-dom', '@types/prop-types', '@types/scheduler', 'csstype'].forEach(fixTypePackage);

console.log('[postinstall] ✅ All patches applied.');
