// Figure 1: Altadena, with Lake Avenue as the dividing line.
// Coordinates are approximate. Edit the popup text in MARKERS below.

const map = L.map("map", { scrollWheelZoom: false }).setView([34.19, -118.132], 14);

L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18,
  attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
}).addTo(map);

// The page scrolls, so the wheel only zooms the map after you click it.
map.on("click", () => map.scrollWheelZoom.enable());
map.on("mouseout", () => map.scrollWheelZoom.disable());

// Lake Avenue through Altadena, from Woodbury Road north to the foothills (approximate).
const lakeAve = [
  [34.1778, -118.1312],
  [34.1890, -118.1313],
  [34.2000, -118.1312],
  [34.2085, -118.1311],
];
L.polyline(lakeAve, { color: "#9a3324", weight: 3 })
  .bindTooltip("Lake Avenue", { permanent: true, direction: "right", className: "map-label" })
  .addTo(map);

const MARKERS = [
  {
    at: [34.1905, -118.1505],
    text: "<strong>West of Lake Avenue</strong><br>According to LA Times reporting, electronic evacuation orders " +
          "arrived around 3:25 to 3:30 a.m. on Jan. 8, 2025. All 17 initial deaths were on this side (Castleman et al.).",
  },
  {
    at: [34.1905, -118.1150],
    text: "<strong>East of Lake Avenue</strong><br>[ADD: when evacuation orders arrived here, and SOURCE]",
  },
];
for (const m of MARKERS) L.marker(m.at).bindPopup(m.text).addTo(map);
