// Função para armazenar o perfil ativo no localStorage
document.addEventListener('DOMContentLoaded', () => {
    const profileItems = document.querySelectorAll('.profile-item a');

    profileItems.forEach(link => {
        link.addEventListener('click', (e) => {
            // Obter a figura (figure) dentro do link
            const figure = link.querySelector('figure');
            
            if (figure) {
                // Extrair nome do figcaption
                const figcaption = figure.querySelector('figcaption');
                const nome = figcaption ? figcaption.textContent : 'Perfil';
                
                // Extrair imagem do img
                const img = figure.querySelector('img');
                const imagem = img ? img.src : '';
                
                // Armazenar no localStorage
                localStorage.setItem('perfilAtivoNome', nome);
                localStorage.setItem('perfilAtivoImagem', imagem);
                
                console.log('Perfil salvo:', { nome, imagem });
            }
        });
    });
});

