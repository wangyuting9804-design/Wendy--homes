<template>
  <div class="app">
    <header class="app__header">
      <div class="app__brand">Wendy Homes</div>
      <p class="app__desc">高德地图插件演示 · 点击标记查看房源</p>
    </header>

    <main class="app__main">
      <aside class="app__list">
        <h2>附近房源</h2>
        <button
          v-for="(home, index) in homes"
          :key="home.id"
          type="button"
          class="app__item"
          :class="{ 'is-active': activeId === home.id }"
          @click="selectHome(home, index)"
        >
          <span class="app__item-title">{{ home.title }}</span>
          <span class="app__item-meta">{{ home.price }} · {{ home.address }}</span>
        </button>
      </aside>

      <section class="app__map">
        <home-map
          ref="map"
          :center="mapCenter"
          :zoom="13"
          :markers="homes"
          @marker-click="onMarkerClick"
          @search="onSearch"
        />
      </section>
    </main>

    <p v-if="!hasKey" class="app__tip">
      请先配置高德 Key：复制 <code>.env.example</code> 为 <code>.env</code>，填入
      <code>VITE_AMAP_KEY</code> 后重新启动。
    </p>
  </div>
</template>

<script>
import HomeMap from './components/HomeMap.vue';

export default {
  name: 'App',
  components: { HomeMap },
  data() {
    return {
      hasKey: Boolean(
        import.meta.env.VITE_AMAP_KEY &&
          import.meta.env.VITE_AMAP_KEY !== 'your_amap_key_here'
      ),
      activeId: null,
      mapCenter: [121.4737, 31.2304],
      homes: [
        {
          id: 'h1',
          title: '静安嘉里中心公寓',
          address: '上海市静安区南京西路',
          price: '¥28,000/月',
          position: [121.4485, 31.2245]
        },
        {
          id: 'h2',
          title: '陆家嘴滨江住宅',
          address: '上海市浦东新区陆家嘴',
          price: '¥35,000/月',
          position: [121.5055, 31.2397]
        },
        {
          id: 'h3',
          title: '徐汇滨江精装两居',
          address: '上海市徐汇区龙耀路',
          price: '¥16,800/月',
          position: [121.4662, 31.1668]
        },
        {
          id: 'h4',
          title: '杨浦五角场次新房',
          address: '上海市杨浦区淞沪路',
          price: '¥12,500/月',
          position: [121.5148, 31.2989]
        }
      ]
    };
  },
  methods: {
    selectHome(home) {
      this.activeId = home.id;
      this.mapCenter = home.position.slice();
      this.$refs.map && this.$refs.map.focusMarker(home.id);
    },
    onMarkerClick(home) {
      this.activeId = home.id;
    },
    onSearch(pois) {
      // eslint-disable-next-line no-console
      console.log('[WendyMap] search result', pois);
    }
  }
};
</script>

<style>
:root {
  --ink: #1a2332;
  --muted: #5c6b7a;
  --sand: #f3efe8;
  --line: #d9e0e8;
  --accent: #1f6f8b;
  --warm: #c45c26;
}

* {
  box-sizing: border-box;
}

html,
body,
#app {
  margin: 0;
  height: 100%;
}

body {
  font-family: "Source Serif 4", "Noto Serif SC", Georgia, serif;
  color: var(--ink);
  background:
    radial-gradient(1200px 600px at 10% -10%, #dceaf1 0%, transparent 55%),
    radial-gradient(900px 500px at 100% 0%, #f0e2d4 0%, transparent 50%),
    var(--sand);
}

.app {
  display: flex;
  flex-direction: column;
  min-height: 100%;
  max-width: 1200px;
  margin: 0 auto;
  padding: 24px 20px 32px;
}

.app__header {
  margin-bottom: 20px;
}

.app__brand {
  font-size: clamp(2rem, 4vw, 2.75rem);
  font-weight: 700;
  letter-spacing: -0.02em;
  line-height: 1.1;
  color: var(--ink);
}

.app__desc {
  margin: 8px 0 0;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 0.95rem;
  color: var(--muted);
}

.app__main {
  display: grid;
  grid-template-columns: 280px 1fr;
  gap: 16px;
  flex: 1;
  min-height: 520px;
}

.app__list {
  display: flex;
  flex-direction: column;
  gap: 8px;
}

.app__list h2 {
  margin: 0 0 4px;
  font-size: 1rem;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-weight: 600;
}

.app__item {
  display: flex;
  flex-direction: column;
  gap: 4px;
  text-align: left;
  padding: 12px 14px;
  border: 1px solid transparent;
  border-radius: 0;
  background: transparent;
  cursor: pointer;
  font: inherit;
  color: inherit;
  border-bottom: 1px solid var(--line);
  transition: background 0.2s ease, color 0.2s ease;
}

.app__item:hover,
.app__item.is-active {
  background: rgba(31, 111, 139, 0.08);
}

.app__item.is-active {
  border-left: 3px solid var(--accent);
  padding-left: 11px;
}

.app__item-title {
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 0.95rem;
  font-weight: 600;
}

.app__item-meta {
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 0.8rem;
  color: var(--muted);
}

.app__map {
  min-height: 480px;
  border: 1px solid var(--line);
  background: #dfe8ef;
}

.app__tip {
  margin-top: 16px;
  font-family: "IBM Plex Sans", "Noto Sans SC", sans-serif;
  font-size: 0.85rem;
  color: var(--warm);
}

.app__tip code {
  font-size: 0.8rem;
  background: rgba(196, 92, 38, 0.1);
  padding: 1px 6px;
}

@media (max-width: 800px) {
  .app__main {
    grid-template-columns: 1fr;
  }

  .app__map {
    min-height: 420px;
    order: -1;
  }

  .app__list {
    max-height: 240px;
    overflow: auto;
  }
}
</style>
