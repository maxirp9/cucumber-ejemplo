import { Given, When, Then, Before } from '@cucumber/cucumber';
import request from 'supertest';
import app from '../../src/app.js';
import assert from 'assert';

let numero;
let response;

Given('que tengo el número {int}', function (n) {
numero = n;
});

When('verifico si es positivo vía API', async function () {
  // Captura explícita de error si el endpoint no existe
  try {
    response = await request(app).get(`/validar-numero?numero=${numero}`);
    if (response.status === 404) {
      throw new Error('El endpoint /validar-numero no existe');
    }
  } catch (err) {
    throw new Error(`Error al llamar al endpoint: ${err.message}`);
  }
});


Then('debo recibir el mensaje {string}', function (msgEsperado) {
  assert.strictEqual(response.body.mensaje, msgEsperado);
});