# Reporte de Resultados - Reto Técnico QA Automation

## Portal evaluado
https://www.automationexercise.com/

## Módulo
Login

## Herramientas utilizadas
Cypress, Cucumber, Gherkin, JavaScript y Page Object Model.

## Casos de prueba incluidos

| ID | Escenario | Tipo | Resultado esperado |
|---|---|---|---|
| TC-001 | Login exitoso con credenciales válidas | Happy path | El sistema muestra el usuario autenticado y la opción Logout |
| TC-002 | Login con usuario y contraseña incorrectos | Unhappy path | Se muestra el mensaje "Your email or password is incorrect!" |
| TC-003 | Login con formato de email inválido | Unhappy path | El navegador valida que el email no tiene formato correcto |
| TC-004 | Login con campos vacíos | Unhappy path | El formulario solicita completar campos obligatorios |

## Evidencias
Al ejecutar el proyecto, Cypress genera videos y screenshots en las carpetas correspondientes.

## Comando de ejecución

```bash
npm test
```
