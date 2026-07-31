/**
 * 免费地图插件入口（OpenStreetMap + Leaflet）
 *
 * import MapPlugin, { HomeMap } from './src/index.js'
 * Vue.use(MapPlugin)
 */
import MapPlugin from './plugins/map';
import HomeMap from './components/HomeMap.vue';

export { MapPlugin, HomeMap };
export default MapPlugin;
