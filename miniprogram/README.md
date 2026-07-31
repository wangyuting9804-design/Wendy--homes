# Wendy Homes 微信小程序

房源地图小程序：列表 + 原生 `<map>` 标注 + 详情导航。

> 微信小程序**不能**直接使用 Leaflet / OpenStreetMap。  
> 这里使用微信原生地图组件（腾讯底图），**基础展示无需申请 Key**。

## 打开方式

1. 安装 [微信开发者工具](https://developers.weixin.qq.com/miniprogram/dev/devtools/download.html)
2. 选择「导入项目」
3. 目录选本仓库下的 `miniprogram/`
4. AppID 可先用「测试号 / 游客模式」（`project.config.json` 里已是 `touristappid`）
5. 编译预览

## 功能

- 首页地图展示多套房源标记
- 点击列表：地图定位并进入详情
- 点击标记气泡：进入详情
- 详情页：查看位置，调用 `wx.openLocation` 打开系统导航

## 正式发布前

1. 在[微信公众平台](https://mp.weixin.qq.com/)注册小程序，拿到真实 AppID
2. 把 `project.config.json` 里的 `appid` 改成你的
3. 若使用定位相关能力，在后台配置「位置接口」权限说明
4. 坐标请使用 **GCJ-02**（国内地图标准）；从 OSM/GPS 导入时需转换

## 与 Web 版关系

| | Web (`src/`) | 小程序 (`miniprogram/`) |
|--|--|--|
| 地图 | OpenStreetMap + Leaflet | 微信原生 map |
| Key | 不需要 | 基础不需要 |
| 运行 | `npm run dev` | 微信开发者工具 |
