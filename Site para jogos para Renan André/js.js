// ========== MENU TOGGLE (Mobile) ==========
const menuToggle = document.getElementById('menuToggle');
const nav = document.querySelector('.nav');

menuToggle.addEventListener('click', () => {
    nav.classList.toggle('active');
});

// Fechar menu ao clicar em um link
document.querySelectorAll('.nav-link').forEach(link => {
    link.addEventListener('click', () => {
        nav.classList.remove('active');
    });
});

// ========== SUAVIZAR NAVEGAÇÃO ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const targetId = this.getAttribute('href');
        const targetElement = document.querySelector(targetId);
        
        if (targetElement) {
            targetElement.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== FORM CONTATO ==========
const contatoForm = document.getElementById('contatoForm');

contatoForm.addEventListener('submit', function(e) {
    e.preventDefault();
    
    const nome = document.getElementById('nome').value;
    const email = document.getElementById('email').value;
    const mensagem = document.getElementById('mensagem').value;
    
    // Validação básica
    if (!nome || !email || !mensagem) {
        alert('Por favor, preencha todos os campos!');
        return;
    }
    
    // Simulação de envio
    console.log('Mensagem enviada:', { nome, email, mensagem });
    
    // Feedback visual
    const botao = contatoForm.querySelector('button');
    const textoOriginal = botao.textContent;
    
    botao.innerHTML = '<span>✓ Mensagem Enviada!</span>';
    botao.style.background = 'linear-gradient(135deg, #10b981, #06b6d4)';
    
    // Resetar formulário
    contatoForm.reset();
    
    // Restaurar botão após 3 segundos
    setTimeout(() => {
        botao.innerHTML = '<span>📤 ENVIAR MENSAGEM</span>';
        botao.style.background = '';
    }, 3000);
});

// ========== EFEITO DE SCROLL REVEAL ==========
const revealElements = () => {
    const elements = document.querySelectorAll('.sobre-card, .skill-card, .projeto-card, .info-item, .stat-box');
    
    elements.forEach(element => {
        const elementTop = element.getBoundingClientRect().top;
        const elementBottom = element.getBoundingClientRect().bottom;
        
        if (elementTop < window.innerHeight && elementBottom > 0) {
            element.style.opacity = '1';
            element.style.animation = 'fadeInUp 0.6s ease forwards';
        }
    });
};

// Adicionar keyframe para animação
const style = document.createElement('style');
style.textContent = `
    @keyframes fadeInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
    
    .sobre-card, .skill-card, .projeto-card, .info-item, .stat-box {
        opacity: 0;
    }
`;
document.head.appendChild(style);

// Executar reveal ao carregar e fazer scroll
window.addEventListener('load', revealElements);
window.addEventListener('scroll', revealElements);

// ========== EFFECT DE HOVER NOS BOTÕES ==========
const buttons = document.querySelectorAll('.btn');

buttons.forEach(button => {
    button.addEventListener('mouseenter', function(e) {
        const x = e.clientX - e.target.getBoundingClientRect().left;
        const y = e.clientY - e.target.getBoundingClientRect().top;
        
        const ripple = document.createElement('span');
        ripple.style.left = x + 'px';
        ripple.style.top = y + 'px';
        ripple.style.position = 'absolute';
        ripple.style.width = '20px';
        ripple.style.height = '20px';
        ripple.style.borderRadius = '50%';
        ripple.style.background = 'rgba(255, 255, 255, 0.3)';
        ripple.style.animation = 'ripple 0.6s ease-out';
        ripple.style.pointerEvents = 'none';
        
        button.style.position = 'relative';
        button.style.overflow = 'hidden';
        button.appendChild(ripple);
        
        setTimeout(() => ripple.remove(), 600);
    });
});

// ========== ANIMAÇÃO DO SCROLL NAVBAR ==========
let lastScrollTop = 0;
const header = document.querySelector('header');

window.addEventListener('scroll', () => {
    const scrollTop = window.pageYOffset || document.documentElement.scrollTop;
    
    if (scrollTop > lastScrollTop && scrollTop > 100) {
        // Scroll para baixo - esconder navbar
        header.style.transform = 'translateY(-100%)';
        header.style.transition = 'transform 0.3s ease';
    } else {
        // Scroll para cima - mostrar navbar
        header.style.transform = 'translateY(0)';
    }
    
    lastScrollTop = scrollTop <= 0 ? 0 : scrollTop;
});

// ========== ADICIONAR EFEITO GLITCH NAS HABILIDADES ==========
const skillCards = document.querySelectorAll('.skill-card');

skillCards.forEach(card => {
    card.addEventListener('mouseenter', () => {
        card.style.animation = 'glitch 0.3s ease';
    });
});

// Adicionar animação glitch
const glitchStyle = document.createElement('style');
glitchStyle.textContent = `
    @keyframes glitch {
        0%, 100% {
            transform: translateX(0);
        }
        25% {
            transform: translateX(2px);
        }
        50% {
            transform: translateX(-2px);
        }
        75% {
            transform: translateX(2px);
        }
    }
    
    @keyframes ripple {
        0% {
            transform: scale(0);
            opacity: 1;
        }
        100% {
            transform: scale(4);
            opacity: 0;
        }
    }
`;
document.head.appendChild(glitchStyle);

// ========== LOG DE BOAS-VINDAS ==========
console.log('%cWelcome to Gamer Geek Portfolio! 🎮', 'color: #00d4ff; font-size: 16px; font-weight: bold;');
console.log('%cExplore the world of gaming and geek culture', 'color: #ff006e; font-size: 12px;');