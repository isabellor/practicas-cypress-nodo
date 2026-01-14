describe('mi primer test', ()=>{
    it('Muestra los textos requeridos', ()=>{
         cy.visit('https://ljcl79.github.io/primera-pagina-ia-taller-adl/');
        const ciudades = ['Santiago', 'Machu pichu', 'Foz do Iguaçu', 'Guatapé', 'Páramos de Mérida', 'Salar de Uyuni', 'Los Roques', 'Tenochtitlan', 'Punta del Este']
        ciudades.forEach(ciudad=>
            
 cy.contains(ciudad));
    });
    });