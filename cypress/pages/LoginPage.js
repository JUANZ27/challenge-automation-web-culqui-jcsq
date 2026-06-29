/**
 * LoginPage — Page Object Model
 * URL: https://www.automationexercise.com/login
 *
 * Estructura:
 *  - elements: locators centralizados
 *  - Actions: métodos de interacción
 *  - Assertions: métodos de validación
 */
class LoginPage {
  // ── Locators ──────────────────────────────────────────────────────────────
  elements = {
    loginTitle:    () => cy.contains('h2', 'Login to your account'),
    emailInput:    () => cy.get('[data-qa="login-email"]'),
    passwordInput: () => cy.get('[data-qa="login-password"]'),
    loginButton:   () => cy.get('[data-qa="login-button"]'),
    errorMessage:  () => cy.contains('p', 'Your email or password is incorrect!')
  };

  // ── Actions ───────────────────────────────────────────────────────────────

  /**
   * Realiza el login con email y password dados
   */
  login(email, password) {
    this.elements.emailInput().clear().type(email);
    this.elements.passwordInput().clear().type(password, { log: false });
    this.elements.loginButton().safeClick();
  }

  /**
   * Ingresa solo el email sin password
   */
  loginWithEmailOnly(email) {
    this.elements.emailInput().clear().type(email);
    this.elements.loginButton().safeClick();
  }

  /**
   * Ingresa solo el password sin email
   */
  loginWithPasswordOnly(password) {
    this.elements.passwordInput().clear().type(password, { log: false });
    this.elements.loginButton().safeClick();
  }

  /**
   * Intenta hacer login sin completar ningún campo
   */
  loginWithEmptyFields() {
    this.elements.emailInput().clear();
    this.elements.passwordInput().clear();
    this.elements.loginButton().safeClick();
  }

  // ── Assertions ────────────────────────────────────────────────────────────

  /**
   * Valida que el formulario de login es visible
   */
  validateLoginForm() {
    this.elements.loginTitle().should('be.visible');
    this.elements.emailInput().should('be.visible');
    this.elements.passwordInput().should('be.visible');
    this.elements.loginButton().should('be.visible');
  }

  /**
   * Valida mensaje de credenciales incorrectas
   */
  validateIncorrectCredentialsMessage() {
    this.elements.errorMessage()
      .should('be.visible')
      .and('contain.text', 'Your email or password is incorrect!');
  }

  /**
   * Valida validación HTML5 nativa de formato email
   */
  validateHtml5EmailValidation() {
    this.elements.emailInput().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
      expect($input[0].validationMessage).to.not.be.empty;
    });
  }

  /**
   * Valida que el campo email es requerido (vacío)
   */
  validateEmailRequired() {
    this.elements.emailInput().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
      expect($input[0].validity.valueMissing).to.eq(true);
    });
  }

  /**
   * Valida que el campo password es requerido (vacío)
   */
  validatePasswordRequired() {
    this.elements.passwordInput().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
      expect($input[0].validity.valueMissing).to.eq(true);
    });
  }

  /**
   * Valida campos requeridos (email y password vacíos)
   */
  validateRequiredFields() {
    this.elements.emailInput().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
    });
    this.elements.passwordInput().then(($input) => {
      expect($input[0].checkValidity()).to.eq(false);
    });
  }
}

export default new LoginPage();
