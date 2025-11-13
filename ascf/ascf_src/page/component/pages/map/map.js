const lat = 31.984410259206815;
const lon = 118.76625379397866;
Page({
  onReady() {
    this._mapContext = has.createMapContext('myMap', this);
  },

  data: {
    _mapContext: null,
    showLocation: true,
    latitude: lat,
    longitude: lon,
    markers: [
      {
        id: 0,
        latitude: lat,
        longitude: lon,
        zIndex: 1,
      },
    ],
    circles: [
      {
        latitude: lat,
        longitude: lon,
        radius: 120,
        fillColor: '#0D000000',
        color: '#99000000',
        strokeWidth: 1,
        zIndex: 15,
      },
    ],
  },
});
