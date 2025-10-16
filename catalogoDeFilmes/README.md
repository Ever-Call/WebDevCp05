# Feito por:
Ever Callisaya Amaru RM563971

# 🎬 Cine

Aplicação web para busca e gerenciamento de filmes utilizando a API do OMDb.

## 📋 Descrição do Projeto

Cine é uma aplicação React moderna que permite aos usuários:
- Buscar filmes por título
- Visualizar detalhes completos dos filmes
- Salvar filmes favoritos

A interface é intuitiva e responsiva, oferecendo uma experiência fluida de navegação com modais informativos e cards visuais atraentes.

## 🛠️ Tecnologias Usadas

### Frontend
- **React** - Biblioteca JavaScript para construção de interfaces
- **React Hooks** - useState, useEffect para gerenciamento de estado
- **PropTypes** - Validação de props dos componentes

### Estilização
- **Tailwind CSS** - Framework CSS utilitário para estilização
- **Lucide React** - Biblioteca de ícones moderna e elegante

### API
- **OMDb API** - API de filmes para busca e detalhes

### Bibliotecas e Ícones
- `Search`, `X`, `Star`, `Calendar`, `Film`, `Bookmark`, `BookmarkCheck`, `Home` do lucide-react

## 🚀 Como Executar Localmente

### Instalação

1. Entre na pasta:
```bash
cd catalogoDeFilmes
```

2. Instale as dependências:
```bash
npm install prop-types
npm install lucide-react
```

3. Execute o projeto:
```bash
npm run dev
```

## 🌐 Fonte da API Utilizada

**OMDb API** (The Open Movie Database)
- **URL:** https://www.omdbapi.com/
- **Endpoints utilizados:**
  - `/?apikey=${API_KEY}&s=${searchTerm}` - Busca filmes por título
  - `/?apikey=${API_KEY}&i=${movieId}` - Obtém detalhes de um filme específico

### Características da API
- Retorna dados completos incluindo: título, ano, gênero, diretor, elenco, avaliação IMDb, sinopse, prêmios, idioma e pôster
- Suporta busca por título e ID 
---