<template>
  <div class="home-map">
    <form v-if="showSearch" class="home-map__search" @submit.prevent="onSearch">
      <input
        v-model.trim="query"
        type="search"
        class="home-map__input"
        placeholder="搜索地点（OpenStreetMap）"
        :disabled="searching"
      />
      <button type="submit" class="home-map__btn" :disabled="!query || searching">
        {{ searching ? '…' : '搜索' }}
      </button>
    </form>

    <l-map
      class="home-map__canvas"
      :zoom="innerZoom"
      :center="leafletCenter"
      :options="mapOptions"
      @update:center="onCenterUpdate"
      @update:zoom="onZoomUpdate"
    >
      <l-tile-layer :url="tileUrl" :attribution="attribution" />
      <l-control-zoom position="bottomright" />
      <l-marker
        v-for="(item, index) in markers"
        :key="item.id || index"
        :lat-lng="toLatLng(item.position)"
        @click="onMarkerClick(item, index)"
      >
        <l-popup :content="popupHtml(item)" />
      </l-marker>
    </l-map>

    <p v-if="searchError" class="home-map__error">{{ searchError }}</p>
  </div>
</template>

<script>
export default {
  name: 'HomeMap',
  props: {
    /** 中心点 [lng, lat]，与常见地图 API 一致 */
    center: {
      type: Array,
      default: () => [121.4737, 31.2304]
    },
    zoom: {
      type: Number,
      default: 12
    },
    /** 标记：{ id, title, address, price, position: [lng, lat] } */
    markers: {
      type: Array,
      default: () => []
    },
    showSearch: {
      type: Boolean,
      default: true
    }
  },
  data() {
    return {
      innerZoom: this.zoom,
      innerCenter: this.center.slice(),
      query: '',
      searching: false,
      searchError: '',
      mapOptions: {
        zoomControl: false,
        attributionControl: true
      },
      tileUrl: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
      attribution:
        '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
    };
  },
  computed: {
    /** Leaflet 使用 [lat, lng] */
    leafletCenter() {
      const [lng, lat] = this.innerCenter;
      return [lat, lng];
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
    toLatLng(position) {
      const [lng, lat] = position;
      return [lat, lng];
    },
    popupHtml(item) {
      const price = item.price
        ? `<div class="home-map-info__price">${item.price}</div>`
        : '';
      return `
        <div class="home-map-info">
          <div class="home-map-info__title">${item.title || '房源'}</div>
          ${
            item.address
              ? `<div class="home-map-info__address">${item.address}</div>`
              : ''
          }
          ${price}
        </div>
      `;
    },
    onMarkerClick(item, index) {
      this.innerCenter = item.position.slice();
      this.$emit('marker-click', item, index);
    },
    onCenterUpdate(latLng) {
      if (!latLng) return;
      this.innerCenter = [latLng.lng, latLng.lat];
    },
    onZoomUpdate(zoom) {
      this.innerZoom = zoom;
    },
    focusMarker(idOrIndex) {
      const item =
        typeof idOrIndex === 'number'
          ? this.markers[idOrIndex]
          : this.markers.find((m) => m.id === idOrIndex);
      if (!item) return;
      this.innerCenter = item.position.slice();
      this.innerZoom = 16;
    },
    async onSearch() {
      if (!this.query || this.searching) return;
      this.searching = true;
      this.searchError = '';
      try {
        // Nominatim 免费地理编码（请勿高频调用）
        const url = new URL('https://nominatim.openstreetmap.org/search');
        url.searchParams.set('q', this.query);
        url.searchParams.set('format', 'json');
        url.searchParams.set('limit', '5');
        const res = await fetch(url.toString(), {
          headers: {
            Accept: 'application/json'
          }
        });
        if (!res.ok) throw new Error('搜索服务暂时不可用');
        const pois = await res.json();
        if (!pois.length) {
          this.searchError = '未找到相关地点';
          return;
        }
        const first = pois[0];
        this.innerCenter = [Number(first.lon), Number(first.lat)];
        this.innerZoom = 15;
        this.$emit(
          'search',
          pois.map((p) => ({
            name: p.display_name,
            lng: Number(p.lon),
            lat: Number(p.lat)
          }))
        );
      } catch (e) {
        this.searchError = e.message || '搜索失败';
      } finally {
        this.searching = false;
      }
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
  z-index: 0;
}

.home-map__search {
  position: absolute;
  top: 16px;
  left: 16px;
  z-index: 1000;
  display: flex;
  gap: 8px;
  width: min(360px, calc(100% - 32px));
}

.home-map__input {
  flex: 1;
  height: 40px;
  padding: 0 12px;
  border: 1px solid #c5d0da;
  background: #fff;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 14px;
  color: #1a2332;
}

.home-map__input:focus {
  outline: 2px solid #1f6f8b;
  outline-offset: 0;
}

.home-map__btn {
  height: 40px;
  padding: 0 14px;
  border: none;
  background: #1f6f8b;
  color: #fff;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 14px;
  cursor: pointer;
}

.home-map__btn:disabled {
  opacity: 0.55;
  cursor: not-allowed;
}

.home-map__error {
  position: absolute;
  left: 16px;
  bottom: 16px;
  z-index: 1000;
  margin: 0;
  padding: 8px 12px;
  background: rgba(255, 255, 255, 0.95);
  color: #c45c26;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 13px;
}

.home-map-info {
  min-width: 140px;
  max-width: 220px;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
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
