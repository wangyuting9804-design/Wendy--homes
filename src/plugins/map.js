import { LMap, LTileLayer, LMarker, LPopup, LControlZoom } from 'vue2-leaflet';
import { Icon } from 'leaflet';
import iconRetinaUrl from 'leaflet/dist/images/marker-icon-2x.png';
import iconUrl from 'leaflet/dist/images/marker-icon.png';
import shadowUrl from 'leaflet/dist/images/marker-shadow.png';
import 'leaflet/dist/leaflet.css';

// Vite 下修复默认标记图标路径
delete Icon.Default.prototype._getIconUrl;
Icon.Default.mergeOptions({
  iconRetinaUrl,
  iconUrl,
  shadowUrl
});

/**
 * Wendy Homes 免费地图插件（OpenStreetMap + Leaflet）
 * 无需 API Key
 *
 * Vue.use(MapPlugin)
 */
const MapPlugin = {
  install(Vue) {
    if (MapPlugin.installed) return;
    MapPlugin.installed = true;

    Vue.component('l-map', LMap);
    Vue.component('l-tile-layer', LTileLayer);
    Vue.component('l-marker', LMarker);
    Vue.component('l-popup', LPopup);
    Vue.component('l-control-zoom', LControlZoom);

    Vue.prototype.$map = {
      provider: 'openstreetmap',
      tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    };
  }
};

export default MapPlugin;
