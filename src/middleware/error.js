import { isCelebrateError } from 'celebrate';

export default function errorHandler(err, _req, res, _next) {
  // Joi/Celebrate validation errors
  if (isCelebrateError(err)) {
    const details = {};
    for (const [segment, error] of err.details.entries()) {
      details[segment] = error.details.map(d => d.message);
    }
    return res.status(400).json({ error: 'ValidationError', details });
  }

  const status = err.status || err.statusCode || 500;
  const message = err.expose ? err.message : (err.message || 'Internal Server Error');
  res.status(status).json({ error: message });
}
