<template>
  <div class="home-map">
    <el-amap-search-box
      v-if="showSearch"
      class="home-map__search"
      :search-option="searchOption"
      :on-search-result="onSearchResult"
    />
    <el-amap
      class="home-map__canvas"
      :vid="vid"
      :zoom="innerZoom"
      :center="innerCenter"
      :plugin="mapPlugins"
      :events="mapEvents"
    >
      <el-amap-marker
        v-for="(item, index) in markers"
        :key="item.id || index"
        :position="item.position"
        :title="item.title"
        :events="markerEvents(item, index)"
      />
      <el-amap-info-window
        v-if="activeMarker"
        :position="activeMarker.position"
        :visible="infoVisible"
        :content="infoContent"
        :offset="[0, -30]"
        :events="{ close: closeInfo }"
      />
    </el-amap>
  </div>
</template>

<script>
export default {
  name: 'HomeMap',
  props: {
    vid: {
      type: String,
      default: 'wendy-home-map'
    },
    /** 中心点 [lng, lat] */
    center: {
      type: Array,
      default: () => [121.59996, 31.197646]
    },
    zoom: {
      type: Number,
      default: 12
    },
    /** 房源标记：{ id, title, address, position: [lng, lat], price? } */
    markers: {
      type: Array,
      default: () => []
    },
    showSearch: {
      type: Boolean,
      default: true
    },
    showToolBar: {
      type: Boolean,
      default: true
    },
    showScale: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      innerCenter: this.center.slice(),
      innerZoom: this.zoom,
      activeMarker: null,
      infoVisible: false,
      searchOption: {
        city: '全国',
        citylimit: false
      },
      mapEvents: {
        click: () => this.closeInfo()
      }
    };
  },
  computed: {
    mapPlugins() {
      const plugins = [];
      if (this.showToolBar) {
        plugins.push({
          pName: 'ToolBar',
          position: 'RB'
        });
      }
      if (this.showScale) {
        plugins.push({
          pName: 'Scale',
          position: 'LB'
        });
      }
      return plugins;
    },
    infoContent() {
      if (!this.activeMarker) return '';
      const { title, address, price } = this.activeMarker;
      const priceHtml = price
        ? `<div class="home-map-info__price">${price}</div>`
        : '';
      return `
        <div class="home-map-info">
          <div class="home-map-info__title">${title || '房源'}</div>
          ${address ? `<div class="home-map-info__address">${address}</div>` : ''}
          ${priceHtml}
        </div>
      `;
    }
  },
  watch: {
    center(val) {
      if (Array.isArray(val) && val.length === 2) {
        this.innerCenter = val.slice();
      }
    },
    zoom(val) {
      this.innerZoom = val;
    }
  },
  methods: {
    markerEvents(item, index) {
      return {
        click: () => {
          this.activeMarker = item;
          this.infoVisible = true;
          this.innerCenter = item.position.slice();
          this.$emit('marker-click', item, index);
        }
      };
    },
    closeInfo() {
      this.infoVisible = false;
      this.activeMarker = null;
    },
    onSearchResult(pois) {
      if (!pois || !pois.length) return;
      const { lng, lat } = pois[0];
      this.innerCenter = [lng, lat];
      this.innerZoom = 15;
      this.$emit('search', pois);
    },
    /** 供父组件调用：定位到某个标记 */
    focusMarker(idOrIndex) {
      const item =
        typeof idOrIndex === 'number'
          ? this.markers[idOrIndex]
          : this.markers.find((m) => m.id === idOrIndex);
      if (!item) return;
      this.innerCenter = item.position.slice();
      this.innerZoom = 16;
      this.activeMarker = item;
      this.infoVisible = true;
    }
  }
};
</script>

<style>
.home-map {
  position: relative;
  width: 100%;
  height: 100%;
  min-height: 360px;
  overflow: hidden;
  background: #e8eef3;
}

.home-map__canvas {
  width: 100%;
  height: 100%;
}

.home-map__search {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 10;
  width: min(320px, calc(100% - 32px));
}

.home-map-info {
  min-width: 160px;
  max-width: 240px;
  font-family: "PingFang SC", "Noto Sans SC", sans-serif;
}

.home-map-info__title {
  font-size: 14px;
  font-weight: 600;
  color: #1a2332;
  margin-bottom: 4px;
}

.home-map-info__address {
  font-size: 12px;
  color: #5c6b7a;
  line-height: 1.4;
}

.home-map-info__price {
  margin-top: 6px;
  font-size: 14px;
  font-weight: 600;
  color: #c45c26;
}
</style>
