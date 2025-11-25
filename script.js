document.addEventListener('DOMContentLoaded', () => {
    const recipesContainer = document.getElementById('recipes-container');
    const searchInput = document.getElementById('search-input');
    const searchForm = document.getElementById('search-form');
    const themeToggleButton = document.getElementById('theme-toggle');
    const footerLinksContainer = document.getElementById('footer-links');
    
    let allRecipes = [];

    const footerData = {
        github: 'https://github.com/javsgithub/javsgithub', 
        linkedin: 'https://www.linkedin.com/in/jeffersontossan//',
        portfolio: 'https://javsgithub-github-io.vercel.app/',
        email: 'tossanprog@gmail.com'
    };

    //Carrega as receitas do arquivo JSON.
    async function loadRecipes() {
        try {
            const response = await fetch('data.json');
            if (!response.ok) {
                throw new Error(`HTTP error! status: ${response.status}`);
            }
            allRecipes = await response.json();
            renderRecipes(allRecipes);
        } catch (error) {
            console.error("Não foi possível carregar as receitas:", error);
            recipesContainer.innerHTML = "<p>Erro ao carregar receitas. Tente novamente mais tarde.</p>";
        }
    }

    //Renderiza os cards de receita na página.
    function renderRecipes(recipes) {
        recipesContainer.innerHTML = ''; // Limpa o container

        if (recipes.length === 0) {
            recipesContainer.innerHTML = "<p>Nenhuma receita encontrada.</p>";
            return;
        }

        recipes.forEach(recipe => {
            const card = document.createElement('div');
            card.className = 'recipe-card';
            card.innerHTML = `
                <img src="${recipe.cover}" alt="Foto de ${recipe.recipe_name}" loading="lazy">
                <div class="recipe-card-content">
                    <h2>${recipe.recipe_name}</h2>
                    <p class="channel">Canal: ${recipe.youtube_channel}</p>
                    <p class="description">${recipe.description}</p>
                    <a href="${recipe.recipe_url}" target="_blank" rel="noopener noreferrer">Ver Receita</a>
                </div>
            `;
            recipesContainer.appendChild(card);
        });
    }

    /**
     * Filtra as receitas com base no termo de busca.
     * @param {Event} event - O evento do formulário ou input.
     */
    function handleSearch(event) {
        event.preventDefault();
        const searchTerm = searchInput.value.toLowerCase().trim();

        const filteredRecipes = allRecipes.filter(recipe => 
            recipe.recipe_name.toLowerCase().includes(searchTerm) ||
            recipe.youtube_channel.toLowerCase().includes(searchTerm) ||
            recipe.description.toLowerCase().includes(searchTerm)
        );

        renderRecipes(filteredRecipes);
    }

     //Alterna o tema entre claro e escuro.
    function toggleTheme() {
        const currentTheme = document.documentElement.getAttribute('data-theme');
        const newTheme = currentTheme === 'dark' ? 'light' : 'dark';
        document.documentElement.setAttribute('data-theme', newTheme);
        localStorage.setItem('theme', newTheme); // Salva a preferência

        // Alterna o ícone
        const icon = themeToggleButton.querySelector('i');
        icon.classList.toggle('fa-sun', newTheme === 'dark');
        icon.classList.toggle('fa-moon', newTheme === 'light');
    }

    //Carrega o tema salvo do localStorage.
    function loadTheme() {
        const savedTheme = localStorage.getItem('theme') || 'light';
        document.documentElement.setAttribute('data-theme', savedTheme);

        const icon = themeToggleButton.querySelector('i');
        icon.classList.toggle('fa-sun', savedTheme === 'dark');
        icon.classList.toggle('fa-moon', savedTheme === 'light');
    }

    //Popula o rodapé com links dinâmicos.
    function feedFooter() {
        if (!footerLinksContainer) return;
        footerLinksContainer.innerHTML = `
            <a href="${footerData.github}" target="_blank" rel="noopener noreferrer" title="GitHub"><i class="fab fa-github"></i> GitHub</a>
            <a href="${footerData.linkedin}" target="_blank" rel="noopener noreferrer" title="LinkedIn"><i class="fab fa-linkedin"></i> LinkedIn</a>
            <a href="${footerData.portfolio}" target="_blank" rel="noopener noreferrer" title="Portfólio"><i class="fas fa-globe"></i> Portfólio</a>
            <a href="mailto:${footerData.email}" title="Enviar E-mail"><i class="fas fa-envelope"></i> E-mail</a>
        `;
    }

    // --- Event Listeners ---
    
    // Busca em tempo real enquanto o usuário digita
    searchInput.addEventListener('input', handleSearch);
    // Garante a busca ao submeter o formulário (ex: pressionar Enter)
    searchForm.addEventListener('submit', handleSearch);

    themeToggleButton.addEventListener('click', toggleTheme);

    // --- Inicialização ---
    loadTheme();
    loadRecipes();
    feedFooter();
});