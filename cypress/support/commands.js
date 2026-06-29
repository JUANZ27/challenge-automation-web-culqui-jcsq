/**
 * Custom Commands — Cypress
 */

Cypress.Commands.add('safeClick', { prevSubject: 'element' }, (subject) => {
  cy.wrap(subject)
    .scrollIntoView()
    .should('be.visible')
    .click({ force: true });
});

/**
 * createTestUser — crea un usuario de prueba via API REST
 *
 * Códigos de respuesta posibles de automationexercise.com:
 *  200 = deprecated success code
 *  201 = usuario creado correctamente (código correcto REST)
 *  400 = usuario ya existe
 */
Cypress.Commands.add('createTestUser', (user) => {
  cy.request({
    method: 'POST',
    url: 'https://automationexercise.com/api/createAccount',
    form: true,
    failOnStatusCode: false,
    body: {
      name:          user.name,
      email:         user.email,
      password:      user.password,
      title:         'Mr',
      birth_date:    '10',
      birth_month:   '5',
      birth_year:    '1995',
      firstname:     'Juan',
      lastname:      'Salazar',
      company:       'QA Automation',
      address1:      'Av Test 123',
      address2:      'Dept 101',
      country:       'United States',
      zipcode:       '10001',
      state:         'Lima',
      city:          'Lima',
      mobile_number: '999999999'
    }
  }).then((response) => {
    expect([200, 201]).to.include(response.status);

    // Parsear responseCode de forma segura (JSON o texto plano)
    let responseCode;
    if (typeof response.body === 'object' && response.body !== null) {
      responseCode = response.body.responseCode
                  || response.body.responsecode;
    } else {
      const match = String(response.body).match(/"responseCode"\s*:\s*(\d+)/);
      responseCode = match ? parseInt(match[1]) : null;
    }

    cy.log(`createTestUser responseCode: ${responseCode}`);

    // 200/201 = creado, 400 = ya existe — todos aceptables
    if (responseCode !== null) {
      expect([200, 201, 400]).to.include(responseCode);
    }
  });
});

/**
 * deleteTestUser — elimina un usuario de prueba via API REST
 */
Cypress.Commands.add('deleteTestUser', (user) => {
  cy.request({
    method: 'DELETE',
    url: 'https://automationexercise.com/api/deleteAccount',
    form: true,
    failOnStatusCode: false,
    body: {
      email:    user.email,
      password: user.password
    }
  }).then((response) => {
    expect([200, 201, 404]).to.include(response.status);
    cy.log(`deleteTestUser status: ${response.status}`);
  });
});
