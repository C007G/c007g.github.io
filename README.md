# cheney · 技术札记

基于 VitePress 的静态技术博客，记录 Java 后端、跨境支付与多租户系统的工程笔记。

- 博客主页：[c007g.github.io](https://c007g.github.io/)
- 首页：`docs/index.md`
- 技术文章：`docs/posts/`，发布新文章时在 `docs/posts/index.md` 和站点文章导航添加链接。

## 本地启动与检查

建议使用 Node.js 24（见 `.nvmrc`）。

```bash
npm ci
npm run docs:dev
```

发布前执行 `npm run docs:build`，也可执行 `npm run docs:preview` 验证生成结果。

## 自动部署

仓库的 Pages 发布源使用 **GitHub Actions**。`main` 的每次推送都会执行 `.github/workflows/deploy.yml`，构建并部署 `docs/.vitepress/dist`；也可在 Actions 中手动运行工作流。不需要提交构建产物或配置额外密钥。

这是公开站点。请不要提交公司源码、非公开交易数据、密钥或用于投递的私人联系方式。
