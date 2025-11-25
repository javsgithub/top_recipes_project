# 🍰 Top Receitas Doces do Youtube

> Uma coleção curada das 40 melhores receitas de sobremesas do YouTube, desenvolvida durante a 10ª Imersão Dev da Alura com Google Gemini.

![Badge Concluído]( https://img.shields.io/badge/status-concluído-brightgreen?style=for-the-badge)
![Badge HTML5](https://img.shields.io/badge/HTML5-E34F26?style=for-the-badge&logo=html5&logoColor=white)
![Badge CSS3](https://img.shields.io/badge/CSS3-1572B6?style=for-the-badge&logo=css3&logoColor=white)
![Badge JavaScript](https://img.shields.io/badge/JavaScript-F7DF1E?style=for-the-badge&logo=javascript&logoColor=black)

## 💻 Sobre o Projeto

Este projeto é uma aplicação web interativa que lista receitas de sobremesas famosas do YouTube. O objetivo principal foi consolidar conhecimentos em manipulação do DOM, consumo de dados locais (JSON) via Javascript assíncrono e criação de layouts responsivos com temas dinâmicos.

A aplicação consome um arquivo `data.json` para renderizar os cards de receitas dinamicamente, permitindo fácil manutenção e expansão do conteúdo sem alterar a estrutura HTML.

## ⚙️ Funcionalidades

- **🔍 Busca em Tempo Real:** Filtre receitas instantaneamente por nome, canal ou ingredientes na descrição.
- **☀️/🌑 Tema Claro e Escuro:** Alternância de temas com persistência de preferência do usuário (salvo no `localStorage`).
- **📱 Design Responsivo:** Layout adaptável (Mobile-First approach) utilizando CSS Grid e Flexbox.
- **⚡ Carregamento Dinâmico:** As receitas são carregadas assincronamente via `Fetch API`.
- **🔗 Links Sociais:** Rodapé com acesso rápido ao GitHub, LinkedIn e Portfólio.

## 🎨 Layout

O projeto conta com um design limpo e moderno, utilizando a fonte *Montserrat* e uma paleta de cores contrastante para facilitar a leitura.

### Demonstração (Screenshots)
![Screenshot Dark Home](./assets/images/dark_theme.png)
---
![Screenshot Light Home](./assets/images/light_theme.png)

*Recomendo adicionar aqui um print da tela inicial e um print do modo escuro.*
*(Exemplo: `![Screenshot Home](assets/print-home.png)`)*

## 🛠 Tecnologias Utilizadas

- **HTML5:** Semântica e estrutura.
- **CSS3:**
  - CSS Variables (Custom Properties) para gerenciamento de temas.
  - Media Queries para responsividade.
  - Flexbox e CSS Grid para alinhamento.
- **JavaScript (ES6+):**
  - `async/await` e `fetch` para consumo de dados.
  - Manipulação de eventos do DOM.
  - Lógica de filtro de arrays.
  - `localStorage` para salvar o tema escolhido.
- **Bibliotecas:**
  - [Font Awesome](https://fontawesome.com/) (Ícones).
  - [Google Fonts](https://fonts.google.com/) (Tipografia).

## 📂 Estrutura de Arquivos
```
/
├── index.html      # Estrutura principal
├── style.css       # Estilos e variáveis de tema
├── script.js       # Lógica (Fetch, Busca, Tema)
├── data.json       # "Banco de dados" das receitas
└── README.md       # Documentação
```

## 🚀 Como Executar o Projeto

⚠️ **Atenção:** Como este projeto utiliza a `Fetch API` para ler um arquivo JSON local, os navegadores podem bloquear a requisição por segurança (política CORS) se você apenas abrir o arquivo `index.html` clicando duas vezes.

Para rodar corretamente, siga uma das opções abaixo:

### Opção 1: VS Code com Live Server (Recomendado)
1. Instale a extensão **Live Server** no VS Code.
2. Abra a pasta do projeto no VS Code.
3. Clique com o botão direito no `index.html` e selecione **"Open with Live Server"**.

### Opção 2: Hospedagem Simples
Faça o upload dos arquivos para o **Vercel**, **Netlify** ou **GitHub Pages**. O projeto funcionará nativamente.

### Opção 3: Clonando o repositório
```bash
# Clone este repositório
$ git clone [https://github.com/javsgithub/javsgithub.git](https://github.com/javsgithub/javsgithub.git)

# Acesse a pasta do projeto no terminal/cmd
$ cd javsgithub
```
## 🤝 Créditos


<table align="center">
<thead>
  <tr>
    <td>
        <p align="center">Autor</p>
        <a  href="https://github.com/javsgithub">
        <img style="border-radius: 50%; width: 20rem;" src="https://avatars.githubusercontent.com/u/155264973?v=4" alt="@felipeAguiarCode"><br>
        <p align="center">@javsgithub</p>
      </a>
    </td>
    <td colspan="3">
    <p>Desenvolvido por Jefferson Santos (JAVS). Projeto criado como parte da 10ª Imersão Dev da Alura em parceria com o Google Gemini.</p>
      <a 
      href="https://www.linkedin.com/in/jeffersontossan/" 
      align="center">
           <img 
            align="center" 
            alt="Link do LinkedIn" 
            src="https://img.shields.io/badge/LinkedIn-0077B5
"
            >
     </a>
     <a 
      href="https://github.com/javsgithub/javsgithub" 
      align="center">
           <img 
            align="center" 
            alt="GitHub Repo" 
            src="https://img.shields.io/badge/github-repo-blue?logo=github"
            >
     </a>
     <a 
      href="mailto:tossamprog@gmail.com" 
      align="center">
           <img 
            align="center" 
            alt="E-mail" 
            src="https://img.shields.io/badge/E--mail-8A2BE2"
            >
      </a>
    </td>
  </tr>
</thead>
</table>


