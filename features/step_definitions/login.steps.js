import { Given, When, Then, Before } from '@cucumber/cucumber';
import request from 'supertest';
import app from '../../src/app.js';
import assert from 'assert';

let response;

Before(() => {
  response = null;
});

Given('existe un usuario registrado', function () {
  // En este ejemplo el usuario ya está en memoria en app.js
});

When('intento loguearme con email {string} y contraseña {string}', async function (email, password) {
  response = await request(app)
    .post('/login')
    .send({ email, password });
});

Then('debo ver el mensaje de login {string}', function (mensajeEsperado) {
  assert.strictEqual(response.body.message, mensajeEsperado);
});
