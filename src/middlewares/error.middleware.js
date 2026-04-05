const { ZodError } = require('zod');

const errorHandler = (err, req, res, next) => {
  console.error(err);

  if (err instanceof ZodError) {
    return res.status(400).json({
      message: 'Validation failed',
      errors: err.errors.map(e => ({
        field: e.path.join('.'),
        issue: e.message,
      })),
    });
  }

  if (err.status) {
    return res.status(err.status).json({ message: err.message });
  }

  if (err.code === 'P2025') {
    return res.status(404).json({ message: 'Record not found' });
  }

  if (err.code === 'P2002') {
    return res.status(409).json({ message: 'Duplicate entry — already exists' });
  }

  res.status(500).json({ message: 'Internal server error' });
};

module.exports = { errorHandler };