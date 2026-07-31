import VueAMap from 'vue-amap';

const DEFAULT_PLUGINS = [
  'AMap.Autocomplete',
  'AMap.PlaceSearch',
  'AMap.Scale',
  'AMap.OverView',
  'AMap.ToolBar',
  'AMap.MapType',
  'AMap.Geocoder',
  'AMap.Geolocation'
];

/**
 * Wendy Homes 地图插件
 * 用法：
 *   Vue.use(AmapPlugin, { key: '你的高德Key' })
 */
const AmapPlugin = {
  install(Vue, options = {}) {
    if (AmapPlugin.installed) return;
    AmapPlugin.installed = true;

    const key =
      options.key ||
      import.meta.env.VITE_AMAP_KEY ||
      '160cab8ad6c50752175d76e61ef92c50';

    // 新版 Key 需配合安全密钥；旧演示 Key 可省略
    if (options.securityJsCode || import.meta.env.VITE_AMAP_SECURITY_CODE) {
      window._AMapSecurityConfig = {
        securityJsCode:
          options.securityJsCode || import.meta.env.VITE_AMAP_SECURITY_CODE
      };
    }

    Vue.use(VueAMap);

    VueAMap.initAMapApiLoader({
      key,
      plugin: options.plugin || DEFAULT_PLUGINS,
      v: options.v || '1.4.15',
      uiVersion: options.uiVersion || '1.0'
    });

    Vue.prototype.$amap = {
      key,
      version: options.v || '1.4.15',
      VueAMap
    };
  }
};

export default AmapPlugin;
export { VueAMap };
