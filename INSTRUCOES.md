# 🚀 Instruções para o Projeto Natty or Not

## 📋 Pré-requisitos

- Navegador web moderno (Chrome, Firefox, Safari, Edge)
- Editor de código (VS Code, Sublime Text, etc.)
- Git (opcional, para versionamento)

## 🎯 Como Executar

### Método 1: Abrir Diretamente
1. Baixe todos os arquivos do projeto
2. Abra o arquivo `index.html` no seu navegador
3. Pronto! O e-book está funcionando

### Método 2: Servidor Local (Recomendado)
```bash
# Se você tem Python instalado
python -m http.server 8000

# Se você tem Node.js instalado
npx live-server --port=8000

# Depois acesse: http://localhost:8000
```

## 🛠️ Personalização

### 1. Alterar Conteúdo
- Edite o arquivo `index.html` para modificar o conteúdo principal
- Adicione novos capítulos editando `chapters.js`
- Modifique estilos no arquivo `styles.css`

### 2. Personalizar Cores
No arquivo `styles.css`, altere as variáveis CSS:
```css
:root {
    --primary-color: #6366f1;    /* Cor principal */
    --secondary-color: #8b5cf6;  /* Cor secundária */
    --accent-color: #f59e0b;     /* Cor de destaque */
}
```

### 3. Adicionar Novos Capítulos
1. Abra `chapters.js`
2. Adicione um novo objeto ao array `additionalChaptersData`
3. Siga o formato:
```javascript
{
    id: 'novo-capitulo',
    title: 'Título do Capítulo',
    icon: 'fas fa-icon',
    time: '5 min',
    difficulty: 'Iniciante',
    content: `
        <div class="hero-image">
            <img src="URL_DA_IMAGEM" alt="Descrição">
        </div>
        <p>Seu conteúdo aqui...</p>
    `
}
```

### 4. Modificar Navegação
No arquivo `index.html`, adicione novos botões de navegação:
```html
<button class="nav-btn" data-chapter="novo-capitulo">Novo Capítulo</button>
```

## 🎨 Funcionalidades Disponíveis

### ✅ Implementadas
- [x] Navegação entre capítulos
- [x] Busca em tempo real
- [x] Tema escuro/claro
- [x] Design responsivo
- [x] Animações suaves
- [x] Destaque de termos de busca
- [x] Interface moderna

### 🔧 Personalizáveis
- [x] Cores e temas
- [x] Conteúdo dos capítulos
- [x] Imagens e mídia
- [x] Estrutura de navegação
- [x] Animações e transições

## 📱 Responsividade

O projeto é totalmente responsivo e funciona em:
- 📱 Smartphones
- 📱 Tablets
- 💻 Desktops
- 🖥️ Monitores grandes

## 🔍 Funcionalidades de Busca

A busca funciona em tempo real e:
- Destaca termos encontrados
- Filtra capítulos automaticamente
- Mostra feedback visual
- Suporta múltiplas palavras

## 🌙 Tema Escuro/Claro

- Clique no botão da lua/sol no canto superior direito
- A preferência é salva automaticamente
- Transição suave entre temas

## 📊 Estrutura do Projeto

```
natty-or-not-ebook/
├── index.html          # Página principal
├── styles.css          # Estilos e temas
├── script.js           # Funcionalidades JavaScript
├── chapters.js         # Conteúdo dos capítulos
├── README.md           # Documentação principal
├── package.json        # Configuração do projeto
└── INSTRUCOES.md       # Este arquivo
```

## 🚀 Deploy

### GitHub Pages
1. Crie um repositório no GitHub
2. Faça upload dos arquivos
3. Vá em Settings > Pages
4. Selecione a branch main
5. Seu site estará disponível em: `https://seu-usuario.github.io/seu-repo`

### Netlify
1. Acesse netlify.com
2. Arraste a pasta do projeto
3. Seu site será publicado automaticamente

### Vercel
1. Acesse vercel.com
2. Conecte seu repositório GitHub
3. Deploy automático a cada push

## 🐛 Solução de Problemas

### Página não carrega
- Verifique se todos os arquivos estão na mesma pasta
- Abra o console do navegador (F12) para ver erros
- Certifique-se de que o arquivo `index.html` existe

### Estilos não aplicam
- Verifique se o arquivo `styles.css` está na mesma pasta
- Limpe o cache do navegador (Ctrl+F5)
- Verifique se não há erros de sintaxe no CSS

### JavaScript não funciona
- Abra o console do navegador (F12)
- Verifique se há erros JavaScript
- Certifique-se de que o arquivo `script.js` está sendo carregado

## 📞 Suporte

Se você encontrar problemas:
1. Verifique o console do navegador
2. Confirme que todos os arquivos estão presentes
3. Teste em um navegador diferente
4. Verifique se não há conflitos com extensões

## 🎉 Próximos Passos

1. **Personalize o conteúdo** para seu portfólio
2. **Adicione suas próprias imagens** e mídia
3. **Compartilhe nas redes sociais** com #LabDIONattyOrNot
4. **Submeta o link** na plataforma da DIO
5. **Continue aprendendo** sobre IAs Generativas

---

**Boa sorte com seu projeto! 🚀💪** 