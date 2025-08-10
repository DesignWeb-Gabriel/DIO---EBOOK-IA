// Configuração inicial
document.addEventListener('DOMContentLoaded', function() {
    initializeApp();
});

function initializeApp() {
    setupThemeToggle();
    setupNavigation();
    setupSearch();
    setupAnimations();
    loadChapters();
}

// Sistema de Tema Escuro/Claro
function setupThemeToggle() {
    const themeToggle = document.getElementById('themeToggle');
    const body = document.body;
    
    // Verificar tema salvo
    const savedTheme = localStorage.getItem('theme') || 'light';
    body.setAttribute('data-theme', savedTheme);
    updateThemeIcon(savedTheme);
    
    themeToggle.addEventListener('click', () => {
        const currentTheme = body.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        
        body.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme);
        updateThemeIcon(newTheme);
        
        // Animação de transição
        body.style.transition = 'background-color 0.3s ease, color 0.3s ease';
    });
}

function updateThemeIcon(theme) {
    const themeToggle = document.getElementById('themeToggle');
    const icon = themeToggle.querySelector('i');
    
    if (theme === 'dark') {
        icon.className = 'fas fa-sun';
    } else {
        icon.className = 'fas fa-moon';
    }
}

// Sistema de Navegação
function setupNavigation() {
    const navButtons = document.querySelectorAll('.nav-btn');
    const chapters = document.querySelectorAll('.chapter');
    
    navButtons.forEach(button => {
        button.addEventListener('click', () => {
            const targetChapter = button.getAttribute('data-chapter');
            
            // Atualizar botões ativos
            navButtons.forEach(btn => btn.classList.remove('active'));
            button.classList.add('active');
            
            // Mostrar capítulo
            showChapter(targetChapter);
            
            // Scroll suave para o topo
            window.scrollTo({
                top: 0,
                behavior: 'smooth'
            });
        });
    });
}

function showChapter(chapterId) {
    const chapters = document.querySelectorAll('.chapter');
    
    chapters.forEach(chapter => {
        chapter.classList.remove('active');
        if (chapter.id === chapterId) {
            chapter.classList.add('active');
        }
    });
}

// Sistema de Busca
function setupSearch() {
    const searchInput = document.getElementById('searchInput');
    let searchTimeout;
    
    searchInput.addEventListener('input', (e) => {
        clearTimeout(searchTimeout);
        
        searchTimeout = setTimeout(() => {
            const searchTerm = e.target.value.toLowerCase();
            performSearch(searchTerm);
        }, 300);
    });
    
    // Busca em tempo real
    searchInput.addEventListener('keyup', (e) => {
        if (e.key === 'Enter') {
            const searchTerm = e.target.value.toLowerCase();
            performSearch(searchTerm);
        }
    });
}

function performSearch(searchTerm) {
    if (searchTerm.length < 2) {
        // Mostrar todos os capítulos se busca muito curta
        document.querySelectorAll('.chapter').forEach(chapter => {
            chapter.style.display = 'block';
        });
        return;
    }
    
    const chapters = document.querySelectorAll('.chapter');
    let foundResults = false;
    
    chapters.forEach(chapter => {
        const content = chapter.textContent.toLowerCase();
        const hasMatch = content.includes(searchTerm);
        
        if (hasMatch) {
            chapter.style.display = 'block';
            foundResults = true;
            highlightSearchTerm(chapter, searchTerm);
        } else {
            chapter.style.display = 'none';
        }
    });
    
    // Feedback visual
    showSearchFeedback(foundResults, searchTerm);
}

function highlightSearchTerm(chapter, searchTerm) {
    // Remover highlights anteriores
    const existingHighlights = chapter.querySelectorAll('.search-highlight');
    existingHighlights.forEach(h => {
        const parent = h.parentNode;
        parent.replaceChild(document.createTextNode(h.textContent), h);
        parent.normalize();
    });
    
    // Adicionar novos highlights
    const walker = document.createTreeWalker(
        chapter,
        NodeFilter.SHOW_TEXT,
        null,
        false
    );
    
    const textNodes = [];
    let node;
    while (node = walker.nextNode()) {
        textNodes.push(node);
    }
    
    textNodes.forEach(textNode => {
        const text = textNode.textContent;
        const regex = new RegExp(`(${searchTerm})`, 'gi');
        
        if (regex.test(text)) {
            const highlightedText = text.replace(regex, '<span class="search-highlight">$1</span>');
            const wrapper = document.createElement('span');
            wrapper.innerHTML = highlightedText;
            textNode.parentNode.replaceChild(wrapper, textNode);
        }
    });
}

