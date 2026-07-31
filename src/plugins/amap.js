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

    const key = options.key || import.meta.env.VITE_AMAP_KEY;
    if (!key || key === 'your_amap_key_here') {
      // eslint-disable-next-line no-console
      console.warn(
        '[WendyMap] 未配置高德 Key。请在 .env 中设置 VITE_AMAP_KEY，或在 Vue.use 时传入 key。'
      );
    }

    Vue.use(VueAMap);

    VueAMap.initAMapApiLoader({
      key: key || '',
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
