/*
 * MapService handles retrieval and filtering of location-based datasets, 
 * formatting data for frontend use and finding nearest locations 
 * to a given address.
 * 
 * Supports keyword filtering, multiple datasets and uses 
 * OpenStreetMap Nominatim API to geocode addresses for distance calculations.
*/

import { fetchFromAPI } from "../utilities/api.js"
/*
  Formats raw dataset GeoJSON into a consistent structure
  for displaying locations on maps
*/
const formatData = (rawData) => {
  if (!rawData.features) return [];

  return rawData.features.map(feature => {
    const { geometry, properties } = feature;

    // Formatting address that differs in diff datasets
    const fullAddress =
      properties.FULLADDRESS || // Address for REPAIR DONATE RESALE
      properties.ADDRESSSTREETNAME || // Address for EWASTE
      [
        properties.ADDRESSBLOCKHOUSENUMBER,
        properties.ADDRESSSTREETNAME,
        properties.ADDRESSBUILDINGNAME,
        properties.ADDRESSFLOORNUMBER,
        properties.ADDRESSUNITNUMBER,
        properties.ADDRESSPOSTALCODE
      ]
        .filter(Boolean)
        .join(', ');

    return {
      name: properties.NAME || properties.Name || 'Unnamed',
      address: fullAddress || 'No address provided',
      type: properties.REUSETYPE ||'',
      items: properties.ACCEPTEDITEMS || '',
      description: properties.DESCRIPTION || 'No description',
      website: properties.HYPERLINK || '',
      location: geometry?.coordinates
        ? [geometry.coordinates[1], geometry.coordinates[0]] //Convert to [lat, lon]
        : null
    }
  })
}
// calculate distance bet 2 coordinates using Haversine
const nearestFinderAlgo = (coord1, coord2) => {
  const toRad = x => (x * Math.PI) / 180;
  const [lat1, lon1] = coord1;
  const [lat2, lon2] = coord2;

  const R = 6371; // Earth radius in km
  const dLat = toRad(lat2 - lat1);
  const dLon = toRad(lon2 - lon1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) *
    Math.cos(toRad(lat2)) *
    Math.sin(dLon / 2) ** 2;
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return R * c; // distance in km
}


/*
Retrieves and format dataset map points
*/

class MapService{
  async retrieve(dataId, filters){
      const keyword = (filters || '').toLowerCase().trim();
      const datasetId = dataId || 'd_7e1f0da76a744c85e3d3ecc76642dcb5'

      const fetchedText = await fetchFromAPI(datasetId);
      const parsedData = JSON.parse(fetchedText);

      let formattedData = formatData(parsedData);

      // Keyword search logic
      if (keyword) {
          const keywords = keyword.split(/\s+/).filter(Boolean); // split by spaces
          formattedData = formattedData.filter(point => {
            const searchable = [
              point.name,
              point.description,
              point.address,
              point.items
            ]
              .join(' ')
              .toLowerCase();

            // Match if ANY of the keywords exist in searchable text
            return keywords.some(k => searchable.includes(k));
          });
        }
    return formattedData;
}

  // Finds nearest locations to the user based on address
  async nearest(datasetId, address, filters, limit) {
    // if no address, use the normal retrieve function 
    if (!address) return this.retrieve(datasetId, filters)

      // geocode the address keyed in
    const addrFinder = await fetch(
      `https://nominatim.openstreetmap.org/search?q=${encodeURIComponent(
        address
      )}&format=json&limit=1`,
      { headers: { "User-Agent": "Node.js Server" } }
    )

    const data = await addrFinder.json();

    if (!data.length) {
      throw new Error("Address not found");
    }

    const latitude = parseFloat(data[0].lat)
    const longitude = parseFloat(data[0].lon)

    const points = await this.retrieve(datasetId, filters)

    if (!points.length) {
      throw new Error("No locations found")
    }

    // map each location and calc the distance
    const results = points
      .filter((p) => p.location)
      .map((p) => {
        const dist = nearestFinderAlgo([latitude, longitude], p.location)
        return { ...p, distance_km: parseFloat(dist.toFixed(2)) }
      });

    const sorted = results.sort((a, b) => a.distance_km - b.distance_km)
    const limits = Math.max(1, parseInt(limit) || 3)

    return sorted.slice(0, limits)
    }
}
export default new MapService()




