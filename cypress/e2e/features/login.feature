Feature: Login de usuario en Automation Exercise

  Como usuario del portal Automation Exercise
  Quiero iniciar sesión con mis credenciales
  Para acceder correctamente a mi cuenta

  Background:
    Given que ingreso al portal Automation Exercise
    And navego a la opción Signup Login

  @login @happy
  Scenario: Login exitoso con credenciales válidas
    When ingreso un email y password válidos
    Then debo visualizar que el usuario inició sesión correctamente
    And debo visualizar el enlace de Logout

  @login @unhappy
  Scenario: Login con usuario y contraseña incorrectos
    When ingreso un email y password incorrectos
    Then debo visualizar el mensaje de error de credenciales incorrectas

  @login @unhappy
  Scenario: Login con formato de email inválido
    When ingreso un email con formato inválido y una contraseña
    Then el navegador debe mostrar validación de formato de email

  @login @unhappy
  Scenario: Login con campos vacíos
    When intento iniciar sesión sin completar email ni password
    Then el formulario debe solicitar completar los campos obligatorios

  @login @unhappy
  Scenario: Login solo con email sin contraseña
    When ingreso solo el email sin contraseña
    Then el formulario debe solicitar completar el campo password

  @login @unhappy
  Scenario: Login solo con contraseña sin email
    When ingreso solo la contraseña sin email
    Then el formulario debe solicitar completar el campo email
