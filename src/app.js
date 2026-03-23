const express = require('express');
const swaggerUi = require('swagger-ui-express');
const festivoRoutes = require('./routes/festivoRoutes');
const swaggerDocument = require('./docs/swagger.json');

const app = express();

app.use(express.json());
app.get('/', (req, res) => {
  res.redirect('/api-docs');
});
app.use('/api-docs', swaggerUi.serve, swaggerUi.setup(swaggerDocument));
app.use('/api/festivos', festivoRoutes);

app.use((req, res, next) => {
  const error = new Error('Recurso no encontrado');
  error.statusCode = 404;
  next(error);
});

app.use((error, req, res, next) => {
  const status = error.statusCode || 500;
  res.status(status).json({
    mensaje: error.message || 'Error interno del servidor',
  });
});

module.exports = app;
