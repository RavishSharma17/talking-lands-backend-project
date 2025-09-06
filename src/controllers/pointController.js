import createError from 'http-errors';
import PointFeature from '../models/PointFeature.js';

export const createPoint = async (req, res) => {
  const doc = await PointFeature.create(req.body);
  res.status(201).json(doc);
};

export const listPoints = async (req, res) => {
  const { page = 1, limit = 50, name } = req.query;
  const q = {};
  if (name) q.name = new RegExp(`${name}`, 'i');
  const docs = await PointFeature.find(q)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
  const total = await PointFeature.countDocuments(q);
  res.json({ total, page: Number(page), limit: Number(limit), data: docs });
};

export const getPoint = async (req, res) => {
  const doc = await PointFeature.findById(req.params.id);
  if (!doc) throw createError(404, 'Point not found');
  res.json(doc);
};

export const updatePoint = async (req, res) => {
  const doc = await PointFeature.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doc) throw createError(404, 'Point not found');
  res.json(doc);
};

export const deletePoint = async (req, res) => {
  const doc = await PointFeature.findByIdAndDelete(req.params.id);
  if (!doc) throw createError(404, 'Point not found');
  res.status(204).send();
};

// GET /api/points/near?lng=&lat=&maxDistance=&page=&limit=
export const nearPoints = async (req, res) => {
  const { lng, lat, maxDistance = 2000, page = 1, limit = 50 } = req.query;

  const pipeline = [
    {
      $geoNear: {
        near: { type: 'Point', coordinates: [Number(lng), Number(lat)] },
        distanceField: 'dist',
        spherical: true,
        maxDistance: Number(maxDistance)
      }
    },
    { $skip: (Number(page) - 1) * Number(limit) },
    { $limit: Number(limit) }
  ];

  const data = await PointFeature.aggregate(pipeline);
  res.json({ page: Number(page), limit: Number(limit), data });
};

// GET /api/points/within-polygon/:id
export const pointsWithinPolygon = async (req, res) => {
  const id = req.params.id;
  const polygon = await (await import('../models/PolygonFeature.js')).default.findById(id);
  if (!polygon) throw createError(404, 'Polygon not found');

  const points = await PointFeature.find({
    location: {
      $geoWithin: {
        $geometry: polygon.geometry
      }
    }
  });

  res.json({ count: points.length, data: points });
};
// Controller functions for PointFeature routes
// Includes create, read, update, delete, near, and within-polygon
// Uses Mongoose for database operations and http-errors for error handling