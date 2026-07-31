/**
 * 地图插件入口：可在其他 Vue2 项目中引入
 *
 * import AmapPlugin, { HomeMap } from 'wendy-homes-map-plugin'
 * Vue.use(AmapPlugin, { key: '你的高德Key' })
 */
import AmapPlugin, { VueAMap } from './plugins/amap';
import HomeMap from './components/HomeMap.vue';

export { AmapPlugin, HomeMap, VueAMap };
export default AmapPlugin;
