// 1. Efeito de Alternar Tema (Dark Mode / Light Mode)
const themeToggle = document.getElementById('theme-toggle');
const icon = themeToggle.querySelector('i');

themeToggle.addEventListener('click', () => {
    const currentTheme = document.documentElement.getAttribute('data-theme');
    
    if (currentTheme === 'dark') {
        document.documentElement.removeAttribute('data-theme');
        icon.className = 'fa-solid fa-moon'; // Ícone de lua para voltar ao dark
    } else {
        document.documentElement.setAttribute('data-theme', 'dark');
        icon.className = 'fa-solid fa-sun'; // Ícone de sol para voltar ao light
    }
});

// 2. Validação básica e envio simulado do Formulário de Contato
const contactForm = document.getElementById('contact-form');

contactForm.addEventListener('submit', (event) => {
    event.preventDefault(); // Impede a página de recarregar
    
    // Captura os dados (Simulação)
    const nome = contactForm.querySelector('input[type="text"]').value;
    
    // Exibe um feedback amigável para o usuário
    alert(`Obrigado pelo contato, ${nome}! Sua mensagem sobre agro sustentável foi recebida com sucesso (Simulação).`);
    
    // Limpa o formulário
    contactForm.reset();
});
