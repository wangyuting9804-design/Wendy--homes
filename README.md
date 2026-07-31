# Wendy Homes 地图插件

基于 [vue-amap](https://github.com/ElemeFE/vue-amap)（Vue 2 + 高德地图）封装的可复用地图插件，适合房源/门店标注与搜索定位。

## 功能

- `Vue.use` 一键接入高德 JS API
- `<home-map>` 组件：标记点、信息窗、搜索框、工具条
- 支持点击标记、列表联动定位

## 环境要求

- **Vue 2.7**（vue-amap 不支持 Vue 3）
- 高德开放平台 Key：[申请地址](https://lbs.amap.com/)

## 快速开始

```bash
cp .env.example .env
npm install
npm run dev
```

浏览器打开 `http://localhost:5173`。

项目已内置 vue-amap 文档演示 Key，可直接跑通地图。  
**正式上线**请到 [高德控制台](https://console.amap.com/dev/key/app) 用你的手机号注册并申请 Web 端 Key，写入 `.env`：

```bash
VITE_AMAP_KEY=你的Key
VITE_AMAP_SECURITY_CODE=你的安全密钥   # 2021-12 后新申请的 Key 需要
```

> 高德申请必须大陆手机号 + 短信验证码，无法由他人代申请。

## 在项目中作为插件使用

```javascript
import Vue from 'vue';
import AmapPlugin, { HomeMap } from './src/index.js';
// 或按路径引入：
// import AmapPlugin from './src/plugins/amap'
// import HomeMap from './src/components/HomeMap.vue'

Vue.use(AmapPlugin, {
  key: '你的高德Key',
  plugin: [
    'AMap.Autocomplete',
    'AMap.PlaceSearch',
    'AMap.Scale',
    'AMap.ToolBar',
    'AMap.Geocoder'
  ]
});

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
          position: [121.4737, 31.2304]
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
| center | `Array` | `[121.59996, 31.197646]` | 中心点 `[lng, lat]` |
| zoom | `Number` | `12` | 缩放级别 |
| markers | `Array` | `[]` | 标记列表 |
| showSearch | `Boolean` | `true` | 是否显示搜索框 |
| showToolBar | `Boolean` | `true` | 是否显示工具条 |
| showScale | `Boolean` | `true` | 是否显示比例尺 |

标记项字段：`id`、`title`、`address`、`price`、`position: [lng, lat]`。

## 事件 / 方法

- `@marker-click`：点击标记
- `@search`：搜索结果
- `focusMarker(id | index)`：定位到某个标记

## 说明

本地目录 `vue-amap/` 为上游源码参考，运行时通过 npm 依赖 `vue-amap`，无需提交该目录。
