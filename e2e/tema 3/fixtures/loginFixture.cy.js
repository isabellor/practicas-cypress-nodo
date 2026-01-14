describe('Validando el login',()=>{
beforeEach(() => {
    cy.visit('https://adopcion-react-typescript-ia-semana.vercel.app')    
  });
    it('Login de usuarios',()=>{

        cy.get('[data-cy="link_login"]').click();
        cy.fixture('usuarios.json').then((usuario)=>{
            cy.get('#email').type(usuario.user1.email);
            cy.get('#password').type(usuario.user1.password);
        })
        
    
        cy.get('[data-cy="login_btn"]').click(); 
        cy.get('[data-cy="profile_link"]').should('be.visible');   
    });
});