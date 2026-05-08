Feature: ABM de Clientes
  Como administrador
  Quiero poder crear, modificar, eliminar y consultar clientes
  Para gestionar la información correctamente

  # ----------------- CREAR -----------------
  Scenario: Crear un cliente nuevo
    Given no existe un cliente con email "cliente@correo.com"
    When creo un cliente con nombre "Juan Pérez" y email "cliente@correo.com"
    Then debo ver el mensaje de cliente "Cliente creado correctamente"

  # ----------------- MODIFICAR -----------------
  Scenario: Modificar un cliente existente
    Given existe un cliente con email "cliente@correo.com"
    When actualizo el cliente con email "cliente@correo.com" a nombre "Juan Actualizado"
    Then debo ver el mensaje de cliente "Cliente actualizado correctamente"

  # ----------------- ELIMINAR -----------------
  Scenario: Eliminar un cliente existente
    Given existe un cliente con email "cliente@correo.com"
    When elimino el cliente con email "cliente@correo.com"
    Then debo ver el mensaje de cliente "Cliente eliminado correctamente"

  # ----------------- OBTENER CLIENTE -----------------
  Scenario: Obtener un cliente existente
    Given existe un cliente con email "cliente@correo.com"
    When consulto el cliente con email "cliente@correo.com"
    Then debo ver el cliente con nombre "Cliente Inicial" y email "cliente@correo.com"

  # ----------------- OBTENER TODOS LOS CLIENTES -----------------
  Scenario: Obtener todos los clientes
    Given existe un cliente con email "cliente1@correo.com"
    And existe un cliente con email "cliente2@correo.com"
    When consulto todos los clientes
    Then debo ver un array con 2 clientes

# ----------------- CREAR DUPLICADO -----------------
  Scenario: Intentar crear un cliente que ya existe
    Given existe un cliente con email "cliente@correo.com"
    When creo un cliente con nombre "Juan Pérez" y email "cliente@correo.com"
    Then el status debe ser 400
    And debo ver el mensaje de cliente "El cliente ya existe"
