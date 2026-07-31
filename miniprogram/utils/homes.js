function getHomes() {
  const app = getApp();
  return (app && app.globalData && app.globalData.homes) || [];
}

function getHomeById(id) {
  return getHomes().find((item) => String(item.id) === String(id)) || null;
}

/** 微信 map 的 marker.id 必须为 Number */
function markerNumericId(homeId) {
  const homes = getHomes();
  const index = homes.findIndex((item) => String(item.id) === String(homeId));
  return index >= 0 ? index + 1 : 0;
}

function homeIdFromMarkerId(markerId) {
  const homes = getHomes();
  const index = Number(markerId) - 1;
  return homes[index] ? homes[index].id : '';
}

function toMarkers(homes, activeId) {
  return homes.map((item) => {
    const active = String(item.id) === String(activeId);
    return {
      id: markerNumericId(item.id),
      latitude: item.latitude,
      longitude: item.longitude,
      title: item.title,
      width: active ? 34 : 28,
      height: active ? 34 : 28,
      callout: {
        content: `${item.title}\n${item.price}`,
        color: '#1a2332',
        fontSize: 12,
        borderRadius: 4,
        borderWidth: 1,
        borderColor: '#d9e0e8',
        bgColor: '#ffffff',
        padding: 8,
        display: active ? 'ALWAYS' : 'BYCLICK',
        textAlign: 'center'
      }
    };
  });
}

module.exports = {
  getHomes,
  getHomeById,
  toMarkers,
  homeIdFromMarkerId
};
