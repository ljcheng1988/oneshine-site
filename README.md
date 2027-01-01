# 素革工坊 SUGE ATELIER · B2B 定制站

PU 皮革钥匙扣与皮革饰品定制的 B2B 官网，含实时定制工作台、阶梯报价、工艺选项、样品优先级排序与询价单生成。

## 技术栈

- React 19 + TypeScript + Vite
- Tailwind CSS v4
- 动效：Motion、NumberFlow、dnd-kit、liquid-glass-react、Animate UI、Magic UI、React Bits、bezier-easing

## 本地开发

```bash
npm install
npm run dev
```

## 构建

```bash
npm run build
```

输出到 `dist/`。

## 部署

线上地址：**https://oneshine.cv**（含 `www.oneshine.cv`）

站点通过 Cloudflare Workers 静态资源部署，绑定自定义域名（配置见 `wrangler.jsonc`）。

```bash
npm run build
npx wrangler deploy
```

GitHub 仓库：`https://github.com/ljcheng1988/oneshine-site`
