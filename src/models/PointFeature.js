import mongoose from 'mongoose';

const PointFeatureSchema = new mongoose.Schema(
  {
    name: { type: String, required: true, trim: true, index: true },
    properties: { type: Object, default: {} },
    // GeoJSON Point: coordinates [lng, lat]
    location: {
      type: { type: String, enum: ['Point'], required: true, default: 'Point' },
      coordinates: {
        type: [Number],
        required: true,
        validate: {
          validator: (v) => Array.isArray(v) && v.length === 2 && v[0] >= -180 && v[0] <= 180 && v[1] >= -90 && v[1] <= 90,
          message: 'coordinates must be [lng, lat] within valid ranges'
        }
      }
    }
  },
  { timestamps: true }
);

// 2dsphere index for geospatial queries
PointFeatureSchema.index({ location: '2dsphere' });

export default mongoose.model('PointFeature', PointFeatureSchema);
// Model for a GeoJSON Point Feature with properties and geospatial indexing