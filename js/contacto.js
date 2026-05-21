const coordenadasTienda = [40.4194, -3.7018]; 
const map = L.map('map').setView(coordenadasTienda, 14);

L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; OpenStreetMap'
}).addTo(map);

L.marker(coordenadasTienda)
    .addTo(map)
    .bindPopup('<strong>Boutique Central Luxury Watches</strong><br>Calle Gran Vía 24, Madrid')
    .openPopup();

if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(function(position) {
        const latUsuario = position.coords.latitude;
        const lonUsuario = position.coords.longitude;
        const coordenadasUsuario = [latUsuario, lonUsuario];

        L.marker(coordenadasUsuario)
            .addTo(map)
            .bindPopup('<b>Su Ubicación Detectada</b>')
            .openPopup();

        L.polyline([coordenadasUsuario, coordenadasTienda], {
            color: '#d4af37',
            weight: 5,
            opacity: 0.8,
            dashArray: '10, 10'
        }).addTo(map);

        const bounds = L.latLngBounds([coordenadasUsuario, coordenadasTienda]);
        map.fitBounds(bounds, { padding: [60, 60] });
    }, function(error) {
        console.warn("Acceso a geolocalización omitido por el usuario.");
    });
}