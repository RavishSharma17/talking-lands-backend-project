import createError from 'http-errors';
import PolygonFeature from '../models/PolygonFeature.js';

export const createPolygon = async (req, res) => {
  const doc = await PolygonFeature.create(req.body);
  res.status(201).json(doc);
};

export const listPolygons = async (req, res) => {
  const { page = 1, limit = 50, name } = req.query;
  const q = {};
  if (name) q.name = new RegExp(`${name}`, 'i');
  const docs = await PolygonFeature.find(q)
    .skip((page - 1) * limit)
    .limit(Number(limit))
    .sort({ createdAt: -1 });
  const total = await PolygonFeature.countDocuments(q);
  res.json({ total, page: Number(page), limit: Number(limit), data: docs });
};

export const getPolygon = async (req, res) => {
  const doc = await PolygonFeature.findById(req.params.id);
  if (!doc) throw createError(404, 'Polygon not found');
  res.json(doc);
};

export const updatePolygon = async (req, res) => {
  const doc = await PolygonFeature.findByIdAndUpdate(req.params.id, req.body, { new: true });
  if (!doc) throw createError(404, 'Polygon not found');
  res.json(doc);
};

export const deletePolygon = async (req, res) => {
  const doc = await PolygonFeature.findByIdAndDelete(req.params.id);
  if (!doc) throw createError(404, 'Polygon not found');
  res.status(204).send();
};

// GET /api/polygons/contains-point?lng=&lat=
export const polygonsContainingPoint = async (req, res) => {
  const { lng, lat } = req.query;
  const pt = { type: 'Point', coordinates: [Number(lng), Number(lat)] };

  const polys = await PolygonFeature.find({
    geometry: {
      $geoIntersects: { $geometry: pt }
    }
  });

  res.json({ count: polys.length, data: polys });
};

// GET /api/polygons/intersects/:id  => polygons that intersect a given polygon
export const polygonsIntersectingPolygon = async (req, res) => {
  const poly = await PolygonFeature.findById(req.params.id);
  if (!poly) throw createError(404, 'Polygon not found');

  const others = await PolygonFeature.find({
    _id: { $ne: poly._id },
    geometry: {
      $geoIntersects: { $geometry: poly.geometry }
    }
  });

  res.json({ count: others.length, data: others });
};

// GET /api/polygons/within-bbox?west=&south=&east=&north=
export const polygonsWithinBBox = async (req, res) => {
  const { west, south, east, north } = req.query;
  const bbox = [[Number(west), Number(south)], [Number(east), Number(north)]];

  const boxes = await PolygonFeature.find({
    geometry: {
      $geoWithin: {
        $box: bbox
      }
    }
  });

  res.json({ count: boxes.length, data: boxes });
};
// Controller functions for PolygonFeature routes