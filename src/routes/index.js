import { Router } from 'express';
import points from './points.js';
import polygons from './polygons.js';
import { errors } from 'celebrate';

const r = Router();

r.use('/points', points);
r.use('/polygons', polygons);

// Celebrate error handler scoped to /api
r.use(errors());

export default r;
// Main router combining point and polygon routes under /api