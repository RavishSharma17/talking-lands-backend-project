import { Router } from 'express';
import { celebrate } from 'celebrate';
import * as ctrl from '../controllers/polygonController.js';
import {
  createPolygon,
  updatePolygon,
  idParam,
  containsPointQuery,
  bboxQuery
} from '../validators/polygonSchemas.js';

const r = Router();

r.post('/', celebrate(createPolygon), ctrl.createPolygon);
r.get('/', ctrl.listPolygons);
r.get('/contains-point', celebrate(containsPointQuery), ctrl.polygonsContainingPoint);
r.get('/intersects/:id', celebrate(idParam), ctrl.polygonsIntersectingPolygon);
r.get('/within-bbox', celebrate(bboxQuery), ctrl.polygonsWithinBBox);

r.get('/:id', celebrate(idParam), ctrl.getPolygon);
r.patch('/:id', celebrate({ ...idParam, ...updatePolygon }), ctrl.updatePolygon);
r.delete('/:id', celebrate(idParam), ctrl.deletePolygon);

export default r;
// Routes for PolygonFeature CRUD and geospatial queries