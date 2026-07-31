const { getHomeById, toMarkers } = require('../../utils/homes');

Page({
  data: {
    home: null,
    markers: []
  },

  onLoad(query) {
    const home = getHomeById(query.id);
    if (!home) {
      this.setData({ home: null });
      return;
    }
    this.setData({
      home,
      markers: toMarkers([home], home.id)
    });
    wx.setNavigationBarTitle({ title: home.title });
  },

  onOpenLocation() {
    const { home } = this.data;
    if (!home) return;
    wx.openLocation({
      latitude: home.latitude,
      longitude: home.longitude,
      name: home.title,
      address: home.address,
      scale: 16
    });
  },

  onBack() {
    wx.navigateBack({
      fail: () => {
        wx.redirectTo({ url: '/pages/index/index' });
      }
    });
  }
});
