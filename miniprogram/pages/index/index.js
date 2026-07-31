const { getHomes, toMarkers, homeIdFromMarkerId } = require('../../utils/homes');

Page({
  data: {
    homes: [],
    markers: [],
    activeId: '',
    latitude: 31.2304,
    longitude: 121.4737,
    scale: 12
  },

  onLoad() {
    const homes = getHomes();
    this.setData({
      homes,
      markers: toMarkers(homes, ''),
      latitude: homes[0] ? homes[0].latitude : 31.2304,
      longitude: homes[0] ? homes[0].longitude : 121.4737
    });
  },

  focusHome(id) {
    const home = this.data.homes.find((item) => item.id === id);
    if (!home) return;
    this.setData({
      activeId: id,
      latitude: home.latitude,
      longitude: home.longitude,
      scale: 15,
      markers: toMarkers(this.data.homes, id)
    });
  },

  onSelectHome(e) {
    const { id } = e.currentTarget.dataset;
    this.focusHome(id);
  },

  onOpenDetail(e) {
    const { id } = e.currentTarget.dataset;
    if (!id) return;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    });
  },

  onMarkerTap(e) {
    const markerId = e.markerId != null ? e.markerId : e.detail && e.detail.markerId;
    const id = homeIdFromMarkerId(markerId);
    if (!id) return;
    this.focusHome(id);
  },

  onCalloutTap(e) {
    const markerId = e.markerId != null ? e.markerId : e.detail && e.detail.markerId;
    const id = homeIdFromMarkerId(markerId);
    if (!id) return;
    wx.navigateTo({
      url: `/pages/detail/detail?id=${id}`
    });
  }
});
