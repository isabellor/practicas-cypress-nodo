describe('Validar boton de formulario',()=>{
    it('Valida que el boton ctenga el texto enviar', ()=>{
        cy.visit('https://ljcl79.github.io/primera-pagina-ia-taller-adl/');
        cy.get('[data-cy="boton_enviar"]').should('have.text','Enviar');

    })
})