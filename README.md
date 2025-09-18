# Ejemplo de BDD con Cucumber.js y Express

Este proyecto muestra cómo aplicar **Desarrollo Guiado por Comportamiento (BDD)** en Node.js utilizando:

- [Express](https://expressjs.com/) → API REST
- [Cucumber.js](https://github.com/cucumber/cucumber-js) → Framework BDD
- [Supertest](https://github.com/ladjs/supertest) → Testing de la API

El ejemplo implementa un **login de usuario** con un escenario exitoso y uno fallido.

---

## Instalación

1. Clonar este repositorio o crear la carpeta del proyecto:
   ```bash
   git clone https://github.com/usuario/bdd-login-node.git
   cd bdd-login-node


2. Instalar dependencias
    npm install

3. Ejecutar Servidor
    npm start

Prueba del endpoint:
    curl -X POST http://localhost:3000/login \
        -H "Content-Type: application/json" \
        -d '{"email":"test@correo.com","password":"123456"}'

4. Ejecutar test
    npm test

# cucumber-ejemplo
