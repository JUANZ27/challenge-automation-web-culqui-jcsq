import { Given, When, Then, After } from '@badeball/cypress-cucumber-preprocessor';
import HomePage from '../../pages/HomePage';
import LoginPage from '../../pages/LoginPage';

// ── Hooks ─────────────────────────────────────────────────────────────────

/**
 * Después del escenario de happy path: eliminar el usuario de prueba
 * para dejar el ambiente limpio
 */
After({ tags: '@happy' }, () => {
  cy.fixture('users').then(({ validUser }) => {
    cy.deleteTestUser(validUser);
  });
});

// ── Given ─────────────────────────────────────────────────────────────────

Given('que ingreso al portal Automation Exercise', () => {
  HomePage.visit();
});

Given('navego a la opción Signup Login', () => {
  HomePage.goToSignupLogin();
  LoginPage.validateLoginForm();
});

// ── When ──────────────────────────────────────────────────────────────────

When('ingreso un email y password válidos', () => {
  cy.fixture('users').then(({ validUser }) => {
    // Eliminar si existe y luego crear usuario fresco
    cy.deleteTestUser(validUser);
    cy.createTestUser(validUser);
    LoginPage.login(validUser.email, validUser.password);
  });
});

When('ingreso un email y password incorrectos', () => {
  cy.fixture('users').then(({ invalidUser }) => {
    LoginPage.login(invalidUser.email, invalidUser.password);
  });
});

When('ingreso un email con formato inválido y una contraseña', () => {
  cy.fixture('users').then(({ invalidEmail }) => {
    LoginPage.login(invalidEmail.email, invalidEmail.password);
  });
});

When('intento iniciar sesión sin completar email ni password', () => {
  LoginPage.loginWithEmptyFields();
});

When('ingreso solo el email sin contraseña', () => {
  cy.fixture('users').then(({ validUser }) => {
    LoginPage.loginWithEmailOnly(validUser.email);
  });
});

When('ingreso solo la contraseña sin email', () => {
  cy.fixture('users').then(({ validUser }) => {
    LoginPage.loginWithPasswordOnly(validUser.password);
  });
});

// ── Then ──────────────────────────────────────────────────────────────────

Then('debo visualizar que el usuario inició sesión correctamente', () => {
  HomePage.validateLoggedIn();
});

Then('debo visualizar el enlace de Logout', () => {
  HomePage.validateLogoutVisible();
});

Then('debo visualizar el mensaje de error de credenciales incorrectas', () => {
  LoginPage.validateIncorrectCredentialsMessage();
});

Then('el navegador debe mostrar validación de formato de email', () => {
  LoginPage.validateHtml5EmailValidation();
});

Then('el formulario debe solicitar completar los campos obligatorios', () => {
  LoginPage.validateRequiredFields();
});

Then('el formulario debe solicitar completar el campo password', () => {
  LoginPage.validatePasswordRequired();
});

Then('el formulario debe solicitar completar el campo email', () => {
  LoginPage.validateEmailRequired();
});
