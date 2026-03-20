function animateDashedLine(layer) {
  let offset = 0;

  function animate() {
    offset -= 0.2;

    layer.setStyle({
      dashArray: '10 10',
      dashOffset: offset
    });

    requestAnimationFrame(animate);
  }

  animate();
}

// Helper function to load a route
function loadRoute(url, color) {
  return fetch(url)
    .then(res => res.json())
    .then(data => {
      const outline = L.geoJSON(data, {
        style: {
          color: 'white',
          weight: 12,
        }
      }).addTo(map);

      const route = L.geoJSON(data, {
        style: {
          color: color,
          weight: 5
        },
      }).addTo(map);
      const hitLayer = L.geoJSON(data, {
        style: {
          color: 'transparent',
          weight: 20,
          opacity: 0
        },
      onEachFeature: function (feature, layer) {
          layer.on('click', function () {
            updateSidebar(feature, url);
          });
        }
      }).addTo(map);

      animateDashedLine(route);

      return L.featureGroup([outline,route,hitLayer]);
    });
}

// Load both routes
Promise.all([
  loadRoute('route/holten.geojson', 'red'),
  loadRoute('route/hellendoorn.geojson', 'blue')
]).then(layers => {
  // Zoom to BOTH routes combined
  const group = L.featureGroup(layers);
  map.fitBounds(group.getBounds());
});

//Routeinfo
const routeInfo = {
  'route/holten.geojson': {
    name: 'Holten MTB',
    description: 'Leuke bosroute'
  },
  'route/hellendoorn.geojson': {
    name: 'Hellendoorn MTB',
    description: 'Veel hoogteverschil'
  }
};

// Update sidebar with click
function updateSidebar(feature, url) {
  const infoDiv = document.getElementById('route-info');

    const info = routeInfo[url] || {};

  // Data
  infoDiv.innerHTML = `
    <h3>${info.name || url}</h3>
    <p>${info.description || 'No description available'}</p>

    <hr>

    <p><b>Type:</b> ${feature.geometry.type}</p>
    <p><b>Points:</b> ${feature.geometry.coordinates.length}</p>
  `;
}