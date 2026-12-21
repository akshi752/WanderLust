mapboxgl.accessToken = mapToken;
const map = new mapboxgl.Map({
  container: "map", // container ID
  center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
  zoom: 9, // starting zoom
});

// we cant access process.env variables directly here so we need to send it from ejs to script

const marker = new mapboxgl.Marker({ color: "Red" })
  .setLngLat(listing.geometry.coordinates) // listing.geometry.coordinates
  .setPopup(
    new mapboxgl.Popup({ offset: 25 }).setHTML(
      `<h3>${listing.title}</h3><p>Exact location will be provided after booking`,
    ),
  )
  .addTo(map);
