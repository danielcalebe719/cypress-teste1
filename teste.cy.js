describe('testes funcionais', () => { 
  beforeEach(() => {
    cy.visit('/');
  });

  it('Teste 1: Verificar Carregamento Inicial', () => {
    cy.get('#nome').should('be.visible');
    cy.get('#email').should('be.visible');
    cy.get('#senha').should('be.visible');
    cy.get('#btnCadastrar').should('be.visible');
  });

  it('Teste 2: Validação de campos obrigatórios', () => {
    cy.get('#btnCadastrar').click();
    cy.contains('Por favor, preencha todos os campos.');
  });
 
  
  it('Teste 3: Cadastro Bem-Sucedido', () => {  
    cy.get('#nome').type('Daniel Calebe');
    cy.get('#email').type('danielcalebe@gmail.com');
    cy.get('#senha').type('12345678');
    cy.get('#btnCadastrar').click();
  
    cy.get('#user-list').should('be.visible');
    cy.contains('Daniel Calebe (danielcalebe@gmail.com)');

  });
  

    it('Teste 4: Evitar cadastros duplicados', () => {  
    cy.get('#nome').type('Daniel Calebe');
    cy.get('#email').type('danielcalebe@gmail.com');
    cy.get('#senha').type('12345678');
    cy.get('#btnCadastrar').click();
    
    cy.get('#nome').type('Daniel Calebe');
    cy.get('#email').type('danielcalebe@gmail.com');
    cy.get('#senha').type('12345678');
    cy.get('#btnCadastrar').click();

        cy.on('window:alert', (alertText) => {
      expect(alertText).to.equal('Usuário já cadastrado!');
   
    });

  
  });
      it('Passo 5', () => {  
    cy.get('#nome').type('Daniel Calebe');
    cy.get('#email').type('danielcalebe@gmail.com');
    cy.get('#senha').type('12345678');
    cy.get('#btnCadastrar').click();
    
    cy.get('#nome').type('Daniel Calebe');
    cy.get('#email').type('danielcalebe@gmail.com');
    cy.get('#senha').type('12345678');
    cy.get('#btnCadastrar').click();
   
    cy.get('#clear-list').click();
    cy.get('#user-list').should('not.be.visible');
  });

  });