describe('Validando el formulario',()=>{
    it('Validar si está la caja de mensaje',()=>{
        cy.visit('https://ljcl79.github.io/primera-pagina-ia-taller-adl/');
        cy.get('#message')
    })
})