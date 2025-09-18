import express from 'express';
import bodyParser from 'body-parser';

const app = express();
app.use(bodyParser.json());

// Usuario de prueba
const usuario = {
  email: "test@correo.com",
  password: "123456"
};

// Endpoint de login
app.post('/login', (req, res) => {
  const { email, password } = req.body;

  if (email === usuario.email && password === usuario.password) {
    return res.json({ message: `Bienvenido ${email}` });
  }

  return res.status(401).json({ message: "Credenciales inválidas" });
});

// Clientes en memoria (simulación DB)
export const clientes = [];

// Crear cliente
app.post('/clientes', (req, res) => {
  const { nombre, email } = req.body;

  if (clientes.find(c => c.email === email)) {
    return res.status(400).json({ message: "El cliente ya existe" });
  }

  clientes.push({ nombre, email });
  return res.json({ message: "Cliente creado correctamente" });
});

// Actualizar cliente
app.put('/clientes/:email', (req, res) => {
  const { email } = req.params;
  const { nombre } = req.body;

  const cliente = clientes.find(c => c.email === email);
  if (!cliente) {
    return res.status(404).json({ message: "Cliente no encontrado" });
  }

  cliente.nombre = nombre;
  return res.json({ message: "Cliente actualizado correctamente" });
});

// Eliminar cliente
app.delete('/clientes/:email', (req, res) => {
  const { email } = req.params;

  const index = clientes.findIndex(c => c.email === email);
  if (index === -1) {
    return res.status(404).json({ message: "Cliente no encontrado" });
  }

  clientes.splice(index, 1);
  return res.json({ message: "Cliente eliminado correctamente" });
});

// GET cliente por email
app.get('/clientes/:email', (req, res) => {
  const cliente = clientes.find(c => c.email === req.params.email);
  if (!cliente) return res.status(404).json({ message: 'Cliente no encontrado' });
  res.json(cliente);
});

// GET todos los clientes
app.get('/clientes', (req, res) => {
  res.json(clientes); // debe ser un array de objetos
});

// Endpoint para validar número positivo vía query
// Ejemplo: /validar-numero?numero=5
app.get('/validar-numero', (req, res) => {
  const numero = parseInt(req.query.numero);
  if (numero > 0) {
    res.json({ mensaje: 'Número válido' });
  } else {
    res.json({ mensaje: 'Número inválido' });
  }
});


export default app;

