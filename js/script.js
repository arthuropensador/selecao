document.addEventListener('DOMContentLoaded', () => {
    const formApoio = document.getElementById('form-apoio');
    const feedbackText = document.getElementById('js-feedback');

    formApoio.addEventListener('submit', (e) => {
        e.preventDefault(); 

        const nome = document.getElementById('nome').value;

        // Revela de forma limpa a caixa de aviso de sucesso na tela
        feedbackText.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso para os telões da Seleção. 🇧🇷`;
        feedbackText.className = 'success-message';

        formApoio.reset(); 
    });
});