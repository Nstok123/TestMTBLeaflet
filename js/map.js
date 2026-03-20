// Create map
const map = L.map('map').setView([52.2, 6.4], 13);

// Basemap
L.tileLayer(
  'https://server.arcgisonline.com/ArcGIS/rest/services/' +
  'World_Topo_Map/MapServer/tile/{z}/{y}/{x}', {
  attribution: 'Tiles © Esri'
}).addTo(map);