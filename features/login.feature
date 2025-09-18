Feature: Login de usuario
  Como usuario registrado
  Quiero poder iniciar sesión
  Para acceder a mis recursos personales

  Scenario: Login exitoso con credenciales válidas
    Given existe un usuario registrado
    When intento loguearme con email "test@correo.com" y contraseña "123456"
    Then debo ver el mensaje de login "Bienvenido test@correo.com"

  Scenario: Login fallido con credenciales inválidas
    Given existe un usuario registrado
    When intento loguearme con email "test@correo.com" y contraseña "wrongpass"
    Then debo ver el mensaje de login "Credenciales inválidas"
