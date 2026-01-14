describe('Validando el formulario',()=>{
    it('valida el formulario',()=>{
        cy.visit('https://ljcl79.github.io/primera-pagina-ia-taller-adl/');
        cy.get('#formulario [name="email"]').type('loriteisabel@gmail.com');
    });
});