function showSearchFeedback(foundResults, searchTerm) {
    // Remover feedback anterior
    const existingFeedback = document.querySelector('.search-feedback');
    if (existingFeedback) {
        existingFeedback.remove();
    }
    
    const searchBox = document.querySelector('.search-box');
    const feedback = document.createElement('div');
    feedback.className = 'search-feedback';
    
    if (foundResults) {
        feedback.innerHTML = `<i class="fas fa-check"></i> Resultados encontrados para "${searchTerm}"`;
        feedback.style.color = 'var(--primary-color)';
    } else {
        feedback.innerHTML = `<i class="fas fa-times"></i> Nenhum resultado para "${searchTerm}"`;
        feedback.style.color = '#ef4444';
    }
    
    feedback.style.fontSize = '0.875rem';
    feedback.style.marginTop = '0.5rem';
    feedback.style.display = 'flex';
    feedback.style.alignItems = 'center';
    feedback.style.gap = '0.5rem';
    
    searchBox.appendChild(feedback);
    
    // Remover feedback após 3 segundos
    setTimeout(() => {
        if (feedback.parentNode) {
            feedback.remove();
        }
    }, 3000);
}

// Animações
function setupAnimations() {
    // Intersection Observer para animações de entrada
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('animate-in');
            }
        });
    }, observerOptions);
    
    // Observar elementos para animação
    document.querySelectorAll('.chapter, .system-card, .highlight-box').forEach(el => {
        observer.observe(el);
    });
    
    // Animações de hover
    setupHoverAnimations();
}

