/**
 * HomePage — Page Object Model
 * URL: https://www.automationexercise.com
 *
 * Estructura:
 *  - elements: locators centralizados
 *  - Actions: métodos de interacción
 *  - Assertions: métodos de validación
 */
class HomePage {
  // ── Locators ──────────────────────────────────────────────────────────────
  elements = {
    logo:              () => cy.get('img[alt="Website for automation practice"]'),
    signupLoginLink:   () => cy.contains('a', 'Signup / Login'),
    loggedInAsLabel:   () => cy.contains('a', 'Logged in as'),
    deleteAccountLink: () => cy.contains('a', 'Delete Account'),
    logoutLink:        () => cy.contains('a', 'Logout'),
    navbar:            () => cy.get('#header .nav')
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  /**
   * Navega a la home page y valida que el logo es visible
   */
  visit() {
    cy.visit('/');
    this.elements.logo().should('be.visible');
  }

  /**
   * Navega a la página de Signup / Login
   */
  goToSignupLogin() {
    this.elements.signupLoginLink().safeClick();
  }

  /**
   * Hace logout si el link está visible en el navbar
   */
  logoutIfVisible() {
    cy.get('body').then(($body) => {
      if ($body.text().includes('Logout')) {
        this.elements.logoutLink().click({ force: true });
      }
    });
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  /**
   * Valida que el usuario está logueado y el nombre es visible
   */
  validateLoggedIn() {
    this.elements.loggedInAsLabel().should('be.visible');
  }

  /**
   * Valida que el enlace de Logout está visible (sesión activa)
   */
  validateLogoutVisible() {
    this.elements.logoutLink().should('be.visible');
  }

  /**
   * Valida que el usuario NO está logueado
   */
  validateNotLoggedIn() {
    this.elements.loggedInAsLabel().should('not.exist');
    this.elements.signupLoginLink().should('be.visible');
  }
}

export default new HomePage();
