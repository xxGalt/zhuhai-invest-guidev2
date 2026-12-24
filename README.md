# 珠海高新区招商指南

[在线浏览](https://xxgalt.github.io/zhuhai-invest-guidev2/guide.html) · [园区厂房](https://xxgalt.github.io/zhuhai-invest-guidev2/guide.html#space) · [产业政策](https://xxgalt.github.io/zhuhai-invest-guidev2/guide.html#support)

本仓库独立维护。静态网站，无需 API 密钥。手机优先提供园区、用地、政策、产业图谱和预约考察入口。项目需求在本机匹配，预约需与招商团队确认。

## 本地预览

```sh
python3 -m http.server 8099 --bind 127.0.0.1
```

浏览器访问 http://127.0.0.1:8099/ 。直接打开文件会影响 JSON 载入。

## 后续维护

| 内容 | 修改位置 |
| --- | --- |
| 章节、中英文案、联系方式 | guide.html、assets/contact.vcf、wechat-qr.svg |
| 导航、弹窗、分享 | portal.js、refinements.js |
| 移动端视觉、微信适配 | mobile.css |
| 园区、选址、考察建议 | intelligence.js |
| 产业链与政策 | data/、explorer.js、policy.js |
| 打印、离线版与自动化 | print.js、scripts/、.github/workflows/publications.yml |

发布前核对政策有效期、载体状态和联系信息。修改邮箱后同步更新名片和 scripts/publish.mjs 中的检查。仅使用可公开发布的资料。

## 发布和验收

GitHub Pages 从 main 分支根目录发布。域名或仓库名变更时，同步更新页面元数据、电子名片、打印与离线链接、工作流并重新生成二维码。二维码链接为指南首页。可用“目录 → 复制章节链接”分享当前章节。

在本地服务器启动后，另开终端运行

```sh
npm install --no-save playwright@1.56.1 qrcode-generator@1.4.4
npx playwright install chromium
node scripts/qr.mjs
node scripts/check.mjs
```

手机自动化测试模拟微信 UA。发布活动前请在 iOS 和 Android 微信内核对分享卡片、二维码识别、电话拨打、放大字体、底部安全区和返回行为。