function setupHoverAnimations() {
    // Cards com efeito de elevação
    document.querySelectorAll('.system-card, .highlight-box').forEach(card => {
        card.addEventListener('mouseenter', () => {
            card.style.transform = 'translateY(-8px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', () => {
            card.style.transform = 'translateY(0) scale(1)';
        });
    });
}

// Carregamento de Capítulos
function loadChapters() {
    // Simular carregamento de capítulos adicionais
    const chapterContainer = document.querySelector('.chapter-container');
    
    // Adicionar capítulos dinamicamente
    const additionalChapters = [
        {
            id: 'nutrition',
            title: '🍎 Nutrição Inteligente: Alimentação na Era da IA',
            icon: 'fas fa-apple-alt',
            time: '10 min',
            difficulty: 'Intermediário',
            content: generateNutritionContent()
        },
        {
            id: 'training',
            title: '💪 Treinamento Personalizado com IA',
            icon: 'fas fa-dumbbell',
            time: '12 min',
            difficulty: 'Avançado',
            content: generateTrainingContent()
        },
        {
            id: 'ai',
            title: '🤖 IA no Fitness: Revolução Tecnológica',
            icon: 'fas fa-robot',
            time: '8 min',
            difficulty: 'Intermediário',
            content: generateAIContent()
        }
    ];
    
    additionalChapters.forEach(chapterData => {
        const chapterElement = createChapterElement(chapterData);
        chapterContainer.appendChild(chapterElement);
    });
}

function createChapterElement(chapterData) {
    const chapter = document.createElement('div');
    chapter.id = chapterData.id;
    chapter.className = 'chapter';
    
    chapter.innerHTML = `
        <div class="chapter-header">
            <h2><i class="${chapterData.icon}"></i> ${chapterData.title}</h2>
            <div class="chapter-meta">
                <span class="reading-time"><i class="fas fa-clock"></i> ${chapterData.time}</span>
                <span class="difficulty"><i class="fas fa-star"></i> ${chapterData.difficulty}</span>
            </div>
        </div>
        <div class="chapter-content">
            ${chapterData.content}
        </div>
    `;
    
    return chapter;
}

// Geração de Conteúdo (Simulando IA)
function generateNutritionContent() {
    return `
        <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1490645935967-10de6ba17061?w=800&h=400&fit=crop" alt="Nutrição Inteligente">
        </div>
        
        <p class="lead">
            A nutrição é a base de qualquer transformação física. Com a ajuda da IA, podemos personalizar planos alimentares de forma nunca antes vista.
        </p>
        
        <h3>🧠 IA na Nutrição</h3>
        <p>
            As IAs Generativas estão revolucionando a forma como planejamos nossas refeições. Desde análise de composição corporal até sugestões de receitas personalizadas, a tecnologia está tornando a nutrição mais acessível e eficiente.
        </p>
        
        <div class="highlight-box">
            <h4><i class="fas fa-lightbulb"></i> Dica da IA</h4>
            <p>Um plano nutricional eficaz deve considerar não apenas suas metas, mas também seu estilo de vida, preferências alimentares e restrições. A IA pode analisar milhares de variáveis para criar o plano perfeito para você.</p>
        </div>
        
        <h3>📊 Macronutrientes Inteligentes</h3>
        <p>
            A distribuição ideal de proteínas, carboidratos e gorduras varia de pessoa para pessoa. A IA pode calcular suas necessidades específicas baseadas em:
        </p>
        
        <div class="science-box">
            <ul>
                <li><strong>Metabolismo basal:</strong> Calculado com precisão usando IA</li>
                <li><strong>Nível de atividade:</strong> Monitorado por wearables</li>
                <li><strong>Composição corporal:</strong> Analisada por algoritmos avançados</li>
                <li><strong>Objetivos específicos:</strong> Hipertrofia, emagrecimento, performance</li>
            </ul>
        </div>
    `;
}

function generateTrainingContent() {
    return `
        <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop" alt="Treinamento Personalizado">
        </div>
        
        <p class="lead">
            O futuro do treinamento está aqui. IAs avançadas podem criar programas de exercícios personalizados que se adaptam ao seu progresso em tempo real.
        </p>
        
        <h3>🎯 Personalização Extrema</h3>
        <p>
            Imagine um treino que se adapta não apenas ao seu nível atual, mas também ao seu humor, energia do dia e objetivos específicos. Isso é possível com a IA.
        </p>
        
        <div class="energy-systems">
            <div class="system-card">
                <h5>Análise de Movimento</h5>
                <p>IA analisa sua biomecânica em tempo real</p>
            </div>
            <div class="system-card">
                <h5>Progressão Inteligente</h5>
                <p>Adapta cargas e volume automaticamente</p>
            </div>
            <div class="system-card">
                <h5>Prevenção de Lesões</h5>
                <p>Identifica padrões de risco antes que ocorram</p>
            </div>
        </div>
        
        <h3>📱 Apps e Wearables</h3>
        <p>
            A combinação de smartphones, smartwatches e IAs está criando uma experiência de treino completamente nova:
        </p>
        
        <div class="ai-note">
            <h4><i class="fas fa-mobile-alt"></i> Tecnologia Vestível</h4>
            <p>Dispositivos modernos podem monitorar frequência cardíaca, qualidade do sono, níveis de estresse e muito mais, fornecendo dados valiosos para a IA personalizar seu treino.</p>
        </div>
    `;
}

function generateAIContent() {
    return `
        <div class="hero-image">
            <img src="https://images.unsplash.com/photo-1485827404703-89b55fcc595e?w=800&h=400&fit=crop" alt="IA no Fitness">
        </div>
        
        <p class="lead">
            A Inteligência Artificial não é mais ficção científica - é uma realidade que está transformando o fitness de forma fundamental.
        </p>
        
        <h3>🚀 Aplicações Práticas</h3>
        <p>
            As IAs Generativas estão sendo aplicadas em diversas áreas do fitness:
        </p>
        
        <div class="science-box">
            <h4>Áreas de Aplicação</h4>
            <ol>
                <li><strong>Análise de Vídeo:</strong> Correção de postura em tempo real</li>
                <li><strong>Planejamento de Treinos:</strong> Criação de programas personalizados</li>
                <li><strong>Nutrição:</strong> Planos alimentares adaptativos</li>
                <li><strong>Recuperação:</strong> Monitoramento de fadiga e estresse</li>
                <li><strong>Motivação:</strong> Coaching personalizado 24/7</li>
            </ol>
        </div>
        
        <h3>⚖️ Considerações Éticas</h3>
        <p>
            Como em qualquer tecnologia disruptiva, o uso de IA no fitness traz questões importantes sobre privacidade, dependência e acesso equitativo.
        </p>
        
        <div class="highlight-box">
            <h4><i class="fas fa-shield-alt"></i> Privacidade e Dados</h4>
            <p>Seus dados de saúde são extremamente valiosos. É fundamental escolher plataformas que priorizem a segurança e transparência no uso de suas informações.</p>
        </div>
    `;
}

// Utilitários
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

// Adicionar estilos CSS dinâmicos para highlights de busca
const style = document.createElement('style');
style.textContent = `
    .search-highlight {
        background-color: var(--accent-color);
        color: white;
        padding: 2px 4px;
        border-radius: 3px;
        font-weight: bold;
    }
    
    .animate-in {
        animation: slideInUp 0.6s ease forwards;
    }
    
    @keyframes slideInUp {
        from {
            opacity: 0;
            transform: translateY(30px);
        }
        to {
            opacity: 1;
            transform: translateY(0);
        }
    }
`;
document.head.appendChild(style); 