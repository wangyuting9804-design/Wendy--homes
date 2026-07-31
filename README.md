# Wendy Homes 地图插件

提供两套实现：

| 端 | 目录 | 地图 | Key |
|--|--|--|--|
| Web（Vue 2） | `src/` | OpenStreetMap + Leaflet | 不需要 |
| 微信小程序 | `miniprogram/` | 原生 `<map>`（腾讯底图） | 基础不需要 |

---

## 微信小程序（推荐你现在用）

```bash
# 用微信开发者工具导入目录：
# /path/to/Wendy--homes/miniprogram
```

详见 [`miniprogram/README.md`](./miniprogram/README.md)。

---

## Web 插件

基于 **OpenStreetMap + Leaflet** 的免费地图 Vue 2 插件，适合房源/门店标注与地点搜索。  
**无需高德/谷歌等商业 Key。**

## 功能

- `Vue.use(MapPlugin)` 一键注册 Leaflet 组件
- `<home-map>`：标记点、弹窗、搜索定位、缩放控件
- 支持列表与地图联动

## 环境要求

- Vue 2.7

## 快速开始

```bash
npm install
npm run dev
```

打开 `http://localhost:5173`。

## 作为插件使用

```javascript
import Vue from 'vue';
import MapPlugin, { HomeMap } from './src/index.js';

Vue.use(MapPlugin);
Vue.component('HomeMap', HomeMap);
```

```vue
<template>
  <home-map
    :center="[121.4737, 31.2304]"
    :zoom="13"
    :markers="homes"
    @marker-click="onMarkerClick"
  />
</template>

<script>
export default {
  data() {
    return {
      homes: [
        {
          id: '1',
          title: '示例房源',
          address: '上海市黄浦区',
          price: '¥12,000/月',
          position: [121.4737, 31.2304] // [经度, 纬度]
        }
      ]
    };
  },
  methods: {
    onMarkerClick(home) {
      console.log(home);
    }
  }
};
</script>
```

## 组件 Props

| Prop | 类型 | 默认 | 说明 |
|------|------|------|------|
| center | `Array` | `[121.4737, 31.2304]` | 中心点 `[lng, lat]` |
| zoom | `Number` | `12` | 缩放级别 |
| markers | `Array` | `[]` | 标记列表 |
| showSearch | `Boolean` | `true` | 是否显示搜索框 |

标记字段：`id`、`title`、`address`、`price`、`position: [lng, lat]`。

## 事件 / 方法

- `@marker-click`：点击标记
- `@search`：Nominatim 搜索结果
- `focusMarker(id | index)`：定位到某个标记

## 说明

- 底图：OpenStreetMap 公共瓦片（免费，请遵守 [使用政策](https://operations.osmfoundation.org/policies/tiles/)）
- 搜索：Nominatim 免费地理编码（请勿高频调用）
- 国内部分网络访问 OSM 瓦片可能较慢；如需国内加速，可把 `tileUrl` 换成可用的 OSM 镜像
