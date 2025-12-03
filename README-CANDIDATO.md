# README-CANDIDATO

## 1. Instruções para Rodar o Projeto

### **Pré-requisitos**
- Node.js (versão 18+)
- npm ou yarn

### **Instalar dependências**
```bash
npm install
```

### **Variáveis de ambiente**
Nenhuma variável é necessária. A aplicação usa diretamente a PokeAPI.

### **Rodar em desenvolvimento**
```bash
npm run dev
```

### **Build de produção**
```bash
npm run build
```

---

## 2. Decisões de Design

### **Estrutura de Pastas**
```
src/
├── api/          → configuração do axios
├── components/   → componentes reutilizáveis
├── context/      → Context API (Pokémons Favoritos)
├── pages/        → pages do React Router
├── types/        → tipagens TypeScript
├── App.tsx       → rotas principais
└── main.tsx      → ponto de entrada
```
- api/: separa chamadas externas (evita repetição de código).

- types/: deixa a aplicação tipada e mais segura.

- context/: permite compartilhar estado de favoritos em qualquer parte do app.

- pages/: deixa as telas claras e organizadas.

- components/: evita duplicação de UI.

### **Desafio técnico resolvido**
A listagem inicial da API não entrega as imagens.  
Usei o ID da URL e montei a URL da artwork oficial:

```
https://raw.githubusercontent.com/PokeAPI/sprites/master/sprites/pokemon/other/official-artwork/{id}.png
```

### **O que faltou no timebox**
- Deploy (planejado para Vercel)
- Cache de dados no localStorage
- Refinar UI e animações

---

## 3. Link do Deploy (Bônus)
*Não implementado dentro do tempo.*

---

## 4. Recomendações
- Paginação para mais Pokémons
- Persistência de favoritos com localStorage
- Melhorias de acessibilidade

---
**Obrigado pela oportunidade!** 🎉
