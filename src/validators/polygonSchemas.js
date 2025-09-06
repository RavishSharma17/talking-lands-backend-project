import { Joi, Segments } from 'celebrate';

const ring = Joi.array().items(
  Joi.array().ordered(
    Joi.number().min(-180).max(180).required(), // lng
    Joi.number().min(-90).max(90).required()    // lat
  )
).min(4)
  .custom((value, helpers) => {
    const first = value[0];
    const last = value[value.length - 1];
    if (!first || !last || first[0] !== last[0] || first[1] !== last[1]) {
      return helpers.error('any.invalid', 'Ring must be closed (first coord equals last coord)');
    }
    return value;
  });

export const createPolygon = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().min(1).max(120).required(),
    properties: Joi.object().unknown(true).default({}),
    geometry: Joi.object({
      type: Joi.string().valid('Polygon').default('Polygon'),
      coordinates: Joi.array().items(ring).min(1).required()
    }).required()
  })
};

export const updatePolygon = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().min(1).max(120),
    properties: Joi.object().unknown(true),
    geometry: Joi.object({
      type: Joi.string().valid('Polygon'),
      coordinates: Joi.array().items(ring).min(1)
    })
  }).min(1)
};

export const containsPointQuery = {
  [Segments.QUERY]: Joi.object({
    lng: Joi.number().min(-180).max(180).required(),
    lat: Joi.number().min(-90).max(90).required()
  })
};

export const idParam = {
  [Segments.PARAMS]: Joi.object({ id: Joi.string().hex().length(24).required() })
};

export const bboxQuery = {
  [Segments.QUERY]: Joi.object({
    west: Joi.number().min(-180).max(180).required(),
    south: Joi.number().min(-90).max(90).required(),
    east: Joi.number().min(-180).max(180).required(),
    north: Joi.number().min(-90).max(90).required()
  }).custom((q, helpers) => {
    if (q.west >= q.east || q.south >= q.north) {
      return helpers.error('any.invalid', 'Invalid bbox: west<east and south<north required');
    }
    return q;
  })
};
// Validation schemas for PolygonFeature routes using Joi and Celebrate