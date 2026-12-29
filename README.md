# 🎓 Sistema de Gestão Escolar - CRUD com React Router

Este projeto é uma aplicação de gerenciamento de notas escolares desenvolvida em **React**. O objetivo principal foi implementar a navegação entre múltiplas páginas utilizando o **React Router**, garantindo uma experiência de usuário fluida (SPA) sem recarregamento de página.

## 🚀 Tecnologias Utilizadas

* **React**
* **React Router Dom** (Navegação SPA)
* **CSS3** (Flexbox e Design Responsivo)
* **JavaScript (ES6+)**

## 📋 Requisitos Atendidos

Neste exercício, foram implementados os seguintes requisitos técnicos:
- [x] **Menu Fixo:** Navegação persistente no topo da aplicação.
- [x] **Configuração de Rotas:** Definição de rotas de navegação entre as páginas da aplicação (Home e Sistema de Notas).
- [x] **Navegação SPA:** Uso do componente `NavLink` para transições instantâneas.
- [x] **CRUD Completo:** Cadastro, listagem, edição e exclusão de notas de alunos.

## 📁 Estrutura do Projeto

O projeto foi organizado seguindo padrões profissionais de componentização:
```text
src/
├── components/   # Componentes globais (Navbar)
├── pages/        # Telas da aplicação (Home, Sistema de Notas)
├── App.jsx       # Orquestrador de rotas
└── App.css       # Estilização global e layout fixo
