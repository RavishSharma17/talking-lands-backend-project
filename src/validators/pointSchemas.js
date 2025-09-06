import { Joi, Segments } from 'celebrate';

export const createPoint = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().min(1).max(120).required(),
    properties: Joi.object().unknown(true).default({}),
    location: Joi.object({
      type: Joi.string().valid('Point').default('Point'),
      coordinates: Joi.array()
        .ordered(
          Joi.number().min(-180).max(180).required(), // lng
          Joi.number().min(-90).max(90).required()    // lat
        )
        .length(2)
        .required()
    }).required()
  })
};

export const updatePoint = {
  [Segments.BODY]: Joi.object({
    name: Joi.string().trim().min(1).max(120),
    properties: Joi.object().unknown(true),
    location: Joi.object({
      type: Joi.string().valid('Point'),
      coordinates: Joi.array()
        .ordered(Joi.number().min(-180).max(180), Joi.number().min(-90).max(90))
        .length(2)
    })
  }).min(1)
};

export const nearQuery = {
  [Segments.QUERY]: Joi.object({
    lng: Joi.number().min(-180).max(180).required(),
    lat: Joi.number().min(-90).max(90).required(),
    maxDistance: Joi.number().integer().positive().default(2000), // meters
    limit: Joi.number().integer().min(1).max(200).default(50),
    page: Joi.number().integer().min(1).default(1)
  })
};

export const idParam = {
  [Segments.PARAMS]: Joi.object({ id: Joi.string().hex().length(24).required() })
};
// Validation schemas for PointFeature routes using Joi and Celebrate