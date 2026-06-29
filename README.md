# Automation Exercise — Cypress Login Tests

Framework de automatización de pruebas de regresión para el módulo de Login del portal [automationexercise.com](https://www.automationexercise.com), implementado con **Cypress + Cucumber (BDD) + Page Object Model**.

---

## 🛠️ Stack Tecnológico

| Herramienta | Versión | Propósito |
|-------------|---------|-----------|
| Cypress | ^13.17.0 | Framework de testing E2E |
| Cucumber | @badeball/cypress-cucumber-preprocessor | BDD / Gherkin |
| Node.js | 18+ | Runtime |
| multiple-cucumber-html-reporter | ^3.8.0 | Reportes HTML |

---

## 📁 Estructura del Proyecto

```
automationexercise-cypress-login/
├── cypress/
│   ├── e2e/
│   │   ├── features/
│   │   │   └── login.feature          ← Escenarios en Gherkin
│   │   └── step_definitions/
│   │       └── login.steps.js         ← Implementación de pasos
│   ├── pages/
│   │   ├── LoginPage.js               ← POM - página de login
│   │   └── HomePage.js                ← POM - página principal
│   ├── fixtures/
│   │   └── users.json                 ← Datos de prueba
│   ├── support/
│   │   ├── commands.js                ← Custom commands (API helpers)
│   │   ├── e2e.js                     ← Configuración global
│   │   └── generate-report.js         ← Generador de reporte HTML
│   └── reports/                       ← Reportes generados (gitignored)
├── .github/
│   └── workflows/
│       └── cypress.yml                ← CI/CD GitHub Actions
├── .npmrc                             ← Fix registro npm público
├── cypress.config.js                  ← Configuración Cypress
├── package.json
└── README.md
```

---

## ⚙️ Instalación

```bash
# 1. Clonar el repositorio
git clone <URL_REPOSITORIO>
cd automationexercise-cypress-login

# 2. Instalar dependencias
npm install

# 3. Instalar browsers (opcional)
npx cypress install
```
---

## ▶️ Ejecución

```bash
# Modo headless (todos los tests)
npm test

# Solo Chrome headless
npm run test:chrome

# Solo Firefox headless
npm run test:firefox

# Con interfaz visual (modo interactivo)
npm run open

# Solo el feature de login
npm run test:login

# Con cabeza visible para debug
npm run test:headed
```

---

## 📋 Escenarios de Prueba

| # | Escenario | Tag | Resultado esperado |
|---|-----------|-----|--------------------|
| 1 | Login exitoso con credenciales válidas | @happy | Usuario logueado, Logout visible |
| 2 | Login con email y password incorrectos | @unhappy | Mensaje de error visible |
| 3 | Login con formato de email inválido | @unhappy | Validación HTML5 del browser |
| 4 | Login con campos vacíos | @unhappy | Campos requeridos inválidos |
| 5 | Login solo con email (sin password) | @unhappy | Campo password inválido |
| 6 | Login solo con password (sin email) | @unhappy | Campo email inválido |

---

## 🏗️ Decisiones de Diseño

### Page Object Model (POM)
Cada página tiene su propia clase con:
- `elements` → locators centralizados
- Métodos de **acción** → interacciones con la UI
- Métodos de **aserción** → validaciones

### Gestión de Datos de Prueba via API
Para el escenario de login exitoso, el usuario se crea y elimina vía API REST (`/api/createAccount` y `/api/deleteAccount`) antes y después de cada ejecución. Esto garantiza:
- Independencia entre ejecuciones
- No depender de usuarios hardcodeados en el sistema

### Ad Blocking
automationexercise.com tiene anuncios que pueden interferir con los clicks. Se interceptan vía `cy.intercept()` en el `beforeEach` global.

### Manejo de Errores npm E401
El archivo `.npmrc` fuerza el uso del registry público de npm (`https://registry.npmjs.org/`), evitando el error de autenticación cuando existe configuración de registros privados en el sistema.

---

## 📊 Reportes

```bash
# Generar reporte HTML después de ejecutar los tests
npm run report
```

El reporte se genera en `cypress/reports/html/index.html`.

---

## 🔄 CI/CD

El proyecto incluye un pipeline de GitHub Actions (`.github/workflows/cypress.yml`) que se ejecuta automáticamente en cada push a `main` o `develop`.