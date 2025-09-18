Feature: Validar números positivos via API
    Como usuario de la API
    Quiero verificar si un número es positivo
    Para validar la entrada correctamente
    
    Scenario: Número positivo
        Given que tengo el número 5
        When verifico si es positivo vía API
        Then debo recibir el mensaje "Número válido"

    Scenario: Número negativo
        Given que tengo el número -3
        When verifico si es positivo vía API
        Then debo recibir el mensaje "Número inválido"

    Scenario: Número cero
        Given que tengo el número 0
        When verifico si es positivo vía API
        Then debo recibir el mensaje "Número Cero"