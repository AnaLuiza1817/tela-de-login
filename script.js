document.addEventListener('DOMContentLoaded', function() {
    
    const form = document.querySelector('form');
    
    if (form) {
        form.addEventListener('submit', function(event) {
            event.preventDefault(); 
            
            const email = document.getElementById('emailInput').value.trim();
            const senha = document.getElementById('passwordInput').value.trim();
            if (email === "" || senha === "") {
                alert("Por favor, preencha os campos de e-mail e senha.\n(Simulação - apenas front-end estático)");
            } else {
                alert(`Login simulado bem-sucedido!\nBem-vindo(a): ${email}\n(A tela é apenas estática - sem backend).`);
            }
        });
    }
    
    // === LINK "ESQUECI MINHA SENHA" ===
    const forgotLink = document.getElementById('forgotPasswordLink');
    
    if (forgotLink) {
        forgotLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert(" Link ilustrativo: 'Esqueci minha senha' — em um sistema real, você receberia instruções por e-mail.\n(Ambiente estático com Bootstrap)");
        });
    }
    const createLink = document.getElementById('createAccountLink');
    
    if (createLink) {
        createLink.addEventListener('click', function(e) {
            e.preventDefault();
            alert("📝 'Criar nova conta' — fluxo de registro demonstrativo.\nEsta é uma interface visual estática, sem backend.");
        });
    }
    
});