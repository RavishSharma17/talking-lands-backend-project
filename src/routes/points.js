import { Router } from 'express';
import { celebrate } from 'celebrate';
import * as ctrl from '../controllers/pointController.js';
import { createPoint, updatePoint, idParam, nearQuery } from '../validators/pointSchemas.js';

const r = Router();

r.post('/', celebrate(createPoint), ctrl.createPoint);
r.get('/', ctrl.listPoints);
r.get('/near', celebrate(nearQuery), ctrl.nearPoints);
r.get('/within-polygon/:id', celebrate(idParam), ctrl.pointsWithinPolygon);

r.get('/:id', celebrate(idParam), ctrl.getPoint);
r.patch('/:id', celebrate({ ...idParam, ...updatePoint }), ctrl.updatePoint);
r.delete('/:id', celebrate(idParam), ctrl.deletePoint);

export default r;
// Routes for PointFeature CRUD and geospatial queries