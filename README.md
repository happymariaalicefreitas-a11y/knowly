# 🦉 Knowly — Aprenda. Evolua. Brilhe.

> App educacional multiplataforma | ODS 4 – Educação de Qualidade 🌍

---

## 📁 Estrutura do Projeto

```
Maria Alice/
├── index.html              ← Aplicativo completo (SPA)
├── css/
│   └── styles.css          ← Design system (1.453 linhas)
├── js/
│   └── app.js              ← Lógica, quiz, gamificação (742 linhas)
├── supabase/
│   └── schema.sql          ← Schema PostgreSQL completo
└── README.md
```

---

## 🚀 Como abrir

Basta abrir o arquivo `index.html` no navegador:

```
Duplo clique em index.html
ou
Arraste para o Chrome/Edge/Firefox
```

---

## 📱 Telas do App (12 telas)

| Tela | Descrição |
|------|-----------|
| 💫 Splash | Animação de carregamento com logo |
| 👋 Boas-vindas | Corujinha mascote + botões de acesso |
| 📝 Cadastro | Formulário com validação |
| 🔐 Login | Acesso rápido (credenciais pré-preenchidas) |
| 🧠 Diagnóstico | 5 passos para personalizar o aprendizado |
| 🤖 Gerando plano | Animação de IA criando a rotina |
| 🏠 Dashboard | Streak, metas do dia, aulas recomendadas |
| 📚 Aulas | Trilha visual + lista de aulas com progresso |
| ▶️ Player | Conteúdo da aula + vídeo + resumo + pontos-chave |
| ✏️ Exercícios | Quiz com timer, feedback visual e XP |
| 📈 Progresso | Nível, conquistas, gráfico semanal |
| 👤 Perfil | Avatar, rotina, configurações |

---

## 🎮 Sistema de Gamificação

- **⭐ XP** — +30 por aula, +16 por questão correta
- **🏅 Nível** — calculado a cada 300 XP
- **🔥 Streak** — dias consecutivos de estudo
- **🏆 Conquistas** — 8 medalhas desbloqueáveis
- **🎭 Avatar** — 8 opções personalizáveis

---

## 🎨 Design

| Token | Valor |
|-------|-------|
| Cor primária | `#7c3aed` (roxo) |
| Cor secundária | `#3b82f6` (azul) |
| Gradiente | `135deg roxo → azul` |
| Fonte principal | Nunito |
| Fonte títulos | Poppins |
| Dark mode | ✅ Suportado |

---

## 🗄️ Backend (Supabase)

O arquivo `supabase/schema.sql` contém:
- 10 tabelas relacionais
- Row Level Security em todas as tabelas
- Triggers automáticos (updated_at, nível, streak)
- Views de ranking e progresso
- Índices otimizados
- Dados seed (matérias e conquistas)

### Para configurar:
1. Crie um projeto em [supabase.com](https://supabase.com)
2. Abra o SQL Editor
3. Cole o conteúdo de `supabase/schema.sql`
4. Execute

---

## 🔑 Login de Demo

```
Email: ana@knowly.app
Senha: 123456
```
*(pré-preenchido automaticamente)*

---

## 📲 Fluxo do Usuário

```
Splash (2.8s)
    ↓
Boas-vindas
    ↓
Cadastro / Login
    ↓
Diagnóstico (5 perguntas)
    ↓
IA Gerando Rotina
    ↓
Dashboard ←→ Aulas ←→ Exercícios
              ↕            ↕
           Player      Resultado
              ↕
           Progresso ←→ Perfil
```

---

## 🌍 ODS 4 – Educação de Qualidade

| Meta | Como o Knowly atende |
|------|---------------------|
| 4.1 Ensino básico | Conteúdo do currículo nacional |
| 4.4 Habilidades digitais | App mobile-first |
| 4.5 Igualdade | Design acessível e inclusivo |
| 4.6 Literacia | Foco em Português e Matemática |

---

## 🛠️ Próximos Passos

- [ ] Conectar ao Supabase (autenticação real)
- [ ] Adicionar banco de 500+ questões
- [ ] Sistema de notificações push
- [ ] Versão React Native / Expo
- [ ] Integração com tutores (WebRTC)
- [ ] Recomendação por IA (OpenAI)

---

**Turma Sexta 16h | Maria Alice | 2026**  
*Alinhado ao ODS 4 – Educação de Qualidade* 🌍
