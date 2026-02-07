describe('Dashboard E2E', () => {
  it('should show loading then metrics', () => {
    cy.visit('/');
    cy.contains('Loading metrics...').should('exist');
    cy.contains('CPU: 30%').should('exist');
    cy.contains('RAM: 40%').should('exist');
  });

  it('should handle API error', () => {
    cy.intercept('/api/metrics', { statusCode: 500 });
    cy.visit('/');
    cy.contains('Error: Internal Server Error').should('exist');
  });

  it('should handle slow network / skeleton screen', () => {
    cy.intercept('/api/metrics', (req) => {
      return new Promise((resolve) =>
        setTimeout(() => resolve(req.reply({
          statusCode: 200,
          body: [{ cpu: 10, memory: 20, disk: 30, timestamp: Date.now() }]
        })), 3000) // 3 секунды задержка
      );
    });
    cy.visit('/');
    cy.contains('Loading metrics...').should('exist');
    cy.contains('CPU: 10%').should('exist');
  });
});
