const reporter = require('multiple-cucumber-html-reporter');

reporter.generate({
  jsonDir: 'cypress/reports/cucumber-json/',
  reportPath: 'cypress/reports/html/',
  metadata: {
    browser: { name: 'chrome', version: '120' },
    device: 'Local',
    platform: { name: 'Windows', version: '10' }
  },
  customData: {
    title: 'Reporte de Ejecución',
    data: [
      { label: 'Proyecto', value: 'Automation Exercise - Login' },
      { label: 'Framework', value: 'Cypress + Cucumber + POM' },
      { label: 'URL', value: 'https://www.automationexercise.com' }
    ]
  }
});
