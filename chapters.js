// Conteúdo adicional dos capítulos do e-book
const additionalChaptersData = [
    {
        id: 'recovery',
        title: '😴 Recuperação Inteligente: O Poder do Descanso',
        icon: 'fas fa-bed',
        time: '7 min',
        difficulty: 'Intermediário',
        content: `
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1544367567-0f2fcb009e0b?w=800&h=400&fit=crop" alt="Recuperação Inteligente">
            </div>
            
            <p class="lead">
                A recuperação é tão importante quanto o treino. Com a IA, podemos otimizar nosso descanso e acelerar a recuperação muscular de forma científica.
            </p>
            
            <h3>🧬 Ciência da Recuperação</h3>
            <p>
                O corpo humano precisa de tempo para se adaptar aos estímulos do treino. A IA pode monitorar indicadores de recuperação e ajustar sua programação de treinos automaticamente.
            </p>
            
            <div class="highlight-box">
                <h4><i class="fas fa-heart"></i> Monitoramento Cardíaco</h4>
                <p>A variabilidade da frequência cardíaca (HRV) é um dos melhores indicadores de recuperação. IAs avançadas podem analisar padrões de HRV para determinar se você está pronto para treinar.</p>
            </div>
            
            <h3>📊 Indicadores de Recuperação</h3>
            <div class="energy-systems">
                <div class="system-card">
                    <h5>Qualidade do Sono</h5>
                    <p>Monitoramento de fases do sono e eficiência</p>
                </div>
                <div class="system-card">
                    <h5>Fadiga Muscular</h5>
                    <p>Análise de força e velocidade de movimento</p>
                </div>
                <div class="system-card">
                    <h5>Estresse Oxidativo</h5>
                    <p>Medição de marcadores inflamatórios</p>
                </div>
            </div>
            
            <h3>🛠️ Técnicas de Recuperação</h3>
            <div class="science-box">
                <h4>Métodos Comprovados</h4>
                <ul>
                    <li><strong>Crioterapia:</strong> Reduz inflamação e acelera recuperação</li>
                    <li><strong>Compressão:</strong> Melhora circulação e remove metabólitos</li>
                    <li><strong>Alongamento:</strong> Mantém flexibilidade e reduz tensão</li>
                    <li><strong>Nutrição:</strong> Timing correto de proteínas e carboidratos</li>
                </ul>
            </div>
        `
    },
    {
        id: 'mindset',
        title: '🧠 Mindset Vencedor: Psicologia do Sucesso',
        icon: 'fas fa-brain',
        time: '9 min',
        difficulty: 'Intermediário',
        content: `
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=800&h=400&fit=crop" alt="Mindset Vencedor">
            </div>
            
            <p class="lead">
                O sucesso no fitness é 80% mental e 20% físico. Desenvolver um mindset vencedor é fundamental para alcançar seus objetivos a longo prazo.
            </p>
            
            <h3>🎯 Mentalidade de Crescimento</h3>
            <p>
                Carol Dweck, psicóloga de Stanford, identificou dois tipos de mentalidade: fixa e de crescimento. Pessoas com mentalidade de crescimento veem desafios como oportunidades de aprendizado.
            </p>
            
            <div class="ai-note">
                <h4><i class="fas fa-chart-line"></i> IA e Psicologia</h4>
                <p>IAs podem analisar padrões comportamentais e sugerir estratégias personalizadas para manter a motivação e superar obstáculos mentais.</p>
            </div>
            
            <h3>💪 Estratégias Mentais</h3>
            <div class="science-box">
                <h4>Técnicas Comprovadas</h4>
                <ol>
                    <li><strong>Visualização:</strong> Imagine-se alcançando seus objetivos</li>
                    <li><strong>Estabelecimento de Metas:</strong> SMART (Específicas, Mensuráveis, Alcançáveis, Relevantes, Temporais)</li>
                    <li><strong>Autofala Positiva:</strong> Substitua pensamentos negativos por afirmações construtivas</li>
                    <li><strong>Mindfulness:</strong> Presença mental durante o treino</li>
                </ol>
            </div>
            
            <h3>🚫 Obstáculos Mentais Comuns</h3>
            <p>
                Identificar e superar barreiras mentais é crucial para o progresso:
            </p>
            
            <div class="highlight-box">
                <h4><i class="fas fa-exclamation-triangle"></i> Armadilhas Mentais</h4>
                <ul>
                    <li><strong>Perfeccionismo:</strong> Buscar a perfeição pode impedir o progresso</li>
                    <li><strong>Comparação Social:</strong> Focar nos outros em vez de si mesmo</li>
                    <li><strong>Procrastinação:</strong> Adiar decisões importantes</li>
                    <li><strong>Medo do Fracasso:</strong> Evitar desafios por medo de errar</li>
                </ul>
            </div>
        `
    },
    {
        id: 'ethics',
        title: '⚖️ Ética e Responsabilidade: IA no Fitness',
        icon: 'fas fa-balance-scale',
        time: '6 min',
        difficulty: 'Avançado',
        content: `
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1559757148-5c350d0d3c56?w=800&h=400&fit=crop" alt="Ética e IA">
            </div>
            
            <p class="lead">
                Com grandes poderes vêm grandes responsabilidades. O uso de IA no fitness traz questões éticas importantes que precisamos considerar.
            </p>
            
            <h3>🔒 Privacidade e Dados</h3>
            <p>
                Seus dados de saúde são extremamente valiosos e sensíveis. É fundamental entender como as empresas de fitness e IA coletam, armazenam e utilizam essas informações.
            </p>
            
            <div class="ai-note">
                <h4><i class="fas fa-shield-alt"></i> Proteção de Dados</h4>
                <p>Sempre verifique as políticas de privacidade e termos de uso das plataformas que você utiliza. Prefira serviços que ofereçam transparência total sobre o uso de seus dados.</p>
            </div>
            
            <h3>🎯 Transparência e Honestidade</h3>
            <p>
                Assim como no debate "Natty or Not", a transparência sobre o uso de tecnologia é fundamental:
            </p>
            
            <div class="science-box">
                <h4>Princípios Éticos</h4>
                <ul>
                    <li><strong>Transparência:</strong> Divulgar claramente o uso de IA</li>
                    <li><strong>Responsabilidade:</strong> Manter supervisão humana</li>
                    <li><strong>Equidade:</strong> Garantir acesso igualitário</li>
                    <li><strong>Beneficência:</strong> Priorizar o bem-estar do usuário</li>
                </ul>
            </div>
            
            <h3>🌍 Acesso e Inclusão</h3>
            <p>
                A tecnologia deve ser inclusiva e acessível a todos, independentemente de condição socioeconômica ou localização geográfica.
            </p>
            
            <div class="highlight-box">
                <h4><i class="fas fa-globe"></i> Democratização da Tecnologia</h4>
                <p>É nossa responsabilidade garantir que os benefícios da IA no fitness sejam acessíveis a pessoas de todas as origens e condições financeiras.</p>
            </div>
        `
    },
    {
        id: 'future',
        title: '🚀 O Futuro do Fitness: Próximos 10 Anos',
        icon: 'fas fa-rocket',
        time: '11 min',
        difficulty: 'Avançado',
        content: `
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1518709268805-4e9042af2176?w=800&h=400&fit=crop" alt="Futuro do Fitness">
            </div>
            
            <p class="lead">
                O futuro do fitness está sendo escrito agora. Vamos explorar as tendências e tecnologias que moldarão os próximos 10 anos da indústria.
            </p>
            
            <h3>🔮 Tecnologias Emergentes</h3>
            <p>
                O ritmo da inovação tecnológica está acelerando. Aqui estão algumas tecnologias que prometem revolucionar o fitness:
            </p>
            
            <div class="energy-systems">
                <div class="system-card">
                    <h5>Realidade Virtual</h5>
                    <p>Treinos imersivos em ambientes virtuais</p>
                </div>
                <div class="system-card">
                    <h5>Realidade Aumentada</h5>
                    <p>Instruções em tempo real sobrepostas ao mundo real</p>
                </div>
                <div class="system-card">
                    <h5>Biometria Avançada</h5>
                    <p>Monitoramento contínuo de marcadores de saúde</p>
                </div>
            </div>
            
            <h3>🧬 Personalização Genômica</h3>
            <p>
                A medicina personalizada baseada em genética está chegando ao fitness. Em breve, poderemos ter planos de treino e nutrição baseados em nosso DNA.
            </p>
            
            <div class="highlight-box">
                <h4><i class="fas fa-dna"></i> Fitness Genômico</h4>
                <p>Análise de variantes genéticas pode determinar sua resposta a diferentes tipos de exercício, tipos de dieta e risco de lesões.</p>
            </div>
            
            <h3>🤖 IAs Generativas Avançadas</h3>
            <div class="science-box">
                <h4>Próximas Gerações</h4>
                <ul>
                    <li><strong>Coaches Virtuais:</strong> IAs que conversam naturalmente</li>
                    <li><strong>Análise de Movimento:</strong> Correção instantânea de técnica</li>
                    <li><strong>Prevenção de Lesões:</strong> Predição de riscos antes que ocorram</li>
                    <li><strong>Otimização de Performance:</strong> Ajustes em tempo real</li>
                </ul>
            </div>
            
            <h3>🌱 Sustentabilidade</h3>
            <p>
                O futuro do fitness também será mais sustentável, com foco em energia renovável, equipamentos eco-friendly e práticas que respeitem o meio ambiente.
            </p>
        `
    },
    {
        id: 'conclusion',
        title: '🎯 Conclusão: Seu Futuro Fitness Começa Agora',
        icon: 'fas fa-flag-checkered',
        time: '5 min',
        difficulty: 'Todos os Níveis',
        content: `
            <div class="hero-image">
                <img src="https://images.unsplash.com/photo-1571019613454-1cb2f99b2d8b?w=800&h=400&fit=crop" alt="Conclusão">
            </div>
            
            <p class="lead">
                Chegamos ao final desta jornada pelo futuro do fitness. Agora você tem as ferramentas e conhecimentos para aproveitar ao máximo as tecnologias emergentes.
            </p>
            
            <h3>🎯 Principais Takeaways</h3>
            <div class="learning-objectives">
                <li>A IA está revolucionando o fitness de forma fundamental</li>
                <li>A transparência sobre o uso de tecnologia é crucial</li>
                <li>O equilíbrio entre inovação e ética é essencial</li>
                <li>O futuro pertence aos que se adaptam</li>
                <li>O conhecimento científico é a base de tudo</li>
            </div>
            
            <h3>🚀 Próximos Passos</h3>
            <p>
                Agora que você entende o potencial das IAs Generativas no fitness, aqui estão algumas ações que você pode tomar:
            </p>
            
            <div class="science-box">
                <h4>Plano de Ação</h4>
                <ol>
                    <li><strong>Experimente:</strong> Teste diferentes apps e plataformas com IA</li>
                    <li><strong>Eduque-se:</strong> Continue aprendendo sobre novas tecnologias</li>
                    <li><strong>Compartilhe:</strong> Ajude outros a entenderem o potencial da IA</li>
                    <li><strong>Mantenha-se Crítico:</strong> Questionar sempre é saudável</li>
                    <li><strong>Pratique:</strong> Aplique o conhecimento na sua rotina</li>
                </ol>
            </div>
            
            <div class="highlight-box">
                <h4><i class="fas fa-heart"></i> Mensagem Final</h4>
                <p>Lembre-se: a tecnologia é uma ferramenta poderosa, mas você é o protagonista da sua própria história de transformação. Use a IA com sabedoria, mantenha-se focado nos seus objetivos e nunca perca de vista o que realmente importa: sua saúde e bem-estar.</p>
            </div>
            
            <h3>📱 Compartilhe Sua Jornada</h3>
            <p>
                Use a hashtag <strong>#LabDIONattyOrNot</strong> para compartilhar sua experiência e inspirar outros a explorarem o potencial das IAs Generativas no fitness!
            </p>
            
            <div class="ai-note">
                <h4><i class="fas fa-robot"></i> Créditos da IA</h4>
                <p>Este e-book foi criado com assistência de IAs Generativas, demonstrando na prática como essas tecnologias podem ser aplicadas para criar conteúdo educativo de qualidade. A transparência sobre o uso de IA é fundamental para manter a confiança e credibilidade.</p>
            </div>
        `
    }
];

// Função para carregar capítulos adicionais
function loadAdditionalChapters() {
    const chapterContainer = document.querySelector('.chapter-container');
    
    additionalChaptersData.forEach(chapterData => {
        const chapterElement = createChapterElement(chapterData);
        chapterContainer.appendChild(chapterElement);
    });
}

// Exportar para uso global
if (typeof window !== 'undefined') {
    window.additionalChaptersData = additionalChaptersData;
    window.loadAdditionalChapters = loadAdditionalChapters;
} 