import mongoose from 'mongoose';

const PolygonFeatureSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    properties: { type: Object, default: {} },
    // GeoJSON Polygon: array of LinearRings: [[[lng,lat], ...]]
    geometry: {
      type: { type: String, enum: ['Polygon'], required: true, default: 'Polygon' },
      coordinates: {
        type: [[[Number]]], // array of rings, each ring array of [lng, lat]
        required: true,
        validate: {
          validator: (poly) => {
            if (!Array.isArray(poly) || poly.length === 0) return false;
            // Each ring must have at least 4 positions and be closed (first==last)
            return poly.every(ring => Array.isArray(ring) && ring.length >= 4 &&
              ring[0][0] === ring[ring.length - 1][0] &&
              ring[0][1] === ring[ring.length - 1][1]);
          },
          message: 'Each polygon ring must have ≥ 4 points and be closed (first and last coordinate equal)'
        }
      }
    }
  },
  { timestamps: true }
);

// 2dsphere index enables $geoIntersects / $geoWithin
PolygonFeatureSchema.index({ geometry: '2dsphere' });

export default mongoose.model('PolygonFeature', PolygonFeatureSchema);
// Model for a GeoJSON Polygon Feature with properties and geospatial indexing