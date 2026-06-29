import './commands';

/**
 * Antes de cada test:
 * - Limpiar cookies y localStorage para evitar sesiones previas
 * - Interceptar anuncios/overlays comunes de automationexercise.com
 */
beforeEach(() => {
  cy.clearCookies();
  cy.clearLocalStorage();

  // Interceptar scripts de ads para evitar interferencia con los tests
  cy.intercept('GET', '**/googlesyndication**', { statusCode: 204 }).as('adBlock');
  cy.intercept('GET', '**/doubleclick**', { statusCode: 204 }).as('adBlock2');
});
