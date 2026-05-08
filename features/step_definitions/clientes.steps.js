import { Given, When, Then, Before } from '@cucumber/cucumber';
import request from 'supertest';
import app from '../../src/app.js';
import assert from 'assert';
import { clientes } from '../../src/app.js';

let response;

Before(() => {
  response = null;
  clientes.length = 0; // vacía el array antes de cada escenario
});

// ==================== GIVEN ====================

Given('no existe un cliente con email {string}', async function (email) {
  await request(app).delete(`/clientes/${email}`);
});

Given('existe un cliente con email {string}', async function (email) {
  await request(app)
    .post('/clientes')
    .send({ nombre: "Cliente Inicial", email });
});

// ==================== WHEN ====================

When('creo un cliente con nombre {string} y email {string}', async function (nombre, email) {
  response = await request(app)
    .post('/clientes')
    .send({ nombre, email });
});

When('actualizo el cliente con email {string} a nombre {string}', async function (email, nuevoNombre) {
  response = await request(app)
    .put(`/clientes/${email}`)
    .send({ nombre: nuevoNombre });
});

When('elimino el cliente con email {string}', async function (email) {
  response = await request(app)
    .delete(`/clientes/${email}`);
});

When('consulto el cliente con email {string}', async function (email) {
  response = await request(app)
    .get(`/clientes/${email}`);
});

When('consulto todos los clientes', async function () {
  response = await request(app)
    .get('/clientes');
});

// ==================== THEN ====================

// Para mensajes de respuesta (CREATE, UPDATE, DELETE)
Then('debo ver el mensaje de cliente {string}', function (mensajeEsperado) {
  assert.strictEqual(response.body.message, mensajeEsperado);
});

// Para GET de un cliente específico
Then('debo ver el cliente con nombre {string} y email {string}', function (nombreEsperado, emailEsperado) {
  assert.strictEqual(response.body.nombre, nombreEsperado);
  assert.strictEqual(response.body.email, emailEsperado);
});

// Para GET de todos los clientes
Then('debo ver un array con {int} clientes', function (cantidadEsperada) {
  assert.strictEqual(Array.isArray(response.body), true);
  assert.strictEqual(response.body.length, cantidadEsperada);
});

Then('el status debe ser {int}', function(statusEsperado) {
  assert.strictEqual(response.status, statusEsperado);
});


