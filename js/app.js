/* ========================================================
   KNOWLY – App Logic
   Educational Gamification App
   ======================================================== */

'use strict';

// ── STATE ──────────────────────────────────────────────
const state = {
  user: null,
  xp: 0,
  level: 1,
  streak: 0,
  darkMode: false,
  notifEnabled: true,
  avatarEmoji: '',
  avatarColor: '#7c3aed',
  diagData: { age: null, grade: null, subjects: [], time: null, goal: null },
  quiz: {
    questions: [],
    current: 0,
    score: 0,
    timer: null,
    timeLeft: 30,
    answered: false,
  },
  flashcards: {
    deck: null,
    cards: [],
    current: 0,
    xpEarned: 0
  },
  dailyChallenge: {
    completed: false,
    questions: [],
    current: 0,
    score: 0,
    xpEarned: 0,
    timer: null,
    timeLeft: 15,
    answered: false
  },
  history: [],
  currentGrade: '6ano',
  tutorChat: {
    subject: '',
    exerciseMode: false,
    currentQuiz: null
  }
};

// ── SUBJECT IA INFO DATABASE ───────────────────────────
const subjectInfoMap = {
  matematica: { name: 'Matemática', emoji: '➗', tutor: 'Corujinha de Exatas', welcome: 'Olá! Sou seu Tutor IA de Matemática. Pronto para desvendar equações, frações ou fazer desafios? 📐🦉' },
  portugues: { name: 'Português', emoji: '📖', tutor: 'Corujinha de Letras', welcome: 'Olá! Sou seu Tutor IA de Português. Vamos aprimorar sua sintaxe, ortografia ou praticar com um quiz divertido? ✍️🦉' },
  ciencias: { name: 'Ciências', emoji: '🔬', tutor: 'Corujinha Cientista', welcome: 'Olá! Sou seu Tutor IA de Ciências. Quer entender mais sobre biomas, planetas ou o ecossistema? 🪐🦉' },
  ingles: { name: 'Inglês', emoji: '🇬🇧', tutor: 'English Owl', welcome: 'Hello! I am your English IA Tutor. Let\'s practice vocabulary, expressions or play a fun quiz! 🇬🇧🦉' },
  historia: { name: 'História', emoji: '🏛️', tutor: 'Corujinha Historiadora', welcome: 'Olá! Sou seu Tutor IA de História. Vamos viajar no tempo e desvendar o passado com ótimas histórias e perguntas? 🦴🦉' },
  geografia: { name: 'Geografia', emoji: '🌍', tutor: 'Corujinha Exploradora', welcome: 'Olá! Sou seu Tutor IA de Geografia. Quer desbravar os mapas, biomas ou falar do relevo? 🗺️🦉' },
  arte: { name: 'Arte', emoji: '🎨', tutor: 'Corujinha Artista', welcome: 'Olá! Sou seu Tutor IA de Arte. Vamos explorar os períodos artísticos, as técnicas ou o Renascimento? 🎨🦉' },
  filosofia: { name: 'Filosofia', emoji: '🤔', tutor: 'Corujinha Filósofa', welcome: 'Olá! Sou seu Tutor IA de Filosofia. Vamos refletir sobre a ética, a moral, os clássicos ou a passagem do mito à razão? 🤔🦉' },
  edfísica: { name: 'Educação Física', emoji: '🏃', tutor: 'Corujinha Atleta', welcome: 'Olá! Sou seu Tutor IA de Educação Física. Vamos estudar fisiologia do movimento, nutrição ou esportes? 🏃🦉' },
  fisica: { name: 'Física', emoji: '⚡', tutor: 'Corujinha da Física', welcome: 'Olá! Sou seu Tutor IA de Física. Vamos estudar as Leis de Newton, velocidade média ou cinemática? 🍎🦉' },
  quimica: { name: 'Química', emoji: '🧪', tutor: 'Corujinha Alquimista', welcome: 'Olá! Sou seu Tutor IA de Química. Vamos aprender sobre átomos, tabela periódica ou reações? 🧪🦉' },
  biologia: { name: 'Biologia', emoji: '🧬', tutor: 'Corujinha Bióloga', welcome: 'Olá! Sou seu Tutor IA de Biologia. Vamos explorar a genética, a célula ou a ecologia? 🧬🦉' },
  idiomas: { name: 'Idiomas', emoji: '🌐', tutor: 'Corujinha Poliglota', welcome: 'Olá! Sou seu Tutor IA de Idiomas. Vamos praticar saudações e conversações em Espanhol, Italiano, Japonês ou Alemão? 🌐🦉' }
};

// ── QUIZ QUESTIONS DATABASE ────────────────────────────
const quizDB = {
  '6ano': {
    matematica: [
      { q: 'Quanto é 3/4 de 20?', opts: ['10', '15', '20', '5'], ans: 1 },
      { q: 'Qual o resultado de 15 x 12?', opts: ['150', '160', '170', '180'], ans: 3 },
      { q: 'O que é um número primo?', opts: ['Divisível apenas por 1 e ele mesmo', 'Um número par', 'Um número negativo', 'Um número fracionário'], ans: 0 },
      { q: 'Qual é o perímetro de um quadrado de lado 5cm?', opts: ['25cm', '20cm', '10cm', '15cm'], ans: 1 },
      { q: 'Qual é o triplo de 27?', opts: ['81', '71', '91', '61'], ans: 0 },
    ],
    portugues: [
      { q: 'Qual palavra é um substantivo próprio?', opts: ['Cadeira', 'Brasil', 'Amor', 'Correr'], ans: 1 },
      { q: 'O que é um adjetivo?', opts: ['Palavra que dá nome aos seres', 'Palavra que indica ação', 'Palavra que caracteriza', 'Palavra que liga orações'], ans: 2 },
      { q: 'Qual é o plural de "pão"?', opts: ['Pãos', 'Pães', 'Pões', 'Pãezinhos'], ans: 1 },
      { q: 'Identifique o pronome: "Ele gosta de estudar."', opts: ['Gosta', 'De', 'Estudar', 'Ele'], ans: 3 },
      { q: 'Qual é o sinônimo de "alegre"?', opts: ['Triste', 'Nervoso', 'Feliz', 'Rápido'], ans: 2 },
    ],
    historia: [
      { q: 'O que marca o início da História?', opts: ['Invenção da roda', 'Invenção da escrita', 'Descoberta do fogo', 'Revolução Agrícola'], ans: 1 },
      { q: 'Qual civilização surgiu às margens do rio Nilo?', opts: ['Mesopotâmia', 'Grécia', 'Roma', 'Egito Antigo'], ans: 3 },
      { q: 'Qual período vem antes da História Antiga?', opts: ['Idade Média', 'Pré-história', 'Idade Moderna', 'Idade Contemporânea'], ans: 1 },
      { q: 'Os faraós eram os governantes de qual povo?', opts: ['Egípcios', 'Gregos', 'Romanos', 'Persas'], ans: 0 },
      { q: 'Onde surgiu a democracia?', opts: ['Roma', 'Atenas (Grécia)', 'Egito', 'Babilônia'], ans: 1 },
    ],
    geografia: [
      { q: 'O que é paisagem na Geografia?', opts: ['Apenas áreas verdes', 'Tudo o que nossa visão alcança', 'Apenas as cidades', 'Somente florestas'], ans: 1 },
      { q: 'Qual é o maior planeta do Sistema Solar?', opts: ['Terra', 'Marte', 'Júpiter', 'Saturno'], ans: 2 },
      { q: 'O que o Equador divide?', opts: ['Hemisfério Leste e Oeste', 'Hemisfério Norte e Sul', 'Polo Norte e Polo Sul', 'Dia e Noite'], ans: 1 },
      { q: 'O Brasil fica em qual continente?', opts: ['América', 'Europa', 'África', 'Ásia'], ans: 0 },
      { q: 'O que representa as cores azul e verde no globo terrestre?', opts: ['Água e terra', 'Céu e cidades', 'Nuvens e oceanos', 'Frio e calor'], ans: 0 },
    ],
    ciencias: [
      { q: 'Qual planeta vivemos?', opts: ['Marte', 'Júpiter', 'Terra', 'Vênus'], ans: 2 },
      { q: 'O que as plantas precisam para fazer fotossíntese?', opts: ['Luz solar e água', 'Apenas terra', 'Fogo', 'Pedras'], ans: 0 },
      { q: 'O que é a atmosfera?', opts: ['A camada de água', 'A camada de terra', 'A camada de gases', 'O núcleo'], ans: 2 },
      { q: 'Qual é a estrela mais próxima da Terra?', opts: ['Lua', 'Sol', 'Marte', 'Sirius'], ans: 1 },
      { q: 'A água pode ser encontrada em quais estados?', opts: ['Sólido, líquido e gasoso', 'Apenas líquido', 'Líquido e gasoso', 'Sólido e líquido'], ans: 0 },
    ],
    idiomas: [
      { q: 'Qual destas é uma saudação informal em Inglês?', opts: ['Good Morning', 'How do you do?', 'Hi', 'Pleasure to meet you'], ans: 2 },
      { q: 'O que significa "Arrivederci" em Italiano?', opts: ['Olá', 'Adeus', 'Obrigado', 'Por favor'], ans: 1 },
      { q: 'Como se diz "Obrigado" em Japonês?', opts: ['Konichiwa', 'Sayonara', 'Arigato', 'Gomen'], ans: 2 },
      { q: 'Qual saudação coreana é usada para "Olá"?', opts: ['Annyeong', 'Kamsahamnida', 'Saranghae', 'Oppa'], ans: 0 },
    ],
    arte: [
      { q: 'Qual destas manifestações é típica da Pré-História?', opts: ['Pintura Rupestre', 'Pintura a Óleo', 'Grafite', 'Escultura Barroca'], ans: 0 },
      { q: 'Qual a cor primária obtida pela mistura de azul e amarelo?', opts: ['Verde', 'Roxo', 'Laranja', 'Vermelho'], ans: 0 }
    ],
    filosofia: [
      { q: 'O que a palavra Filosofia significa originalmente?', opts: ['Amor à sabedoria', 'Estudo da natureza', 'Poder da mente', 'Busca pela verdade'], ans: 0 },
      { q: 'Quem é conhecido por questionar tudo nas praças de Atenas?', opts: ['Sócrates', 'Platão', 'Aristóteles', 'Descartes'], ans: 0 }
    ],
    edfísica: [
      { q: 'Qual a principal finalidade do alongamento antes do exercício?', opts: ['Prevenir lesões e aumentar a flexibilidade', 'Ganhar força muscular', 'Perder calorias rapidamente', 'Dormir melhor'], ans: 0 },
      { q: 'Quantos jogadores de linha jogam no futebol de salão (Futsal) por time?', opts: ['5', '11', '6', '4'], ans: 0 }
    ]
  },
  '7ano': {
    matematica: [
      { q: 'Qual é o resultado de -5 + 8?', opts: ['-13', '3', '-3', '13'], ans: 1 },
      { q: 'Na equação 2x = 10, qual é o valor de x?', opts: ['5', '8', '12', '20'], ans: 0 },
      { q: 'Regra de sinais para multiplicação (- com -)?', opts: ['Fica negativo', 'Fica positivo', 'Fica neutro', 'Depende'], ans: 1 },
      { q: 'Um ângulo reto tem quantos graus?', opts: ['45°', '90°', '180°', '360°'], ans: 1 },
      { q: 'O dobro de -4 é?', opts: ['8', '-8', '-2', '-6'], ans: 1 },
    ],
    portugues: [
      { q: 'Qual verbo indica fenômeno da natureza?', opts: ['Correr', 'Amar', 'Chover', 'Falar'], ans: 2 },
      { q: 'Na frase "Eles estão felizes", "felizes" é um:', opts: ['Substantivo', 'Verbo', 'Adjetivo', 'Pronome'], ans: 2 },
      { q: 'O que é verbo intransitivo?', opts: ['Não precisa de complemento', 'Precisa de objeto', 'Objeto indireto', 'De ligação'], ans: 0 },
      { q: 'Identifique o advérbio em "Ele chegou ontem".', opts: ['Ele', 'Chegou', 'Ontem', 'Nenhum'], ans: 2 },
      { q: 'Qual destas é uma preposição?', opts: ['De', 'E', 'Ou', 'Mas'], ans: 0 },
    ],
    historia: [
      { q: 'Qual sistema político/econômico marcou a Idade Média?', opts: ['Capitalismo', 'Socialismo', 'Feudalismo', 'Escravismo'], ans: 2 },
      { q: 'Qual religião se expandiu no Oriente Médio na Idade Média?', opts: ['Cristianismo', 'Hinduísmo', 'Islamismo', 'Budismo'], ans: 2 },
      { q: 'Trabalhadores presos à terra no Feudalismo?', opts: ['Burgueses', 'Nobres', 'Servos', 'Cavaleiros'], ans: 2 },
      { q: 'Cruzadas foram expedições militares organizadas pela:', opts: ['Igreja Católica', 'Muçulmanos', 'Império Romano', 'Vikings'], ans: 0 },
      { q: 'Império com capital em Constantinopla?', opts: ['Bizantino', 'Persa', 'Carolíngio', 'Inca'], ans: 0 },
    ],
    geografia: [
      { q: 'O território brasileiro é dividido em quantas regiões?', opts: ['3', '4', '5', '6'], ans: 2 },
      { q: 'Qual é o maior bioma do Brasil?', opts: ['Cerrado', 'Mata Atlântica', 'Caatinga', 'Amazônia'], ans: 3 },
      { q: 'A capital do Brasil fica em qual região?', opts: ['Sudeste', 'Nordeste', 'Sul', 'Centro-Oeste'], ans: 3 },
      { q: 'Primeira atividade econômica explorada por portugueses?', opts: ['Café', 'Cana', 'Pau-brasil', 'Ouro'], ans: 2 },
      { q: 'Clima predominante no Nordeste (Sertão)?', opts: ['Equatorial', 'Semiárido', 'Tropical', 'Subtropical'], ans: 1 },
    ],
    ciencias: [
      { q: 'Qual reino engloba bactérias?', opts: ['Monera', 'Protista', 'Fungi', 'Plantae'], ans: 0 },
      { q: 'Os vírus são considerados seres vivos por todos?', opts: ['Sim', 'Não, não têm células', 'Sim, andam', 'Não, são animais'], ans: 1 },
      { q: 'O que as vacinas contêm?', opts: ['Remédios', 'Anticorpos', 'Agentes patógenos mortos/enfraquecidos', 'Vitaminas'], ans: 2 },
      { q: 'Doença causada por vírus e transmitida pelo Aedes aegypti?', opts: ['Malária', 'Dengue', 'Tuberculose', 'Cólera'], ans: 1 },
      { q: 'Fungos e bactérias têm papel ecológico de:', opts: ['Produtores', 'Consumidores', 'Decompositores', 'Predadores'], ans: 2 },
    ],
    idiomas: [
      { q: '"Where are you from?" pergunta:', opts: ['Qual seu nome?', 'De onde você é?', 'Para onde você vai?', 'O que você faz?'], ans: 1 },
      { q: 'Em Alemão, como se diz "Bom dia"?', opts: ['Guten Tag', 'Hallo', 'Danke', 'Bitte'], ans: 0 },
      { q: 'O que significa "Ni Hao" em Chinês?', opts: ['Adeus', 'Obrigado', 'Olá', 'Desculpe'], ans: 2 },
      { q: 'Como se diz "Por favor" em Espanhol?', opts: ['Gracias', 'De nada', 'Por favor', 'Lo siento'], ans: 2 },
    ],
    arte: [
      { q: 'Qual civilização produzia cerâmicas super decoradas na ilha de Marajó?', opts: ['Cultura Marajoara', 'Astecas', 'Incas', 'Romanos'], ans: 0 },
      { q: 'Qual destas é uma arte plumária indígena?', opts: ['Caciques e mantos de penas', 'Pinturas rupestres', 'Vasos de argila', 'Vitrais de igrejas'], ans: 0 }
    ],
    filosofia: [
      { q: 'O que marca a passagem do Mito para a Razão na Grécia?', opts: ['Nascimento da Filosofia', 'A invenção da escrita', 'As guerras médicas', 'O teatro grego'], ans: 0 },
      { q: 'Os mitos gregos eram usados principalmente para:', opts: ['Explicar fenômenos da natureza e origens do mundo', 'Divertir as crianças', 'Registrar a história real', 'Fazer comércio'], ans: 0 }
    ],
    edfísica: [
      { q: 'Qual esporte coletivo é jogado apenas com as mãos e tem como alvo uma cesta?', opts: ['Basquetebol', 'Voleibol', 'Handebol', 'Futebol'], ans: 0 },
      { q: 'No voleibol, quantos toques no máximo um time pode dar na bola antes de passá-la?', opts: ['3', '4', '2', '5'], ans: 0 }
    ]
  },
  '8ano': {
    matematica: [
      { q: 'O que é um polinômio?', opts: ['Figura geométrica', 'Expressão com monômios', 'Número primo', 'Fração'], ans: 1 },
      { q: 'Soma dos ângulos internos de um quadrilátero?', opts: ['180°', '360°', '90°', '270°'], ans: 1 },
      { q: 'Em 2x + 3y = 10, x e y são:', opts: ['Constantes', 'Coeficientes', 'Incógnitas / Variáveis', 'Expoentes'], ans: 2 },
      { q: 'Polígono de 6 lados?', opts: ['Pentágono', 'Heptágono', 'Hexágono', 'Octógono'], ans: 2 },
      { q: 'Qual o valor de 5²?', opts: ['10', '25', '125', '50'], ans: 1 },
    ],
    portugues: [
      { q: 'Qual o sujeito da frase: "Choveu muito ontem"?', opts: ['Choveu', 'Muito', 'Ontem', 'Inexistente'], ans: 3 },
      { q: 'Na frase "A menina comprou um livro", o objeto direto é:', opts: ['A menina', 'Comprou', 'Um livro', 'Não há'], ans: 2 },
      { q: 'O que é predicado?', opts: ['Tudo que se declara do sujeito', 'O núcleo', 'Adjetivo', 'Preposição'], ans: 0 },
      { q: 'Adjunto adnominal em "As casas velhas caíram".', opts: ['Caíram', 'As e velhas', 'Casas', 'As'], ans: 1 },
      { q: 'Oração sem sujeito ocorre com verbos indicando:', opts: ['Ação', 'Estado', 'Fenômeno da natureza', 'Desejo'], ans: 2 },
    ],
    historia: [
      { q: 'A Revolução Industrial começou em qual país?', opts: ['França', 'Inglaterra', 'EUA', 'Alemanha'], ans: 1 },
      { q: 'Movimento intelectual do séc. XVIII que defendia a razão?', opts: ['Renascimento', 'Romantismo', 'Iluminismo', 'Absolutismo'], ans: 2 },
      { q: 'Revolução que influenciou a Independência do Brasil?', opts: ['Russa', 'Francesa', 'Industrial', 'Cubana'], ans: 1 },
      { q: 'O que foi a Inconfidência Mineira?', opts: ['Revolta de escravos', 'Movimento republicano em MG', 'Guerra em SP', 'Revolta indígena'], ans: 1 },
      { q: 'Quem declarou a independência do Brasil?', opts: ['Tiradentes', 'Dom João VI', 'Deodoro da Fonseca', 'Dom Pedro I'], ans: 3 },
    ],
    geografia: [
      { q: 'América é dividida historicamente em:', opts: ['Norte, Central, Sul', 'Latina e Anglo-Saxônica', 'Ocidental e Oriental', 'Rica e Pobre'], ans: 1 },
      { q: 'País com maior economia da América?', opts: ['Brasil', 'Canadá', 'México', 'EUA'], ans: 3 },
      { q: 'O que é êxodo rural?', opts: ['Da cidade para o campo', 'Do campo para a cidade', 'Entre países', 'Sazonal'], ans: 1 },
      { q: 'O Mercosul é um:', opts: ['Bloco Econômico', 'Aliança Militar', 'Empresa', 'País'], ans: 0 },
      { q: 'Floresta Amazônica fica na:', opts: ['América do Norte', 'América Central', 'América do Sul', 'África'], ans: 2 },
    ],
    ciencias: [
      { q: 'Sistema de transporte de nutrientes?', opts: ['Respiratório', 'Digestório', 'Cardiovascular', 'Nervoso'], ans: 2 },
      { q: 'Estômago faz parte do sistema:', opts: ['Nervoso', 'Respiratório', 'Digestório', 'Excretor'], ans: 2 },
      { q: 'Órgão principal do Sistema Respiratório?', opts: ['Coração', 'Pulmão', 'Fígado', 'Rins'], ans: 1 },
      { q: 'União de espermatozoide com óvulo?', opts: ['Menstruação', 'Fecundação', 'Ovulação', 'Puberdade'], ans: 1 },
      { q: 'Glândula "mestre" do corpo humano?', opts: ['Tireoide', 'Pâncreas', 'Hipófise', 'Adrenal'], ans: 2 },
    ],
    idiomas: [
      { q: 'Qual o significado de "To be or not to be"?', opts: ['Ter ou não ter', 'Ser ou não ser', 'Ir ou não ir', 'Ver ou não ver'], ans: 1 },
      { q: 'Em Italiano, como se diz "Macarrão"?', opts: ['Pasta', 'Pizza', 'Pane', 'Pesce'], ans: 0 },
      { q: 'Qual termo japonês significa "Desculpe"?', opts: ['Arigato', 'Gomen', 'Hai', 'Iie'], ans: 1 },
      { q: 'O que significa "Saranghae" em Coreano?', opts: ['Olá', 'Obrigado', 'Eu te amo', 'Adeus'], ans: 2 },
    ],
    arte: [
      { q: 'Quem pintou a famosa obra "Monalisa"?', opts: ['Leonardo da Vinci', 'Michelangelo', 'Rafael Sanzio', 'Donatello'], ans: 0 },
      { q: 'O que o Renascimento Artístico valorizava muito?', opts: ['O homem e a proporção simétrica (antropocentrismo)', 'Apenas temas divinos e planos sem profundidade', 'Abstração total e cores frias', 'Uso exclusivo de colagens'], ans: 0 }
    ],
    filosofia: [
      { q: 'Qual a célebre frase atribuída a Sócrates?', opts: ['Só sei que nada sei', 'Penso, logo existo', 'O homem é o lobo do homem', 'Conhece-te a ti mesmo'], ans: 0 },
      { q: 'O método socrático de fazer perguntas para parir ideias chama-se:', opts: ['Maiêutica', 'Sofismo', 'Dialética', 'Metafísica'], ans: 0 }
    ],
    edfísica: [
      { q: 'Qual nutriente é a principal fonte de energia rápida para o corpo?', opts: ['Carboidratos', 'Proteínas', 'Gorduras', 'Vitaminas'], ans: 0 },
      { q: 'Qual o papel principal das proteínas no nosso organismo?', opts: ['Construção e reparação de tecidos/músculos', 'Fornecer energia imediata', 'Transportar oxigênio apenas', 'Regular a temperatura corporal'], ans: 0 }
    ]
  },
  '9ano': {
    matematica: [
      { q: 'Qual a fórmula de Bhaskara?', opts: ['x = (-b ± √Δ) / 2a', 'a² = b² + c²', 'A = π.r²', 'y = ax + b'], ans: 0 },
      { q: 'Teorema de Pitágoras aplica-se a triângulos:', opts: ['Equilátero', 'Isósceles', 'Retângulo', 'Escaleno'], ans: 2 },
      { q: 'Como calcular probabilidade?', opts: ['Favoráveis / Possíveis', 'Soma de casos', 'Favoráveis x Possíveis', 'Possíveis - Favoráveis'], ans: 0 },
      { q: 'Gráfico de função de 2º grau é uma:', opts: ['Reta', 'Parábola', 'Hipérbole', 'Circunferência'], ans: 1 },
      { q: 'Em x² - 4 = 0, quais os valores de x?', opts: ['Apenas 2', '2 e -2', 'Apenas 4', '4 e -4'], ans: 1 },
    ],
    portugues: [
      { q: '"Estudou, logo passou" é coordenada:', opts: ['Aditiva', 'Adversativa', 'Conclusiva', 'Explicativa'], ans: 2 },
      { q: 'Conjunção "mas" indica:', opts: ['Adição', 'Adversidade', 'Conclusão', 'Alternativa'], ans: 1 },
      { q: 'Oração substantiva exerce função de:', opts: ['Adjetivo', 'Substantivo', 'Advérbio', 'Preposição'], ans: 1 },
      { q: 'Figura de linguagem em "Rio de lágrimas"?', opts: ['Metáfora', 'Eufemismo', 'Hipérbole', 'Ironia'], ans: 2 },
      { q: 'Crase é fusão de:', opts: ['Dois verbos', 'Preposição a + artigo a', 'Pronome + verbo', 'Vogais quaisquer'], ans: 1 },
    ],
    historia: [
      { q: 'Período da Primeira Guerra Mundial?', opts: ['1914-1918', '1939-1945', '1889-1891', '1950-1953'], ans: 0 },
      { q: 'Líder principal da Revolução Russa de 1917?', opts: ['Stalin', 'Lênin', 'Nicolau II', 'Trotsky'], ans: 1 },
      { q: 'Crise de 1929 foi marcada por:', opts: ['Segunda Guerra', 'Quebra da Bolsa de NY', 'Fim do Império Russo', 'Independência da Índia'], ans: 1 },
      { q: 'Governo de Getúlio Vargas 1937-1945?', opts: ['Governo Provisório', 'República Velha', 'Estado Novo', 'Era Populista'], ans: 2 },
      { q: 'Aliança contra o Eixo na Segunda Guerra?', opts: ['Tríplice Entente', 'Aliados', 'Pacto de Varsóvia', 'OTAN'], ans: 1 },
    ],
    geografia: [
      { q: 'Globalização significa:', opts: ['Fechamento', 'Integração mundial', 'Dominação militar', 'Comércio local'], ans: 1 },
      { q: 'Europa e Ásia formam a:', opts: ['Eurásia', 'Gondwana', 'Pangeia', 'América'], ans: 0 },
      { q: 'Guerra Fria foi entre:', opts: ['EUA e China', 'Alemanha e Inglaterra', 'EUA e União Soviética', 'França e Rússia'], ans: 2 },
      { q: 'Maior bloco econômico da Europa?', opts: ['NAFTA', 'Mercosul', 'União Europeia', 'ASEAN'], ans: 2 },
      { q: 'Maior população da Ásia?', opts: ['Índia', 'Rússia', 'Japão', 'China'], ans: 3 },
    ],
    fisica: [
      { q: 'A Cinemática estuda:', opts: ['Causa do movimento', 'O movimento em si', 'Temperatura', 'Eletricidade'], ans: 1 },
      { q: '100km em 2 horas. Velocidade média?', opts: ['100 km/h', '200 km/h', '50 km/h', '20 km/h'], ans: 2 },
      { q: '1ª Lei de Newton (Inércia)?', opts: ['Ação/Reação', 'F = m.a', 'Corpo em repouso tende a continuar', 'Energia não se perde'], ans: 2 },
      { q: 'Aceleração mede a variação da:', opts: ['Distância', 'Massa', 'Velocidade', 'Força'], ans: 2 },
      { q: 'Unidade de medida do tempo no SI?', opts: ['Hora', 'Minuto', 'Segundo', 'Dia'], ans: 2 },
    ],
    quimica: [
      { q: 'Partículas mais afastadas e agitadas:', opts: ['Sólido', 'Líquido', 'Gasoso', 'Coloide'], ans: 2 },
      { q: 'Átomo é formado por:', opts: ['Só prótons', 'Prótons, nêutrons e elétrons', 'Só elétrons', 'Água e ar'], ans: 1 },
      { q: 'Elétrons ficam na:', opts: ['Núcleo', 'Com nêutrons', 'Eletrosfera', 'Qualquer lugar'], ans: 2 },
      { q: 'Na tabela periódica, colunas são:', opts: ['Períodos', 'Famílias/Grupos', 'Linhas', 'Séries'], ans: 1 },
      { q: 'Átomo que perde elétron torna-se:', opts: ['Ânion', 'Cátion', 'Nêutron', 'Isótopo'], ans: 1 },
    ],
    biologia: [
      { q: 'Qual a unidade básica da vida?', opts: ['Tecido', 'Órgão', 'Célula', 'Átomo'], ans: 2 },
      { q: 'Onde fica guardado o DNA na célula eucarionte?', opts: ['Citoplasma', 'Núcleo', 'Ribossomo', 'Membrana'], ans: 1 },
      { q: 'Quem é considerado o pai da genética?', opts: ['Darwin', 'Mendel', 'Lamarck', 'Einstein'], ans: 1 },
      { q: 'O que é a fotossíntese?', opts: ['Respiração animal', 'Produção de alimento pelas plantas', 'Decomposição', 'Digestão'], ans: 1 },
      { q: 'Qual gás é essencial para nossa respiração?', opts: ['Nitrogênio', 'Gás Carbônico', 'Oxigênio', 'Hidrogênio'], ans: 2 },
    ],
    idiomas: [
      { q: 'Significado de "Il fait beau" em Francês?', opts: ['Está chovendo', 'O tempo está bom', 'Está frio', 'Está escuro'], ans: 1 },
      { q: 'Em Chinês, "Xie Xie" significa:', opts: ['Olá', 'Adeus', 'Obrigado', 'Sim'], ans: 2 },
      { q: 'Como se diz "Eu estou com fome" em Japonês?', opts: ['Onaka ga suita', 'Oishii', 'Itadakimasu', 'Gochisousama'], ans: 0 },
      { q: 'Qual o plural de "Der" em Alemão?', opts: ['Die', 'Das', 'Den', 'Dem'], ans: 0 },
    ],
    arte: [
      { q: 'Quem pintou o quadro "Abaporu", símbolo do modernismo brasileiro?', opts: ['Tarsila do Amaral', 'Anita Malfatti', 'Di Cavalcanti', 'Candido Portinari'], ans: 0 },
      { q: 'Em qual ano ocorreu a Semana de Arte Moderna em São Paulo?', opts: ['1922', '1930', '1918', '1945'], ans: 0 }
    ],
    filosofia: [
      { q: 'Qual área da filosofia estuda o comportamento humano e as regras do agir bem?', opts: ['Ética / Filosofia Moral', 'Epistemologia', 'Estética', 'Lógica'], ans: 0 },
      { q: 'Qual a diferença básica entre Ética e Moral?', opts: ['Ética é a reflexão teórica; Moral são as regras culturais e práticas', 'Moral é científica e Ética é religiosa', 'Não há diferença alguma', 'Ética é imposta por lei e Moral é individual'], ans: 0 }
    ],
    edfísica: [
      { q: 'Qual o gás que nossos músculos consomem em grande quantidade no exercício aeróbico?', opts: ['Oxigênio', 'Gás Carbônico', 'Nitrogênio', 'Hidrogênio'], ans: 0 },
      { q: 'O aumento dos batimentos cardíacos durante a corrida serve para:', opts: ['Bombear mais sangue rico em oxigênio para os músculos ativos', 'Diminuir a temperatura corporal', 'Produzir mais adrenalina apenas', 'Evitar o cansaço do pulmão'], ans: 0 }
    ]
  }
};

// ── NAVIGATION ─────────────────────────────────────────
function goTo(screenId) {
  const current = document.querySelector('.screen.active');
  const next = document.getElementById(screenId);
  if (!next || current === next) return;
  if (current) {
    current.classList.add('slide-out');
    setTimeout(() => current.classList.remove('active', 'slide-out'), 350);
  }
  state.history.push(current ? current.id : null);
  next.classList.add('active');
  // scroll to top
  const main = next.querySelector('.app-main');
  if (main) main.scrollTop = 0;
}

function goBack() {
  const prev = state.history.pop();
  if (prev) goTo(prev);
}

function navBack() {
  goBack();
}

function navTo(btn, screenId) {
  // Update active state
  const nav = btn ? btn.closest('.bottom-nav') : null;
  if (nav) {
    nav.querySelectorAll('.nav-item').forEach(b => b.classList.remove('active'));
    if (btn) btn.classList.add('active');
  }
  goTo(screenId);
}

// ── SPLASH → WELCOME ──────────────────────────────────
function initSplash() {
  setTimeout(() => {
    goTo('screen-welcome');
  }, 2800);
}

// ── NAVIGATION UTILITY ─────────────────────────────────
function navigateToSubjectAulas(subject) {
  if (!subject) return;

  // Ativa o botão da bottom nav de aulas em todas as bottom-navs individualmente
  document.querySelectorAll('.bottom-nav').forEach(nav => {
    nav.querySelectorAll('.nav-item').forEach(b => {
      const screen = b.dataset.screen || b.getAttribute('onclick');
      if (screen && (screen.includes('screen-aulas') || b.dataset.screen === 'screen-aulas')) {
        nav.querySelectorAll('.nav-item').forEach(x => x.classList.remove('active'));
        b.classList.add('active');
      }
    });
  });

  goTo('screen-aulas');

  // Clica no filtro equivalente na tela de Aulas programaticamente
  setTimeout(() => {
    const aulasSubjBtn = document.querySelector(`#screen-aulas .subj-filter[data-filter="${subject}"]`);
    if (aulasSubjBtn) {
      aulasSubjBtn.click();
    }
  }, 100);
}

// ── SUBJECTS & GRADES FILTER ────────────────────────────
function initFilters() {
  document.querySelectorAll('.subject-nav').forEach(nav => {
    // Verifica se esta barra de navegação de matérias é a da página inicial (Dashboard)
    const isDashboardNav = nav.id === 'subject-nav' || nav.closest('#screen-dashboard') !== null;

    nav.querySelectorAll('.subj-filter').forEach(btn => {
      // Ignora abas de série (6º, 7º, 8º, 9º ano)
      if (btn.dataset.grade) return;

      btn.addEventListener('click', () => {
        const filter = btn.dataset.filter;
        if (!filter) return;

        if (isDashboardNav) {
          navigateToSubjectAulas(filter);
          return;
        }

        // --- Lógica de filtragem padrão para a tela de Aulas ---
        nav.querySelectorAll('.subj-filter').forEach(b => b.classList.remove('active'));
        btn.classList.add('active');

        // Filtra a lista de aulas (.ll-item)
        const lessons = document.querySelectorAll('.ll-item');
        lessons.forEach(item => {
          if (filter === 'all' || item.dataset.subject === filter) {
            item.style.display = 'flex';
          } else {
            item.style.display = 'none';
          }
        });

        // Oculta a seção de trilha visual se não for matemática/todos
        const trilha = document.querySelector('.trilha-section');
        if (trilha) {
          trilha.style.display = (filter === 'all' || filter === 'matematica') ? 'block' : 'none';
        }

        // --- Exibição/Ajuste do Banner do Tutor IA ---
        const banner = document.getElementById('ai-tutor-banner');
        if (banner) {
          if (filter === 'all') {
            banner.classList.add('hidden');
          } else {
            const info = subjectInfoMap[filter] || { name: filter, emoji: '🦉' };
            document.getElementById('ai-banner-subject').textContent = info.name;
            const avatar = banner.querySelector('.ai-avatar-emoji');
            if (avatar) avatar.textContent = info.emoji;
            banner.dataset.currentSubject = filter;
            banner.classList.remove('hidden');
          }
        }
      });
    });
  });

  // Filtros de série (6º, 7º, 8º, 9º ano) na tela de Aulas
  document.querySelectorAll('.grade-tab').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.grade-tab').forEach(b => b.classList.remove('active'));
      btn.classList.add('active');
      const grade = btn.dataset.grade;
      state.currentGrade = grade;
      
      // Esconde todos os conteúdos de séries
      document.querySelectorAll('.grade-content').forEach(el => el.style.display = 'none');
      // Mostra o conteúdo da série selecionada
      const content = document.getElementById(`content-${grade}`);
      if (content) content.style.display = 'block';
    });
  });
}

// ── AUTH ───────────────────────────────────────────────
function initAuth() {
  // Cadastro
  document.getElementById('btn-cadastro').addEventListener('click', () => goTo('screen-cadastro'));
  document.getElementById('btn-login').addEventListener('click', () => goTo('screen-login'));

  document.getElementById('form-cadastro').addEventListener('submit', (e) => {
    e.preventDefault();
    const nome = document.getElementById('cad-nome').value.trim();
    const email = document.getElementById('cad-email').value.trim();
    const nascimento = document.getElementById('cad-nascimento').value;
    if (!nome || !email || !nascimento) {
      showToast('⚠️ Preencha todos os campos!');
      return;
    }
    const age = calcAge(nascimento);
    state.user = { nome, email, age };
    state.xp = 0;
    state.streak = 1;
    state.level = 1;
    showToast('🎉 Conta criada com sucesso!');
    setTimeout(() => startDiagnostico(), 800);
  });

  // Login
  document.getElementById('form-login').addEventListener('submit', (e) => {
    e.preventDefault();
    const email = document.getElementById('log-email').value.trim();
    const senha = document.getElementById('log-senha').value;
    if (!email || !senha) {
      showToast('⚠️ Preencha e-mail e senha!');
      return;
    }
    // Demo login
    state.user = { nome: 'Ana Luíza', email, age: 14 };
    state.xp = 1250;
    state.streak = 7;
    state.level = 5;
    showToast('✅ Bem-vinda de volta!');
    setTimeout(() => enterDashboard(), 800);
  });
}

function calcAge(dateStr) {
  const birth = new Date(dateStr);
  const now = new Date();
  let age = now.getFullYear() - birth.getFullYear();
  const m = now.getMonth() - birth.getMonth();
  if (m < 0 || (m === 0 && now.getDate() < birth.getDate())) age--;
  return age;
}

// ── DIAGNÓSTICO ────────────────────────────────────────
let diagStep = 1;
const diagTotal = 5;

function startDiagnostico() {
  diagStep = 1;
  updateDiagProgress();
  goTo('screen-diagnostico');
}

function updateDiagProgress() {
  const pct = ((diagStep - 1) / diagTotal) * 100;
  document.getElementById('diag-fill').style.width = pct + '%';
  document.getElementById('diag-step-label').textContent = `Passo ${diagStep} de ${diagTotal}`;
}

function nextDiagStep() {
  const current = document.querySelector(`.diag-step[data-step="${diagStep}"]`);
  if (current) current.classList.remove('active');

  diagStep++;
  if (diagStep > diagTotal) {
    startGenerating();
    return;
  }
  updateDiagProgress();
  const next = document.querySelector(`.diag-step[data-step="${diagStep}"]`);
  if (next) next.classList.add('active');
}

function initDiagnostico() {
  // Age buttons
  document.querySelectorAll('.age-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.age-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.diagData.age = btn.dataset.age;
      setTimeout(nextDiagStep, 400);
    });
  });

  // Grade options
  document.querySelectorAll('.opt-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.opt-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.diagData.grade = btn.dataset.val;
      setTimeout(nextDiagStep, 400);
    });
  });

  // Subjects (multi-select)
  document.querySelectorAll('.subj-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      btn.classList.toggle('selected');
      const sel = [...document.querySelectorAll('.subj-btn.selected')].map(b => b.dataset.subj);
      state.diagData.subjects = sel;
    });
  });

  // Time options
  document.querySelectorAll('.time-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.time-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.diagData.time = btn.dataset.time;
      setTimeout(nextDiagStep, 400);
    });
  });

  // Goal options
  document.querySelectorAll('.goal-btn').forEach(btn => {
    btn.addEventListener('click', () => {
      document.querySelectorAll('.goal-btn').forEach(b => b.classList.remove('selected'));
      btn.classList.add('selected');
      state.diagData.goal = btn.dataset.goal;
      setTimeout(() => startGenerating(), 600);
    });
  });
}

// ── GENERATING SCREEN ─────────────────────────────────
function startGenerating() {
  goTo('screen-gerando');
  const steps = ['ai-s2', 'ai-s3', 'ai-s4'];
  let i = 0;
  const interval = setInterval(() => {
    if (i < steps.length) {
      const el = document.getElementById(steps[i]);
      el.classList.add('active-loading');
      setTimeout(() => {
        el.classList.remove('active-loading');
        el.classList.add('done');
        el.textContent = el.textContent.replace('⏳', '✓');
      }, 700);
      i++;
    } else {
      clearInterval(interval);
      setTimeout(() => enterDashboard(), 800);
    }
  }, 900);
}

// ── DASHBOARD ─────────────────────────────────────────
function enterDashboard() {
  const nome = state.user ? state.user.nome : 'Estudante';
  const firstName = nome.split(' ')[0];

  // Update header
  const nameEl = document.getElementById('dash-user-name');
  if (nameEl) nameEl.textContent = firstName;

  const avatarEl = document.getElementById('dash-avatar');
  if (avatarEl) {
    if (state.avatarEmoji) {
      avatarEl.textContent = state.avatarEmoji;
      avatarEl.style.fontSize = '1.5rem';
      avatarEl.style.background = 'transparent';
      avatarEl.style.border = `3px solid ${state.avatarColor}`;
    } else {
      document.getElementById('dash-avatar-letter').textContent = firstName[0].toUpperCase();
    }
  }

  // XP and streak
  const xpEls = document.querySelectorAll('[id$="-xp"]');
  xpEls.forEach(el => { el.textContent = state.xp.toLocaleString('pt-BR'); });
  const streakEl = document.getElementById('dash-streak');
  if (streakEl) streakEl.textContent = state.streak;

  // Progresso
  updateProgressScreen();

  goTo('screen-dashboard');
  scheduleNotification();
}

// ── LESSON PLAYER ─────────────────────────────────────
let currentLessonSubject = 'matematica';
let currentLessonTitle = 'Geometria Plana';

function openLesson(title, subject) {
  currentLessonSubject = subject;
  currentLessonTitle = title;

  const subjectMap = {
    matematica: 'Matemática', portugues: 'Português',
    ciencias: 'Ciências', ingles: 'Inglês',
    historia: 'História', geografia: 'Geografia',
    fisica: 'Física', quimica: 'Química', biologia: 'Biologia',
    idiomas: 'Idiomas'
  };
  document.getElementById('player-lesson-title').textContent = title;
  document.getElementById('player-subject-tag').textContent = subjectMap[subject] || subject;
  document.getElementById('player-lesson-sub').textContent = getSubtitle(title);

  // Animate progress bar
  const fill = document.getElementById('player-fill');
  if (fill) {
    fill.style.width = '0%';
    setTimeout(() => { fill.style.width = '40%'; }, 300);
  }

  goTo('screen-aula-player');
}

function getSubtitle(title) {
  const map = {
    'Geometria Plana': 'Triângulos e suas propriedades',
    'Redação': 'Estrutura e argumentação',
    'Células': 'A menor unidade da vida',
    'Phrasal Verbs': 'Os mais usados no cotidiano',
    'Revolução Industrial': 'Causas, fases e consequências',
    'Frações': 'Operações com frações',
    'Decimais': 'Números decimais',
    'Geometria': 'Figuras planas',
  };
  return map[title] || 'Conteúdo educacional interativo';
}

function completeLesson() {
  const xpGain = 30;
  state.xp += xpGain;
  showXpPopup(xpGain, 'Aula concluída! 📚');
  updateAllXP();
  setTimeout(() => {
    showToast('🎉 Aula concluída! +30 XP');
    goBack();
  }, 1800);
}

function toggleFavorite(btn) {
  const isFav = btn.textContent === '❤️';
  btn.textContent = isFav ? '🤍' : '❤️';
  showToast(isFav ? 'Removido dos favoritos' : '❤️ Adicionado aos favoritos!');
}

function startQuizFromLesson() {
  const map = {
    matematica: '➗', portugues: '📖', ciencias: '🔬', ingles: '🇬🇧',
    historia: '🏛️', geografia: '🌍', fisica: '⚡', quimica: '🧪', biologia: '🧬'
  };
  const icon = map[currentLessonSubject] || '📝';
  const headerSubj = document.querySelector('.quiz-subject');
  if (headerSubj) headerSubj.textContent = icon + ' ' + currentLessonTitle;
  
  loadQuiz(currentLessonSubject);
  goTo('screen-exercicios');
}

// ── QUIZ SYSTEM ───────────────────────────────────────
let quizTimerInterval = null;

function initQuiz() {
  loadQuiz('matematica');
}

function loadQuiz(subject) {
  const gradeQs = quizDB[state.currentGrade] || quizDB['6ano'];
  let qs = gradeQs[subject] || gradeQs.matematica;
  // If no questions exist for this subject in this grade, fallback
  if(!qs) qs = gradeQs.matematica;

  state.quiz.questions = shuffleArray([...qs]);
  state.quiz.current = 0;
  state.quiz.score = 0;
  state.quiz.answered = false;
  showQuestion();
}

function showQuestion() {
  const { questions, current } = state.quiz;
  if (current >= questions.length) {
    endQuiz();
    return;
  }
  const q = questions[current];
  const total = questions.length;

  document.getElementById('quiz-q-num').textContent = `Questão ${current + 1} de ${total}`;
  document.getElementById('quiz-prog-fill').style.width = `${((current) / total) * 100}%`;
  document.getElementById('question-text').textContent = q.q;

  const grid = document.getElementById('options-grid');
  grid.innerHTML = '';
  // Shuffle options display
  const indices = shuffleArray([0, 1, 2, 3]);
  indices.forEach(i => {
    const btn = document.createElement('button');
    btn.className = 'opt-answer';
    btn.textContent = q.opts[i];
    const isCorrect = i === q.ans;
    btn.dataset.correct = isCorrect ? 'true' : 'false';
    btn.addEventListener('click', () => answerQ(btn));
    grid.appendChild(btn);
  });

  // Show area, hide result
  document.getElementById('quiz-area').classList.remove('hidden');
  document.getElementById('quiz-result').classList.add('hidden');

  // Timer
  resetQuizTimer();
  state.quiz.answered = false;
}

function answerQ(btn) {
  if (state.quiz.answered) return;
  state.quiz.answered = true;
  clearInterval(quizTimerInterval);

  const isCorrect = btn.dataset.correct === 'true';
  const xpGainPerQuestion = 16 * (state.quiz.isChallenge ? 2 : 1);
  if (isCorrect) {
    btn.classList.add('correct');
    state.quiz.score++;
    showToast(`✅ Correto! +${xpGainPerQuestion} XP`);
  } else {
    btn.classList.add('wrong');
    // Show correct
    document.querySelectorAll('.opt-answer').forEach(b => {
      if (b.dataset.correct === 'true') b.classList.add('correct');
    });
    showToast('❌ Ops! Resposta errada.');
  }

  // Disable all
  document.querySelectorAll('.opt-answer').forEach(b => b.style.pointerEvents = 'none');

  setTimeout(() => {
    state.quiz.current++;
    showQuestion();
  }, 1400);
}

function endQuiz() {
  clearInterval(quizTimerInterval);
  const { score, questions, isChallenge } = state.quiz;
  const total = questions.length;
  const xpGain = score * 16 * (isChallenge ? 2 : 1);
  state.xp += xpGain;
  updateAllXP();

  document.getElementById('quiz-area').classList.add('hidden');
  const result = document.getElementById('quiz-result');
  result.classList.remove('hidden');

  const pct = (score / total) * 100;
  let icon = '😊', title = 'Bom trabalho!';
  if (isChallenge) {
    if (pct === 100) { icon = '⚡🏆'; title = 'Desafio Lendário!'; }
    else if (pct >= 80) { icon = '⚡🎉'; title = 'Desafio Vencido!'; }
    else { icon = '⚡💪'; title = 'Desafio Concluído!'; }
  } else {
    if (pct === 100) { icon = '🏆'; title = 'Perfeito!'; }
    else if (pct >= 80) { icon = '🎉'; title = 'Parabéns!'; }
    else if (pct >= 60) { icon = '👍'; title = 'Muito bom!'; }
    else if (pct < 40) { icon = '💪'; title = 'Continue tentando!'; }
  }

  document.getElementById('result-icon').textContent = icon;
  document.getElementById('result-title').textContent = title;
  document.getElementById('result-msg').textContent = isChallenge 
    ? `Desafio Diário concluído! Você acertou ${score} de ${total} questões sob pressão com XP DUPLO!`
    : `Você acertou ${score} de ${total} questões!`;
  document.getElementById('result-xp').textContent = xpGain;

  if (xpGain > 0) showXpPopup(xpGain, isChallenge ? 'Desafio Diário! ⚡' : title);
  
  if (isChallenge) {
    state.dailyChallenge.completed = true;
    const completedCountEl = document.getElementById('challenge-completed-count');
    if (completedCountEl) {
      completedCountEl.textContent = parseInt(completedCountEl.textContent) + 1;
    }
    showToast('🏆 Parabéns por completar o Desafio Diário!');
  }
}

function restartQuiz() {
  loadQuiz(currentLessonSubject);
}

function resetQuizTimer() {
  clearInterval(quizTimerInterval);
  const duration = state.quiz.isChallenge ? 15 : 30;
  state.quiz.timeLeft = duration;
  const timerEl = document.getElementById('quiz-timer');
  if (timerEl) timerEl.textContent = duration;
  quizTimerInterval = setInterval(() => {
    state.quiz.timeLeft--;
    if (timerEl) timerEl.textContent = state.quiz.timeLeft;
    if (state.quiz.timeLeft <= 0) {
      clearInterval(quizTimerInterval);
      if (!state.quiz.answered) {
        showToast('⏱️ Tempo esgotado!');
        state.quiz.answered = true;
        document.querySelectorAll('.opt-answer').forEach(b => {
          if (b.dataset.correct === 'true') b.classList.add('correct');
          b.style.pointerEvents = 'none';
        });
        setTimeout(() => {
          state.quiz.current++;
          showQuestion();
        }, 1500);
      }
    }
  }, 1000);
}

// ── PERFIL ────────────────────────────────────────────
function updateProgressScreen() {
  if (!state.user) return;
  const nome = state.user.nome.split(' ')[0];

  // Progresso
  const el1 = document.getElementById('prog-user-name');
  const el2 = document.getElementById('prog-avatar-letter');
  if (el1) el1.textContent = nome;
  if (el2) el2.textContent = nome[0].toUpperCase();

  // Streak
  const streakStat = document.getElementById('stat-streak');
  if (streakStat) streakStat.textContent = state.streak;

  // Perfil
  const perfNome = document.getElementById('perf-user-name');
  const perfEmail = document.getElementById('perf-user-email');
  const perfAvatarL = document.getElementById('perf-avatar-letter');
  const perfInfoNome = document.getElementById('perf-info-nome');
  const perfInfoEmail = document.getElementById('perf-info-email');

  if (perfNome) perfNome.textContent = state.user.nome;
  if (perfEmail) perfEmail.textContent = state.user.email;
  if (perfAvatarL) {
    if (state.avatarEmoji) {
      const perfAv = document.getElementById('perf-avatar');
      if (perfAv) perfAv.textContent = state.avatarEmoji;
    } else {
      perfAvatarL.textContent = nome[0].toUpperCase();
    }
  }
  if (perfInfoNome) perfInfoNome.textContent = state.user.nome;
  if (perfInfoEmail) perfInfoEmail.textContent = state.user.email;

  // Update perfil chips dynamically
  const chips = document.querySelectorAll('#screen-perfil .perf-chip');
  if (chips.length >= 3) {
    chips[0].innerHTML = `🏅 Nível ${state.level}`;
    chips[1].innerHTML = `⭐ ${state.xp.toLocaleString('pt-BR')} XP`;
    chips[2].innerHTML = `🔥 ${state.streak} dias`;
  }
}

// ── AVATAR ────────────────────────────────────────────
function openAvatarPicker() {
  const picker = document.getElementById('avatar-picker');
  if (picker) picker.classList.remove('hidden');
}

function closeAvatarPicker() {
  const picker = document.getElementById('avatar-picker');
  if (picker) picker.classList.add('hidden');
}

function selectAvatar(emoji, color) {
  state.avatarEmoji = emoji;
  state.avatarColor = color;

  document.querySelectorAll('.av-opt').forEach(b => b.classList.remove('selected'));
  event.currentTarget && event.currentTarget.classList.add('selected');

  // Update perfil
  const perfAv = document.getElementById('perf-avatar');
  if (perfAv) { perfAv.textContent = emoji; }

  // Update dash avatar
  const dashAv = document.getElementById('dash-avatar');
  if (dashAv) {
    dashAv.textContent = emoji;
    dashAv.style.fontSize = '1.5rem';
    dashAv.style.background = 'none';
    dashAv.style.border = `3px solid ${color}`;
  }

  showToast('Avatar atualizado! ' + emoji);
  setTimeout(closeAvatarPicker, 600);
}

// ── SETTINGS ──────────────────────────────────────────
function toggleNotif() {
  state.notifEnabled = !state.notifEnabled;
  const toggle = document.getElementById('toggle-notif');
  if (toggle) toggle.classList.toggle('active', state.notifEnabled);
  showToast(state.notifEnabled ? '🔔 Notificações ativadas' : '🔕 Notificações desativadas');
}

function toggleDark(e) {
  e.stopPropagation();
  state.darkMode = !state.darkMode;
  document.body.classList.toggle('dark', state.darkMode);
  const toggle = document.getElementById('toggle-dark');
  if (toggle) toggle.classList.toggle('active', state.darkMode);
  showToast(state.darkMode ? '🌙 Modo escuro ativado' : '☀️ Modo claro ativado');
}

function logout() {
  if (!confirm('Tem certeza que deseja sair?')) return;
  clearInterval(quizTimerInterval);
  state.user = null;
  state.xp = 0;
  state.streak = 0;
  // Reset history
  state.history = [];
  showToast('👋 Até logo!');
  setTimeout(() => goTo('screen-welcome'), 600);
}

// ── HELP MODAL ────────────────────────────────────────
function openHelp() {
  const modal = document.getElementById('help-modal');
  if (modal) modal.classList.remove('hidden');
}

function closeHelp() {
  const modal = document.getElementById('help-modal');
  if (modal) modal.classList.add('hidden');
}

// ── NOTIFICATIONS ─────────────────────────────────────
function scheduleNotification() {
  if (!state.notifEnabled) return;
  // Simulate notification after a delay
  setTimeout(() => {
    showToast('🔔 Hora de estudar! Sua rotina está te esperando 📚');
  }, 8000);
}

// ── XP POPUP ──────────────────────────────────────────
function showXpPopup(amount, msg) {
  const popup = document.getElementById('xp-popup');
  const val = document.getElementById('xp-popup-val');
  const msgEl = document.getElementById('xp-popup-msg');
  if (!popup) return;
  if (val) val.textContent = amount;
  if (msgEl) msgEl.textContent = msg;
  popup.classList.remove('hidden');
  setTimeout(() => popup.classList.add('hidden'), 1700);
}

// ── TOAST ─────────────────────────────────────────────
let toastTimer = null;
function showToast(msg) {
  const toast = document.getElementById('toast');
  if (!toast) return;
  toast.textContent = msg;
  toast.classList.remove('hidden');
  requestAnimationFrame(() => toast.classList.add('show'));
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => {
    toast.classList.remove('show');
    setTimeout(() => toast.classList.add('hidden'), 400);
  }, 2800);
}

// ── UTILS ─────────────────────────────────────────────
function shuffleArray(arr) {
  for (let i = arr.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [arr[i], arr[j]] = [arr[j], arr[i]];
  }
  return arr;
}

function updateAllXP() {
  // Recalculate level
  state.level = Math.floor(state.xp / 300) + 1;

  document.querySelectorAll('#dash-xp, #aulas-xp, .user-xp-display').forEach(el => {
    if (el) el.textContent = state.xp.toLocaleString('pt-BR');
  });
  // All .xp-chip spans
  document.querySelectorAll('.xp-chip').forEach(chip => {
    const span = chip.querySelector('span');
    if (span) span.textContent = state.xp.toLocaleString('pt-BR');
  });

  // Level progress bar
  const xpInLevel = state.xp % 300;
  const pct = (xpInLevel / 300) * 100;
  const bar = document.querySelector('.level-fill');
  if (bar) bar.style.width = pct + '%';
  const pctLabel = document.querySelector('.level-pct');
  if (pctLabel) pctLabel.textContent = `${state.xp} / ${state.level * 300} XP`;
  const badge = document.querySelector('.level-badge');
  if (badge) badge.textContent = state.level;
}

// ── TUTOR IA EXPLANATIONS ──────────────────────────────
const tutorExplanations = {
  matematica: {
    fração: `### ➗ Entendendo Frações
Uma **fração** representa uma parte de um todo que foi dividido em partes iguais. 

Ela é composta por dois números:
1. **Numerador** (o número de cima): indica quantas partes nós pegamos.
2. **Denominador** (o número de baixo): indica em quantas partes o todo foi dividido.

*Exemplo prático:* Pense em uma pizza cortada em **4 fatias**. Se você comer **3 fatias**, você comeu **3/4** (três quartos) da pizza! 🍕
Quer fazer um exercício para testar? Digite ou clique em **📝 Fazer Exercícios**!`,
    triangulo: `### 📐 Geometria e Triângulos
Um **triângulo** é uma figura geométrica de 3 lados e 3 ângulos.

*Regra de Ouro:* A soma dos ângulos internos de qualquer triângulo é SEMPRE **180°**!

Classificação por lados:
- **Equilátero**: 3 lados e ângulos iguais (60° cada).
- **Isósceles**: 2 lados iguais.
- **Escaleno**: 3 lados completamente diferentes.

Classificação por ângulos:
- **Retângulo**: possui um ângulo reto de **90°**.
Quer fazer um desafio de Geometria? Digite ou clique em **📝 Fazer Exercícios**!`,
    equações: `### x=y Equações do 1º Grau
Uma **equação** é como uma balança em equilíbrio! O objetivo é encontrar o valor da incógnita desconhecida (normalmente o **x**).

Tudo o que fizermos de um lado da igualdade (\`=\`), devemos fazer do outro lado para manter o equilíbrio.

*Exemplo simples:*
\`2x = 10\`
Para isolar o **x**, passamos o 2 dividindo:
\`x = 10 / 2\`
\`x = 5\`!

Quer treinar mais? Digite ou clique em **📝 Fazer Exercícios**!`
  },
  portugues: {
    sintaxe: `### 🗣️ Análise Sintática
A **análise sintática** estuda a função de cada palavra dentro de uma frase ou oração.

Os termos mais comuns são:
- **Sujeito**: Quem pratica ou sofre a ação. *Exemplo:* "A corujinha estuda." (Sujeito: *A corujinha*).
- **Predicado**: Tudo aquilo que se diz ou se declara sobre o sujeito. *Exemplo:* "...estuda." (Predicado: *estuda*).
- **Objeto Direto**: Complementa um verbo sem preposição. *Exemplo:* "Ana comprou um livro." (Objeto Direto: *um livro*).`,
    substantivos: `### 📖 O que são Substantivos?
Substantivo é a classe de palavras que dá nome a tudo o que existe: pessoas, lugares, objetos, sentimentos e ações.

Eles se dividem em várias categorias:
- **Próprios**: Nomeiam seres específicos (iniciam com letra maiúscula). *Exemplo:* *Knowly*, *Brasil*, *Ana*.
- **Comuns**: Nomeiam seres da mesma espécie de forma geral. *Exemplo:* *cadeira*, *livro*, *coruja*.
- **Abstratos**: Nomeiam sentimentos, estados ou ações que dependem de outros para existir. *Exemplo:* *amor*, *alegria*, *estudo*.`,
    plural: `### 🥖 Plural de Palavras Terminas em "ão"
O plural de substantivos terminados em **-ão** pode confundir bastante porque existem três terminações possíveis:
1. **-ões** (a mais comum): *pão* ➔ **pães**, *balão* ➔ **balões**, *coração* ➔ **corações**.
2. **-ães**: *cão* ➔ **cães**, *alemão* ➔ **alemães**, *pão* ➔ **pães**.
3. **-ãos**: *cidadão* ➔ **cidadãos**, *mão* ➔ **mãos**, *órgão* ➔ **órgãos**.

💡 *Dica:* Quando tiver dúvida, consulte o dicionário ou pergunte aqui! Quer praticar? Digite ou clique em **📝 Fazer Exercícios**!`,
    verbo: `### 🗣️ O que são Verbos?
Verbo é a palavra que indica **ação**, **estado**, **mudança de estado** ou **fenômeno da natureza**.

Eles se flexionam em tempo (passado, presente, futuro), pessoa (eu, tu, ele...) e número (singular e plural).
*Exemplo:* "Eu **estudo** no Knowly." (estudo = ação de estudar, tempo presente).
"Ontem **choveu** muito." (choveu = fenômeno da natureza, tempo passado).`
  },
  ciencias: {
    fotossintese: `### 🌿 O Milagre da Fotossíntese
A **fotossíntese** é o processo pelo qual as plantas produzem seu próprio alimento. 

Para que ocorra, a planta precisa de:
1. **Luz Solar** (capturada pela clorofila, que dá a cor verde às folhas).
2. **Água** e sais minerais (absorvidos pelas raízes).
3. **Gás Carbônico** (absorvido do ar).

*O resultado:* A planta produz **glicose** (energia) e libera **oxigênio** fresquinho na atmosfera para nós respirarmos! 🌍🍃`,
    sistema: `### 🪐 O Incrível Sistema Solar
O nosso **Sistema Solar** é composto pelo **Sol** (nossa estrela central) e por todos os corpos celestes que orbitam ao seu redor devido à gravidade.

Temos **8 planetas** divididos em dois grupos:
1. **Rochosos** (mais próximos do Sol): Mercúrio, Vênus, Terra e Marte.
2. **Gasosos** (gigantes de gás): Júpiter, Saturno, Urano e Netuno.

*Curiosidade:* Júpiter é tão gigante que caberiam mais de 1.300 planetas Terra dentro dele! 🪐🌎`,
    ecossistema: `### 🔬 Ecossistemas e Biomas
Um **ecossistema** é o conjunto formado pelas comunidades biológicas (seres vivos, como plantas e animais) em interação com os fatores não vivos (água, solo, clima, luz).

No Brasil, temos biomas riquíssimos:
- **Amazônia**: A maior floresta tropical do mundo.
- **Cerrado**: A savana brasileira, rica em biodiversidade.
- **Caatinga**: Clima semiárido com plantas super resistentes.
Quer testar seus conhecimentos em ciências? Clique em **📝 Fazer Exercícios**!`
  },
  ingles: {
    phrasal: `### 🇬🇧 Phrasal Verbs
**Phrasal Verbs** são combinações de um **verbo** com uma **preposição** ou **advérbio**. O segredo é que juntos eles ganham um significado totalmente novo!

Aqui estão alguns super comuns:
- **Give up**: desistir. *Example:* "Never give up!" (Nunca desista!)
- **Find out**: descobrir. *Example:* "I want to find out the truth." (Quero descobrir a verdade.)
- **Look after**: cuidar de alguém. *Example:* "I look after my pet." (Eu cuido do meu pet.)

*Dica:* Tente aprendê-los no contexto de frases, fica muito mais fácil! Let\'s practice? Click **📝 Fazer Exercícios**!`,
    greetings: `### 🗣️ English Greetings (Saudações)
Em inglês, temos saudações formais e informais para usar no dia a dia:

**Informais (para amigos e colegas):**
- *Hi!* ou *Hello!* (Olá)
- *What\'s up?* (E aí? / Tudo bem?)
- *How\'s it going?* (Como vão as coisas?)

**Formais (para reuniões, professores ou desconhecidos):**
- *Good morning / afternoon / evening* (Bom dia / tarde / noite)
- *How do you do?* (Como vai? - muito formal)
- *Nice to meet you.* (Prazer em conhecê-la.)`,
    vocabulario: `### 📝 Basic English Vocabulary
Para começar a se comunicar em inglês, é essencial dominar os substantivos e pronomes básicos:
- **Pronomes**: I (eu), You (você), He/She/It (ele/ela/coisas), We (nós), They (eles/elas).
- **Cores**: Red (vermelho), Blue (azul), Green (verde), Yellow (amarelo), Purple (roxo).
- **Dias da semana**: Monday (segunda), Tuesday (terça), Wednesday (quarta), Thursday (quinta), Friday (sexta), Saturday (sábado), Sunday (domingo).`
  },
  historia: {
    prehistoria: `### 🦴 A Pré-História e a Escrita
A **Pré-História** é o período do desenvolvimento humano que vai do surgimento dos primeiros hominídeos até a invenção da escrita (por volta de 4.000 a.C.).

Ela se divide em três grandes fases:
1. **Paleolítico** (Idade da Pedra Lascada): Os humanos eram nômades (caçavam e coletavam) e descobriram o controle do fogo.
2. **Neolítico** (Idade da Pedra Polida): Surge a agricultura e a domesticação de animais, tornando as tribos sedentárias (fixas).
3. **Idade dos Metais**: Começo do metalúrgico para fazer ferramentas e armas mais resistentes.`,
    egito: `### 🏛️ Egito Antigo e o Rio Nilo
O **Egito Antigo** foi uma das civilizações mais brilhantes da Antiguidade, surgida no meio do deserto graças ao **Rio Nilo**.

💡 *Por que o Nilo era crucial?* Todo ano o rio transbordava, e quando a água baixava, deixava uma terra preta super fértil (húmus) ideal para plantar comida!

Os egípcios tinham uma religião politeísta (vários deuses), eram governados pelo poderoso **Faraó** e construíram as colossais Pirâmides de Gizé como túmulos reais.`,
    navegações: `### ⛵ Grandes Navegações
As **Grandes Navegações** foram expedições marítimas ocorridas entre os séculos XV e XVI, onde países europeus (principalmente Portugal e Espanha) exploraram oceanos desconhecidos.

*Principais Objetivos:*
- Encontrar novas rotas comerciais para as **Índias** (para comprar especiarias como pimenta, canela e seda sem intermediários).
- Conquistar novas terras e expandir a fé cristã.

*Marcos importantes:* A chegada de Colombo à América (1492) e de Pedro Álvares Cabral ao Brasil (1500).`,
    iluminismo: `### 💡 O Iluminismo
O **Iluminismo** foi um movimento intelectual e cultural do século XVIII que defendia o uso da **razão** e da **ciência** contra o absolutismo dos reis e a influência dogmática da Igreja.

Grandes pensadores como Voltaire, Montesquieu e Rousseau defendiam a liberdade de expressão, a divisão de poderes e a igualdade perante a lei. Foi a faísca para a Revolução Francesa!`,
    industrial: `### 🏭 Revolução Industrial
A **Revolução Industrial** teve início na **Inglaterra** no século XVIII e mudou para sempre a forma de produzir coisas, trocando o trabalho artesanal manual pelo uso de **máquinas** e fábricas.

A grande inovação foi a **máquina a vapor** alimentada por carvão mineral. Isso gerou um crescimento gigante das cidades (urbanização), mas também jornadas de trabalho duríssimas para os operários.`,
    guerra: `### 🚀 A Guerra Fria
A **Guerra Fria** foi um conflito político, ideológico e militar entre duas superpotências mundiais após a Segunda Guerra Mundial: os **EUA** (capitalistas) e a **URSS** (socialistas).

*Por que "Fria"?* Porque nunca houve um combate militar direto entre as duas nações (já que ambas tinham armas nucleares e destruiriam o mundo inteiro!), mas sim guerras em outros países, espionagem e a famosa **Corrida Espacial**!`
  },
  geografia: {
    mapa: `### 🗺️ Aprendendo a Ler Mapas
Ler um mapa é como ler um livro de rotas! Para compreendê-lo, você precisa de 4 elementos fundamentais:
1. **Título**: Explica o que o mapa está mostrando.
2. **Legenda**: Traduz o significado dos símbolos e cores (ex: azul = rios, verde = florestas).
3. **Escala**: Mostra quantas vezes o tamanho real foi reduzido no papel.
4. **Rosa dos Ventos**: Indica os pontos cardeais (Norte, Sul, Leste, Oeste) para orientação.`,
    equador: `### 🌍 A Linha do Equador
A **Linha do Equador** é uma linha imaginária horizontal que dá a volta completa no centro da Terra.

Ela divide o nosso planeta em dois hemisférios:
- **Hemisfério Norte** (Setentrional)
- **Hemisfério Sul** (Meridional)

💡 *Curiosidade:* Os países próximos ao Equador recebem raios solares bem de frente durante o ano inteiro, por isso costumam ser muito quentes e úmidos!`,
    globalização: `### 🌐 O que é Globalização?
A **globalização** é o processo de maior integração política, econômica, social e cultural entre os países do mundo, encurtando distâncias graças aos avanços nos **transportes** e nas **telecomunicações** (como a internet).

Hoje, podemos comprar um produto fabricado na Ásia, comer fast-food americano, ouvir música coreana e conversar com alguém do outro lado do oceano em tempo real!`,
    exodo: `### ⏱️ O que é Êxodo Rural?
O **êxodo rural** é o movimento migratório em que as pessoas saem em massa do **campo** (zona rural) para morar nas **cidades** (zona urbana).

*Causas comuns:* Busca por melhores empregos e educação nas cidades, e a mecanização do campo (máquinas substituindo o trabalho humano no plantio).`
  },
  fisica: {
    newton: `### 🍎 As 3 Leis de Newton
As Leis do Movimento formuladas por Sir Isaac Newton explicam como os objetos se movem:

1. **Lei da Inércia**: Um objeto em repouso tende a continuar em repouso, e um objeto em movimento tende a continuar se movendo, a menos que uma força externa o empurre. *(Ex: o corpo indo para frente quando o ônibus freia).*
2. **Princípio da Dinâmica (F = m.a)**: A aceleração de um objeto depende da força aplicada nele e da sua massa. Quanto mais pesado o objeto, mais força é necessária para acelerá-lo!
3. **Ação e Reação**: Para toda ação, há uma reação de igual intensidade e sentido oposto. *(Ex: o foguete sobe empurrando gases para baixo).*`,
    velocidade: `### ⚡ Como Calcular a Velocidade Média?
A **velocidade média** mede quão rápido um objeto mudou de posição em um determinado tempo.

A fórmula é muito simples:
\`Vm = ΔS / Δt\` (Velocidade = Distância percorrida / Tempo gasto)

*Exemplo:* Se um carro percorre uma estrada de **100 km** em **2 horas**, qual foi sua velocidade média?
\`Vm = 100 / 2 = 50 km/h\`! 🚗💨`
  },
  quimica: {
    atomo: `### 🧪 O Maravilhoso Átomo
O **átomo** é a unidade básica da matéria, que forma tudo o que existe no Universo. 

Ele é constituído por duas partes:
1. **Núcleo** (no centro): contém os **Prótons** (carga positiva) e os **Nêutrons** (sem carga).
2. **Eletrosfera** (ao redor do núcleo): onde os levíssimos **Elétrons** (carga negativa) ficam girando em alta velocidade.

*Curiosidade:* Os átomos são tão pequenos que em um único grão de areia existem bilhões deles! 🔬`,
    tabela: `### 📊 A Tabela Periódica
A **Tabela Periódica** organiza todos os elementos químicos conhecidos no Universo com base em suas propriedades.

Ela é organizada de forma inteligente:
- **Linhas horizontais (Períodos)**: indicam o número de camadas eletrônicas do átomo.
- **Colunas verticais (Grupos ou Famílias)**: agrupam elementos que possuem comportamento químico parecido (como os Metais Alcalinos ou os Gases Nobres).`,
    cation: `### ➕ Cátions e Ânions (Íons)
Um átomo neutro tem o mesmo número de prótons (+) e elétrons (-). Mas ele pode ganhar ou perder elétrons, virando um **Íon**:
- **Cátion (Íon Positivo)**: ocorre quando o átomo **perde** elétrons (ficando com mais prótons do que elétrons). *Exemplo:* \`Na+\`.
- **Ânion (Íon Negativo)**: ocorre quando o átomo **ganha** elétrons (ficando com mais elétrons do que prótons). *Exemplo:* \`Cl-\`.`
  },
  biologia: {
    celula: `### 🧬 A Célula: Bloco de Construção da Vida
A **célula** é a menor unidade estrutural e funcional de todos os seres vivos. 

As células eucariontes têm três partes principais:
1. **Membrana Plasmática**: A "fronteira" que protege a célula e controla o que entra e sai.
2. **Citoplasma**: Uma gelatina que preenche a célula e abriga as organelas.
3. **Núcleo**: O "cérebro" da célula, onde fica guardado o nosso precioso material genético (**DNA**).`,
    genetica: `### 👨‍🔬 Genética e Mendel
A **genética** é a ciência que estuda como as características dos seres vivos são transmitidas de geração em geração através dos **genes**.

O pai da genética foi **Gregor Mendel**, um monge que estudou pés de ervilha e descobriu que as características (como a cor verde ou amarela das sementes) seguem regras matemáticas claras de hereditariedade (genes dominantes e recessivos)!`
  }
};

// ── TUTOR IA STUDY TIPS ────────────────────────────────
const tutorTips = {
  matematica: `### 💡 Dicas de Estudo para Matemática:
1. **Pratique muito**: Matemática se aprende no papel, fazendo contas! Não fique só lendo.
2. **Entenda a base**: Não avance para equações se ainda tiver dúvida em frações ou operações básicas.
3. **Desenhe os problemas**: Para geometria ou frações, fazer um desenho rápido ajuda a enxergar a resposta.`,
  portugues: `### 💡 Dicas de Estudo para Português:
1. **Leia com atenção**: Leia bastante! Ver a escrita correta das palavras fixa a ortografia.
2. **Escreva resumos**: Praticar a escrita de redações curtas ou pequenos textos melhora muito sua sintaxe.
3. **Consulte o dicionário**: Teve dúvida sobre uma grafia ou plural? Pesquise para nunca mais esquecer!`,
  ciencias: `### 💡 Dicas de Estudo para Ciências:
1. **Associe com o cotidiano**: Tente relacionar o ciclo da água, o clima e a fotossíntese com o que vê na sua própria rotina!
2. **Faça esquemas desenhados**: Desenhar os sistemas do corpo humano ou o sistema solar ajuda a gravar as partes e nomes.
3. **Use fichas de estudo (flashcards)**: Ótimo para fixar termos novos e suas definições (como os reinos da natureza).`,
  ingles: `### 💡 Dicas de Estudo para Inglês:
1. **Mude o idioma dos seus aparelhos**: Coloque seu celular e jogos em inglês para ter contato diário com a língua!
2. **Assista a vídeos com legenda em inglês**: Associe a fonética com a escrita das palavras para treinar a audição.
3. **Aprenda expressões completas**: Em vez de decorar palavras soltas, tente memorizar frases e saudações inteiras.`,
  historia: `### 💡 Dicas de Estudo para História:
1. **Entenda Causas e Efeitos**: Conecte os fatos! Entender por que algo aconteceu ajuda mais do que apenas decorar datas.
2. **Assista a filmes e documentários**: Ver representações visuais da Grécia antiga, de grandes navegações ou revoluções traz vida ao conteúdo.
3. **Faça linhas do tempo**: Organize os períodos e fatos cronologicamente para ter uma visão geral do que aconteceu.`,
  geografia: `### 💡 Dicas de Estudo para Geografia:
1. **Explore o mapa mundi**: Viaje pelo Google Earth ou mapas físicos para entender a localização dos biomas, países e climas.
2. **Foque nas legendas e rosa dos ventos**: Entender a linguagem visual dos mapas torna a leitura automática.
3. **Associe a geopolítica**: Veja notícias atuais na TV ou internet para ligar com assuntos como globalização e blocos econômicos.`,
  fisica: `### 💡 Dicas de Estudo para Física:
1. **Entenda o conceito antes da fórmula**: Primeiro compreenda visualmente o que é inércia, para depois aplicar os cálculos matemáticos!
2. **Organize os dados do problema**: Anote a distância, o tempo e o que é pedido antes de começar a calcular para não se perder.
3. **Use simuladores e jogos de física**: Eles ajudam muito a ver a gravidade, velocidade e aceleração em tempo real.`,
  quimica: `### 💡 Dicas de Estudo para Química:
1. **Conheça a Tabela Periódica**: Saiba diferenciar metais de gases nobres e localize onde estão os elementos mais comuns (H, O, C).
2. **Visualize o átomo**: Imagine-o como um sistema solar em miniatura para fixar onde estão os elétrons, prótons e nêutrons.
3. **Entenda os estados da matéria**: Repare no gelo derretendo ou na água fervendo e associe isso à movimentação dos átomos.`,
  biologia: `### 💡 Dicas de Estudo para Biologia:
1. **Pense na célula como uma cidade**: O núcleo é a prefeitura, a membrana é a muralha e a mitocôndria é a usina elétrica.
2. **Use cores nos seus desenhos**: Colorir organelas e estruturas genéticas ajuda muito a fixar os conceitos e as diferenças.
3. **Preste atenção nos radicais das palavras**: Termos complexos costumam vir de origens comuns gregas ou latinas (como *bio* = vida).`,
  idiomas: `### 💡 Dicas de Estudo para Idiomas:
1. **Fale sozinho no espelho**: Cumprimente-se e simule conversações simples diariamente na língua estudada!
2. **Pratique 5 a 10 minutos todo dia**: A constância diária ajuda a memorizar muito mais do que estudar horas uma vez na semana.
3. **Não tenha medo de cometer erros**: Errar faz parte do aprendizado. O foco é a comunicação e a diversão!`
};

// ── TUTOR IA CORE FUNCTIONS ───────────────────────────
function openAiTutorFromBanner() {
  const banner = document.getElementById('ai-tutor-banner');
  if (banner && banner.dataset.currentSubject) {
    openAiTutor(banner.dataset.currentSubject);
  }
}

function openAiTutor(subject) {
  state.tutorChat.subject = subject;
  state.tutorChat.exerciseMode = false;
  state.tutorChat.currentQuiz = null;

  const info = subjectInfoMap[subject] || { name: subject, emoji: '🦉', tutor: 'Corujinha IA', welcome: 'Olá! Sou seu Tutor IA.' };

  // Set avatar and title
  const avatarEl = document.getElementById('tutor-header-avatar');
  if (avatarEl) avatarEl.textContent = info.emoji;

  const titleEl = document.getElementById('tutor-title');
  if (titleEl) titleEl.textContent = `Tutor IA de ${info.name}`;

  // Clear messages container and load welcome message
  const container = document.getElementById('chat-messages-container');
  if (container) {
    container.innerHTML = '';
  }

  // Go to tutor screen
  goTo('screen-ai-tutor');

  // Welcome message with a micro typing delay for premium feel
  showTypingIndicator();
  setTimeout(() => {
    hideTypingIndicator();
    addTutorMessage(info.welcome);
    renderTutorChips(subject);
  }, 900);
}

function closeAiTutor() {
  goBack();
}

function clearTutorChat() {
  if (!confirm('Deseja limpar o histórico do chat?')) return;
  const container = document.getElementById('chat-messages-container');
  if (container) container.innerHTML = '';
  
  const info = subjectInfoMap[state.tutorChat.subject] || { name: state.tutorChat.subject, welcome: 'Olá! Sou seu Tutor IA.' };
  addTutorMessage(info.welcome);
}

function formatMarkdown(text) {
  return text
    .replace(/### (.*?)\n/g, '<h4>$1</h4>')
    .replace(/\*\*(.*?)\*\*/g, '<strong>$1</strong>')
    .replace(/\*(.*?)\*/g, '<em>$1</em>')
    .replace(/`([^`]+)`/g, '<code>$1</code>')
    .replace(/\n/g, '<br/>');
}

function addTutorMessage(text, isHtml = false) {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble tutor';

  // Format content
  const formatted = isHtml ? text : formatMarkdown(text);
  bubble.innerHTML = formatted;

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function addUserMessage(text) {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble user';
  bubble.textContent = text;

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function getTutorSuggestions(subject) {
  const common = ['📝 Fazer Exercícios', '🔥 Dicas de Estudo'];
  const topics = {
    matematica: ['💡 Explicar Frações', '📐 Explicar Triângulos', 'x=y Equações simples'],
    portugues: ['📖 Substantivos', '🗣️ Análise Sintática', '🥖 Plural de pão'],
    ciencias: ['🪐 Sistema Solar', '🌿 Fotossíntese', '🔬 Ecossistemas'],
    ingles: ['🇬🇧 Phrasal Verbs', '🗣️ Greetings', '📝 Vocabulário básico'],
    historia: ['🦴 Pré-História', '🏛️ Egito Antigo', '⛵ Grandes Navegações'],
    geografia: ['🗺️ Leitura de Mapas', '🌍 Linha do Equador', '🌐 Globalização'],
    fisica: ['🍎 Leis de Newton', '⚡ Velocidade Média'],
    quimica: ['🧪 Estrutura do Átomo', '📊 Tabela Periódica', '➕ O que é Cátion'],
    biologia: ['🧬 Estrutura da Célula', '👨‍🔬 Leis de Mendel'],
    idiomas: ['🇪🇸 Espanhol básico', '🇮🇹 Italiano básico', '🇯🇵 Japonês básico']
  };
  
  const subjTopics = topics[subject] || [];
  return [...subjTopics, ...common];
}

function renderTutorChips(subject) {
  const container = document.getElementById('chat-suggestions');
  if (!container) return;
  container.innerHTML = '';

  const chips = getTutorSuggestions(subject);
  chips.forEach(text => {
    const btn = document.createElement('button');
    btn.className = 'chat-chip';
    btn.textContent = text;
    btn.addEventListener('click', () => {
      handleUserChat(text);
    });
    container.appendChild(btn);
  });
}

function showTypingIndicator() {
  const container = document.getElementById('chat-messages-container');
  if (!container) return;
  
  // check if already exists
  if (document.getElementById('tutor-typing-indicator')) return;
  
  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble tutor';
  bubble.id = 'tutor-typing-indicator';
  
  const indicator = document.createElement('div');
  indicator.className = 'typing-indicator';
  indicator.innerHTML = `
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
    <span class="typing-dot"></span>
  `;
  bubble.appendChild(indicator);
  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function hideTypingIndicator() {
  const el = document.getElementById('tutor-typing-indicator');
  if (el) el.remove();
}

function sendTutorMessageFromField() {
  const inputEl = document.getElementById('chat-input-field');
  if (!inputEl) return;
  const text = inputEl.value.trim();
  if (text !== '') {
    handleUserChat(text);
  }
}

function handleUserChat(text) {
  if (!text || text.trim() === '') return;
  addUserMessage(text);

  // Clear input field
  const inputEl = document.getElementById('chat-input-field');
  if (inputEl) inputEl.value = '';

  // Show typing indicator
  showTypingIndicator();

  setTimeout(() => {
    hideTypingIndicator();
    const reply = generateTutorReply(text);
    if (reply === 'RUN_QUIZ') {
      generateChatQuiz();
    } else {
      addTutorMessage(reply);
    }
  }, 1200);
}

function generateTutorReply(userText) {
  const text = userText.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, ''); // lowercase and remove accents
  const subject = state.tutorChat.subject;

  // 1. Check for Quiz requests
  if (text.includes('exercicio') || text.includes('questao') || text.includes('desafio') || text.includes('treinar') || text.includes('teste') || text.includes('quiz')) {
    return 'RUN_QUIZ';
  }

  // 2. Check for Study Tips
  if (text.includes('dica') || text.includes('estudo') || text.includes('dicas') || text.includes('estudar') || text.includes('como aprender')) {
    return tutorTips[subject] || `### 💡 Dicas de Estudo:
1. Revise a teoria e faça resumos manuscritos.
2. Divida seu tempo de estudo em blocos de 25 minutos (Técnica Pomodoro).
3. Faça exercícios regulares para testar e fixar o conhecimento!`;
  }

  // 3. Subject-Specific Explanations
  const subExp = tutorExplanations[subject];
  if (subExp) {
    if (subject === 'matematica') {
      if (text.includes('fracao') || text.includes('fracoes') || text.includes('numerador') || text.includes('denominador')) {
        return subExp.fração;
      }
      if (text.includes('triangulo') || text.includes('geometria') || text.includes('escaleno') || text.includes('equilatero') || text.includes('isosceles')) {
        return subExp.triangulo;
      }
      if (text.includes('equacao') || text.includes('equacoes') || text.includes('x') || text.includes('incognita') || text.includes('igualdade')) {
        return subExp.equações;
      }
    }
    
    if (subject === 'portugues') {
      if (text.includes('sintaxe') || text.includes('analise') || text.includes('sujeito') || text.includes('predicado') || text.includes('objeto')) {
        return subExp.sintaxe;
      }
      if (text.includes('substantivo') || text.includes('proprio') || text.includes('comum') || text.includes('abstrato')) {
        return subExp.substantivos;
      }
      if (text.includes('plural') || text.includes('pao') || text.includes('paes')) {
        return subExp.plural;
      }
      if (text.includes('verbo') || text.includes('tempo') || text.includes('acao')) {
        return subExp.verbo;
      }
    }

    if (subject === 'ciencias') {
      if (text.includes('fotossintese') || text.includes('planta') || text.includes('luz') || text.includes('clorofila')) {
        return subExp.fotossintese;
      }
      if (text.includes('sistema solar') || text.includes('planeta') || text.includes('sol') || text.includes('jupiter') || text.includes('terra')) {
        return subExp.sistema;
      }
      if (text.includes('ecossistema') || text.includes('bioma') || text.includes('caatinga') || text.includes('cerrado') || text.includes('amazonia')) {
        return subExp.ecossistema;
      }
    }

    if (subject === 'ingles') {
      if (text.includes('phrasal') || text.includes('verb') || text.includes('give up') || text.includes('find out')) {
        return subExp.phrasal;
      }
      if (text.includes('greeting') || text.includes('saudacao') || text.includes('saudacoes') || text.includes('hi') || text.includes('hello') || text.includes('greetings')) {
        return subExp.greetings;
      }
      if (text.includes('vocab') || text.includes('vocabulary') || text.includes('dia') || text.includes('cor') || text.includes('semana')) {
        return subExp.vocabulario;
      }
    }

    if (subject === 'historia') {
      if (text.includes('pre-historia') || text.includes('pre historia') || text.includes('escrita') || text.includes('paleolitico') || text.includes('neolitico')) {
        return subExp.prehistoria;
      }
      if (text.includes('egito') || text.includes('nilo') || text.includes('farao') || text.includes('piramide')) {
        return subExp.egito;
      }
      if (text.includes('navegacao') || text.includes('navegacoes') || text.includes('colombo') || text.includes('cabral') || text.includes('especiarias')) {
        return subExp.navegações;
      }
      if (text.includes('iluminismo') || text.includes('razao') || text.includes('francesa')) {
        return subExp.iluminismo;
      }
      if (text.includes('industrial') || text.includes('fabrica') || text.includes('maquina')) {
        return subExp.industrial;
      }
      if (text.includes('guerra fria') || text.includes('urss') || text.includes('espacial')) {
        return subExp.guerra;
      }
    }

    if (subject === 'geografia') {
      if (text.includes('mapa') || text.includes('escala') || text.includes('legenda') || text.includes('rosa dos ventos')) {
        return subExp.mapa;
      }
      if (text.includes('equador') || text.includes('hemisferio') || text.includes('linha')) {
        return subExp.equador;
      }
      if (text.includes('globalizacao') || text.includes('mercosul') || text.includes('bloco')) {
        return subExp.globalização;
      }
      if (text.includes('exodo') || text.includes('campo') || text.includes('cidade') || text.includes('rural')) {
        return subExp.exodo;
      }
    }

    if (subject === 'fisica') {
      if (text.includes('newton') || text.includes('lei') || text.includes('inercia') || text.includes('acao') || text.includes('reacao')) {
        return subExp.newton;
      }
      if (text.includes('velocidade') || text.includes('media') || text.includes('tempo') || text.includes('distancia') || text.includes('vm')) {
        return subExp.velocidade;
      }
    }

    if (subject === 'quimica') {
      if (text.includes('atomo') || text.includes('proton') || text.includes('eletron') || text.includes('neutron') || text.includes('eletrosfera')) {
        return subExp.atomo;
      }
      if (text.includes('tabela') || text.includes('periodica') || text.includes('elemento') || text.includes('grupo') || text.includes('periodo')) {
        return subExp.tabela;
      }
      if (text.includes('cation') || text.includes('anion') || text.includes('ion') || text.includes('carga')) {
        return subExp.cation;
      }
    }

    if (subject === 'biologia') {
      if (text.includes('celula') || text.includes('dna') || text.includes('membrana') || text.includes('citoplasma') || text.includes('nucleo')) {
        return subExp.celula;
      }
      if (text.includes('genetica') || text.includes('mendel') || text.includes('gene') || text.includes('hereditariedade')) {
        return subExp.genetica;
      }
    }
  }

  // Fallbacks for specific chips or languages
  if (subject === 'idiomas') {
    if (text.includes('espanhol')) {
      return `### 🇪🇸 ¡Hola! Vamos praticar Espanhol!
O espanhol é uma língua linda e muito próxima do português. Para começar, que tal algumas saudações essenciais?

- **¡Hola!** - Olá!
- **Buenos días** - Bom dia.
- **¿Cómo estás?** - Como você está?
- **Muchas gracias** - Muito obrigado(a).
- **Adiós / Hasta luego** - Adeus / Até logo.

Diga-me: *¿Cómo te llamas?* (Como você se chama?)`;
    }
    if (text.includes('italiano')) {
      return `### 🇮🇹 Ciao! Vamos praticar Italiano!
O italiano é a língua da arte, da música e da culinária! Aqui estão as saudações mais usadas no dia a dia:

- **Ciao!** - Olá! / Tchau! (informal)
- **Buongiorno** - Bom dia.
- **Come stai?** - Como você está?
- **Grazie mille** - Muito obrigado(a).
- **Arrivederci** - Adeus / Até breve.

Diga-me: *Come ti chiami?* (Como você se chama?)`;
    }
    if (text.includes('japones')) {
      return `### 🇯🇵 Konnichiwa! Vamos praticar Japonês!
O japonês possui três alfabetos básicos: Hiragana, Katakana e Kanji. Vamos ver algumas saudações essenciais?

- **Konnichiwa (こんにちは)** - Olá / Boa tarde.
- **Ohayou gozaimasu (おはようございます)** - Bom dia.
- **Arigatou gozaimasu (ありがとうございます)** - Muito obrigado(a).
- **Sayounara (さようなら)** - Adeus / Tchau.

Diga-me: *O-namae wa nan desu ka?* (Qual o seu nome?)`;
    }
  }

  // 4. Fallback default response based on subject
  const info = subjectInfoMap[subject] || { name: subject };
  let ex1 = 'dicas', ex2 = 'exercícios';
  if (subject === 'matematica') { ex1 = 'frações'; ex2 = 'equações'; }
  else if (subject === 'portugues') { ex1 = 'sintaxe'; ex2 = 'plural'; }
  else if (subject === 'ciencias') { ex1 = 'fotossíntese'; ex2 = 'sistema solar'; }
  else if (subject === 'ingles') { ex1 = 'phrasal verbs'; ex2 = 'greetings'; }
  else if (subject === 'historia') { ex1 = 'Egito Antigo'; ex2 = 'Guerra Fria'; }
  else if (subject === 'geografia') { ex1 = 'leitura de mapas'; ex2 = 'Linha do Equador'; }
  else if (subject === 'fisica') { ex1 = 'Leis de Newton'; ex2 = 'velocidade média'; }
  else if (subject === 'quimica') { ex1 = 'tabela periódica'; ex2 = 'átomos'; }
  else if (subject === 'biologia') { ex1 = 'células'; ex2 = 'genética'; }

  return `Que ótimo interesse! Como seu Tutor IA de **${info.name}**, posso te ajudar a entender melhor qualquer assunto desse campo. 

Digite um tema específico (como '**${ex1}**', '**${ex2}**' ou peça '**dicas de estudo**') ou clique em '**📝 Fazer Exercícios**' para testar seus conhecimentos! 🦉✨`;
}

function generateChatQuiz() {
  const subject = state.tutorChat.subject;
  const gradeQs = quizDB[state.currentGrade] || quizDB['6ano'];
  let qs = gradeQs[subject] || gradeQs.matematica;
  if (!qs) qs = gradeQs.matematica;

  // Pick a random question
  const randomIndex = Math.floor(Math.random() * qs.length);
  const q = qs[randomIndex];

  state.tutorChat.currentQuiz = {
    question: q,
    answered: false
  };

  const container = document.getElementById('chat-messages-container');
  if (!container) return;

  const bubble = document.createElement('div');
  bubble.className = 'chat-bubble tutor';

  const titleHtml = `<h4>📝 Desafio Rápido:</h4><p>${q.q}</p>`;
  
  const optionsWrapper = document.createElement('div');
  optionsWrapper.className = 'chat-quiz-options';

  q.opts.forEach((opt, idx) => {
    const btn = document.createElement('button');
    btn.className = 'chat-quiz-btn';
    btn.textContent = opt;
    btn.addEventListener('click', () => {
      gradeChatQuizAnswer(btn, idx, q.ans);
    });
    optionsWrapper.appendChild(btn);
  });

  bubble.innerHTML = titleHtml;
  bubble.appendChild(optionsWrapper);

  // Add the reward badge to make it look premium
  const xpBadge = document.createElement('div');
  xpBadge.className = 'chat-bubble-xp';
  xpBadge.innerHTML = '⭐ +15 XP se acertar!';
  bubble.appendChild(xpBadge);

  container.appendChild(bubble);
  container.scrollTop = container.scrollHeight;
}

function gradeChatQuizAnswer(clickedBtn, idx, correctIdx) {
  if (!state.tutorChat.currentQuiz || state.tutorChat.currentQuiz.answered) return;
  state.tutorChat.currentQuiz.answered = true;

  // Disable all option buttons in this bubble
  const bubble = clickedBtn.closest('.chat-bubble');
  const allBtns = bubble.querySelectorAll('.chat-quiz-btn');
  allBtns.forEach(b => b.disabled = true);

  const isCorrect = idx === correctIdx;
  const q = state.tutorChat.currentQuiz.question;

  if (isCorrect) {
    clickedBtn.classList.add('correct');
    
    // Award +15 XP!
    const xpGain = 15;
    state.xp += xpGain;
    updateAllXP();
    showXpPopup(xpGain, 'Tutor IA! 🦉');

    // Friendly reply from tutor after a small delay
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      addTutorMessage(`🌟 **Excelente trabalho!** Você acertou em cheio! A resposta correta é mesmo *${q.opts[correctIdx]}*.\n\nVocê ganhou **+15 XP** reais! Que tal testarmos outro assunto ou tem alguma dúvida?`);
    }, 1000);
  } else {
    clickedBtn.classList.add('wrong');
    
    // Highlight correct button
    allBtns[correctIdx].classList.add('correct');

    // Friendly explanation from tutor after a small delay
    showTypingIndicator();
    setTimeout(() => {
      hideTypingIndicator();
      addTutorMessage(`💡 **Quase lá!** Você escolheu *${q.opts[idx]}*, mas a resposta correta era **${q.opts[correctIdx]}**.\n\nNão se preocupe, errar faz parte do aprendizado e você não perde nada por isso! Quer tentar mais um exercício? Clica em **📝 Fazer Exercícios**!`);
    }, 1200);
  }
}

function initTutorChat() {
  const sendBtn = document.getElementById('btn-chat-send');
  const inputEl = document.getElementById('chat-input-field');
  
  if (sendBtn) {
    sendBtn.addEventListener('click', () => {
      sendTutorMessageFromField();
    });
  }
  
  if (inputEl) {
    inputEl.addEventListener('keypress', (e) => {
      if (e.key === 'Enter') {
        sendTutorMessageFromField();
      }
    });
  }
}

// ── MICRO INTERACTIONS ─────────────────────────────────
function initMicroInteractions() {
  // Ripple on buttons
  document.querySelectorAll('.btn, .nav-item, .lesson-card, .goal-card').forEach(el => {
    el.addEventListener('click', function (e) {
      const ripple = document.createElement('span');
      ripple.className = 'ripple';
      const rect = this.getBoundingClientRect();
      ripple.style.cssText = `
        position:absolute;width:20px;height:20px;border-radius:50%;
        background:rgba(255,255,255,0.4);pointer-events:none;
        left:${e.clientX - rect.left - 10}px;
        top:${e.clientY - rect.top - 10}px;
        animation:rippleAnim 0.5s ease forwards;
        z-index:999;
      `;
      if (getComputedStyle(this).position === 'static') this.style.position = 'relative';
      this.style.overflow = 'hidden';
      this.appendChild(ripple);
      setTimeout(() => ripple.remove(), 500);
    });
  });

  // Add ripple animation
  const style = document.createElement('style');
  style.textContent = `@keyframes rippleAnim { to { transform: scale(8); opacity: 0; } }`;
  document.head.appendChild(style);
}

// ── ANIMATE BARS ON ENTER ─────────────────────────────
function animateBarsOnVisible() {
  const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
      if (entry.isIntersecting) {
        const target = entry.target;
        if (target.classList.contains('level-fill')) {
          setTimeout(() => { target.style.width = '72%'; }, 200);
        }
      }
    });
  });
  document.querySelectorAll('.level-fill, .sp-fill').forEach(el => observer.observe(el));
}

// ── FLASHCARDS DATABASE ───────────────────────────────
const flashcardDecks = {
  matematica: [
    { q: 'Qual a soma dos ângulos internos de um triângulo?', a: '180°', d: 'A soma dos ângulos internos de qualquer triângulo plano é sempre 180 graus.' },
    { q: 'O que é o Teorema de Pitágoras?', a: 'a² = b² + c²', d: 'Em um triângulo retângulo, o quadrado da hipotenusa é igual à soma dos quadrados dos catetos.' },
    { q: 'Qual a fórmula para calcular a área de um círculo?', a: 'A = π . r²', d: 'A área é igual a Pi (aproximadamente 3,14) vezes o raio do círculo ao quadrado.' },
    { q: 'O que é um número primo?', a: 'Apenas divisível por 1 e ele mesmo', d: 'Números primos são inteiros maiores que 1 que têm exatamente dois divisores: 1 e eles próprios. Ex: 2, 3, 5, 7...' },
    { q: 'Na equação 3x = 18, qual o valor de x?', a: 'x = 6', d: 'Dividimos os dois lados da igualdade por 3: x = 18 / 3 ➔ x = 6.' }
  ],
  portugues: [
    { q: 'Qual a função do substantivo próprio?', a: 'Nomear seres específicos', d: 'Dá nome a um ser específico de forma individual (inicia com letra maiúscula). Ex: Brasil, Ana.' },
    { q: 'O que caracteriza a figura de linguagem "Hipérbole"?', a: 'Um exagero intencional', d: 'Consiste em exagerar uma ideia para dar mais expressividade. Ex: "Chorei um rio de lágrimas".' },
    { q: 'Qual o sujeito na frase: "Ventou muito esta noite"?', a: 'Sujeito Inexistente', d: 'Verbos que indicam fenômenos da natureza constituem orações sem sujeito ou com sujeito inexistente.' },
    { q: 'O que é a Crase?', a: 'Fusão de preposição A com artigo A', d: 'É a fusão da preposição "a" com o artigo feminino "a" ou pronomes demonstrativos (à, àquele).' },
    { q: 'Qual o plural de "cidadão"?', a: 'Cidadãos', d: 'A palavra cidadão termina em -ão e seu plural regular é cidadãos (nunca "cidadões"!).' }
  ],
  ciencias: [
    { q: 'O que as plantas precisam para realizar a fotossíntese?', a: 'Luz solar, água e gás carbônico', d: 'Elas absorvem água do solo, gás carbônico do ar e usam a luz solar para produzir glicose e oxigênio.' },
    { q: 'Qual é o maior planeta do Sistema Solar?', a: 'Júpiter', d: 'Júpiter é um gigante gasoso e é o maior planeta, com mais de 11 vezes o diâmetro da Terra.' },
    { q: 'Qual a função ecológica de bactérias e fungos?', a: 'Decompositores', d: 'Reciclagem da matéria orgânica, quebrando detritos mortos em substâncias minerais assimiláveis pelas plantas.' },
    { q: 'O que as vacinas contêm?', a: 'Patógenos enfraquecidos ou mortos', d: 'Estimulam o sistema imunológico a produzir anticorpos específicos contra uma doença sem causar a doença em si.' },
    { q: 'Qual o gás mais abundante na nossa atmosfera?', a: 'Nitrogênio', d: 'O nitrogênio compõe cerca de 78% da atmosfera terrestre, seguido pelo oxigênio com cerca de 21%.' }
  ],
  historia: [
    { q: 'O que marka o fim da Pré-História?', a: 'A invenção da escrita', d: 'O surgimento dos primeiros sistemas de escrita na Mesopotâmia por volta de 4.000 a.C. encerra o período.' },
    { q: 'Qual a importância do Rio Nilo para o Egito Antigo?', a: 'Suas cheias fertilizavam a terra', d: 'As inundações periódicas deixavam húmus fértil nas margens desérticas, possibilitando a agricultura.' },
    { q: 'Qual sistema governou a Europa na Idade Média?', a: 'Feudalismo', d: 'Sistema descentralizado focado na posse de terras (feudos), servos camponeses e laços de suserania e vassalagem.' },
    { q: 'Onde teve início a Revolução Industrial no séc. XVIII?', a: 'Inglaterra', d: 'Começou na Inglaterra devido a reservas de carvão, ferro, capital acumulado e mão de obra abundante.' },
    { q: 'Qual conflito ideológico dividiu o mundo pós-1945?', a: 'Guerra Fria', d: 'Disputa geopolítica global de influência entre as superpotências EUA (capitalista) e URSS (socialista).' }
  ],
  arte: [
    { q: 'O que são pinturas rupestres?', a: 'Pinturas pré-históricas em cavernas', d: 'Desenhos e pinturas feitos por humanos pré-históricos em paredes de pedra, retratando animais e cenas cotidianas.' },
    { q: 'Qual técnica clássica cria a ilusão de profundidade 3D?', a: 'Perspectiva linear', d: 'Desenvolvida no Renascimento por Brunelleschi, usa pontos de fuga para dar sensação de profundidade real em telas 2D.' },
    { q: 'Quem pintou a "Última Ceia" e "Monalisa"?', a: 'Leonardo da Vinci', d: 'O polímata renascentista italiano florentino, conhecido por seu domínio do sfumato e da anatomia humana.' },
    { q: 'O que a Semana de Arte Moderna de 1922 propôs?', a: 'Ruptura acadêmica e arte puramente brasileira', d: 'A Semana propôs uma nova estética livre, misturando influências europeias e a identidade cultural do Brasil.' },
    { q: 'Quais são as três cores primárias no luz/pigmento puro?', a: 'Vermelho, Amarelo e Azul', d: 'São cores puras que não podem ser obtidas por misturas de outras cores e que geram as demais cores secundárias.' }
  ],
  filosofia: [
    { q: 'Qual a origem histórica da palavra Filosofia?', a: 'Amor à sabedoria (Philos + Sophia)', d: 'Vem do grego antigo e representa a amizade, amor ou afeição pelo conhecimento e pela sabedoria.' },
    { q: 'O que é a Maiêutica de Sócrates?', a: 'Fazer perguntas para dar à luz novas ideias', d: 'Inspirado em sua mãe parteira, Sócrates conduzia diálogos fazendo perguntas para que o interlocutor descobrisse a verdade sozinho.' },
    { q: 'Qual a diferença básica entre Ética e Moral?', a: 'Ética é reflexão racional; Moral são as regras sociais', d: 'Moral é o conjunto de normas e costumes de uma cultura; Ética é o estudo filosófico crítico dessas normas.' },
    { q: 'O que defendia o Iluminismo filosófico?', a: 'O uso da razão e da ciência contra o dogmatismo', d: 'Movimento que defendia a razão como a principal ferramenta para a libertação humana e o progresso social.' },
    { q: 'Quem escreveu os famosos diálogos com Sócrates?', a: 'Platão', d: 'Seu discípulo mais importante, que registrou os ensinamentos socráticos e fundou a Academia de Atenas.' }
  ],
  edfísica: [
    { q: 'Por que o alongamento é fundamental?', a: 'Aumenta flexibilidade e evita lesões', d: 'Prepara os músculos e articulações para a atividade, melhorando o alcance e reduzindo tensões musculares.' },
    { q: 'Quantas calorias queimamos apenas respirando?', a: 'Gasto Energético Basal', d: 'Representa a quantidade de energia que o corpo gasta em repouso absoluto para manter os órgãos funcionando.' },
    { q: 'Qual o papel principal dos carboidratos?', a: 'Fornecer energia rápida para o corpo', d: 'Eles são convertidos em glicose, que é o combustível primário preferencial para o cérebro e os músculos.' },
    { q: 'O que caracteriza a atividade física aeróbica?', a: 'Uso contínuo de oxigênio de baixa/média intensidade', d: 'Exercícios longos como corrida, ciclismo e natação, que usam oxigênio para produzir energia muscular.' },
    { q: 'Qual a função das articulações?', a: 'Conectar ossos e permitir movimentos', d: 'São pontos de junção que fornecem flexibilidade e mobilidade ao nosso esqueleto. Ex: joelho, cotovelo.' }
  ],
  idiomas: [
    { q: 'Como se diz "Bom dia" em espanhol?', a: 'Buenos días', d: 'Expressão de saudação matinal usada em todo o mundo hispanofalante.' },
    { q: 'O que significa "Arrivederci" em italiano?', a: 'Adeus / Até logo', d: 'Saudação de despedida formal em italiano, significando literalmente "até nos vermos novamente".' },
    { q: 'Qual o alfabeto fonético básico do Japonês?', a: 'Hiragana (ひらがな)', d: 'O silabário básico do japonês, usado para palavras de origem nativa japonesa e partículas gramaticais.' },
    { q: 'O que significa "Xie Xie" em Chinês?', a: 'Obrigado (谢谢)', d: 'A expressão chinesa mais comum para agradecer a alguém por algo.' },
    { q: 'Qual saudação informal coreana significa "Olá"?', a: 'Annyeong (안녕)', d: 'Usada de forma informal entre amigos próximos ou pessoas mais jovens para saudar ou se despedir.' }
  ]
};

// ── LEADERBOARD FICTIONAL DATABASE ────────────────────
const leaderboardData = [
  { name: 'Laura M.', emoji: '🦉', xp: 1580, isUser: false },
  { name: 'Gabriel F.', emoji: '🦊', xp: 1350, isUser: false },
  { name: 'Mariana S.', emoji: '🐧', xp: 1280, isUser: false },
  { name: 'Felipe A.', emoji: '🦁', xp: 1190, isUser: false },
  { name: 'Juliana C.', emoji: '🦋', xp: 1100, isUser: false },
  { name: 'Lucas R.', emoji: '🐯', xp: 1020, isUser: false },
  { name: 'Aline P.', emoji: '🐬', xp: 950, isUser: false },
  { name: 'Pedro V.', emoji: '🐧', xp: 880, isUser: false }
];

// ── FLASHCARDS LOGIC ──────────────────────────────────
function startFlashcardDeck(subject) {
  state.flashcards.deck = subject;
  state.flashcards.cards = shuffleArray([...flashcardDecks[subject]]);
  state.flashcards.current = 0;
  state.flashcards.xpEarned = 0;

  // Reset Card UI
  const fc = document.getElementById('active-flashcard');
  if (fc) fc.classList.remove('flipped');

  // Load first card
  loadFlashcard();

  // Hide actions initially
  const actions = document.getElementById('fc-actions');
  if (actions) actions.classList.remove('visible');

  goTo('screen-flashcard-player');
}

function loadFlashcard() {
  const { cards, current } = state.flashcards;
  const card = cards[current];
  const total = cards.length;

  const subjectNames = {
    matematica: 'Matemática ➗', portugues: 'Português 📖',
    ciencias: 'Ciências 🔬', historia: 'História 🏛️',
    arte: 'Arte 🎨', filosofia: 'Filosofia 🤔',
    edfísica: 'Educação Física 🏃', idiomas: 'Idiomas 🌐'
  };
  const subjName = subjectNames[state.flashcards.deck] || state.flashcards.deck;

  // Elements
  document.getElementById('fc-subject-tag').textContent = subjName;
  document.getElementById('fc-subject-tag-back').textContent = subjName;
  document.getElementById('fc-question-text').textContent = card.q;
  document.getElementById('fc-answer-text').textContent = card.a;
  document.getElementById('fc-explanation-text').textContent = card.d;

  // Counter & Progress
  document.getElementById('fc-counter').textContent = `${current + 1} / ${total}`;
  document.getElementById('fc-progress-fill').style.width = `${((current) / total) * 100}%`;
}

function flipFlashcard() {
  const fc = document.getElementById('active-flashcard');
  if (!fc) return;

  const isFlipped = fc.classList.toggle('flipped');
  const actions = document.getElementById('fc-actions');
  if (actions) {
    if (isFlipped) {
      actions.classList.add('visible');
    } else {
      actions.classList.remove('visible');
    }
  }
}

function rateFlashcard(rating) {
  const xpMap = { easy: 15, medium: 10, hard: 5 };
  const xpGain = xpMap[rating] || 10;

  state.xp += xpGain;
  state.flashcards.xpEarned += xpGain;
  updateAllXP();
  showXpPopup(xpGain, 'Flash Card! 🃏');

  // Hide actions and flip card back to front
  const actions = document.getElementById('fc-actions');
  if (actions) actions.classList.remove('visible');

  const fc = document.getElementById('active-flashcard');
  if (fc) fc.classList.remove('flipped');

  setTimeout(() => {
    state.flashcards.current++;
    if (state.flashcards.current < state.flashcards.cards.length) {
      loadFlashcard();
    } else {
      // Completed deck
      showToast(`🎉 Baralho concluído! Você ganhou +${state.flashcards.xpEarned} XP!`);
      setTimeout(() => goBack(), 1200);
    }
  }, 400); // Wait for front flip animation
}

// ── DESAFIOS & RANKING ────────────────────────────────
function switchDesafioTab(tab) {
  const tabBtns = document.querySelectorAll('.tab-btn');
  const panelChallenge = document.getElementById('panel-challenge');
  const panelRanking = document.getElementById('panel-ranking');

  if (tab === 'challenge') {
    tabBtns[0].classList.add('active');
    tabBtns[1].classList.remove('active');
    if (panelChallenge) panelChallenge.classList.add('active');
    if (panelRanking) panelRanking.classList.remove('active');
  } else {
    tabBtns[0].classList.remove('active');
    tabBtns[1].classList.add('active');
    if (panelChallenge) panelChallenge.classList.remove('active');
    if (panelRanking) panelRanking.classList.add('active');
    renderLeaderboard();
  }
}

function startDailyChallenge() {
  if (state.dailyChallenge.completed) {
    if (!confirm('Você já concluiu o desafio hoje! Deseja jogar novamente para treinar (sem ganhar XP extra)?')) {
      return;
    }
  }

  // Generate 5 mixed questions across all subjects in the user's active grade
  const gradeQs = quizDB[state.currentGrade] || quizDB['6ano'];
  const allMixedQs = [];
  
  Object.keys(gradeQs).forEach(subj => {
    if (gradeQs[subj] && gradeQs[subj].length > 0) {
      gradeQs[subj].forEach(q => {
        allMixedQs.push({ ...q, subject: subj });
      });
    }
  });

  if (allMixedQs.length < 5) {
    showToast('⚠️ Erro ao carregar o Desafio Diário. Tente novamente.');
    return;
  }

  // Shuffle and pick 5 questions
  const pickedQs = shuffleArray([...allMixedQs]).slice(0, 5);

  // Set challenge parameters in main quiz system
  state.quiz.questions = pickedQs;
  state.quiz.current = 0;
  state.quiz.score = 0;
  state.quiz.answered = false;
  state.quiz.isChallenge = true;

  // Set visual header in exercises
  const headerSubj = document.querySelector('.quiz-subject');
  if (headerSubj) headerSubj.textContent = '⚡ DESAFIO DIÁRIO (XP DUPLO)';

  // Switch screen and run
  showQuestion();
  goTo('screen-exercicios');
}

function updateChallengeCountdown() {
  const timerEl = document.getElementById('challenge-countdown');
  if (!timerEl) return;

  const update = () => {
    const now = new Date();
    const midnight = new Date(now.getFullYear(), now.getMonth(), now.getDate() + 1, 0, 0, 0);
    const diff = midnight - now;

    const hours = Math.floor(diff / (1000 * 60 * 60));
    const mins = Math.floor((diff / (1000 * 60)) % 60);
    const secs = Math.floor((diff / 1000) % 60);

    const pad = (n) => n.toString().padStart(2, '0');
    timerEl.textContent = `⏱️ Reseta em: ${pad(hours)}:${pad(mins)}:${pad(secs)}`;
  };
  
  update();
  setInterval(update, 1000);
}

function renderLeaderboard() {
  const container = document.getElementById('leaderboard-list');
  if (!container) return;
  container.innerHTML = '';

  // Integrate current user dynamically into leaderboard based on their actual XP
  const name = state.user ? state.user.nome.split(' ')[0] : 'Estudante';
  const emoji = state.avatarEmoji || '🦉';
  
  const userRankData = { name, emoji, xp: state.xp, isUser: true };
  const allList = [...leaderboardData, userRankData];

  // Sort by XP descending
  allList.sort((a, b) => b.xp - a.xp);

  // Render top 10 list
  allList.forEach((item, index) => {
    const rank = index + 1;
    const row = document.createElement('div');
    row.className = `leaderboard-item ${item.isUser ? 'user-item' : ''}`;
    
    row.innerHTML = `
      <span class="lb-rank">${rank}</span>
      <span class="lb-avatar">${item.emoji}</span>
      <span class="lb-name">${item.name} ${item.isUser ? '(Você)' : ''}</span>
      <span class="lb-xp">${item.xp.toLocaleString('pt-BR')} XP</span>
    `;

    container.appendChild(row);
  });
}

// ── INIT ───────────────────────────────────────────────
document.addEventListener('DOMContentLoaded', () => {
  initAuth();
  initDiagnostico();
  initFilters();
  initQuiz();
  initTutorChat();
  initMicroInteractions();
  animateBarsOnVisible();
  initSplash();
  updateChallengeCountdown();

  // Global touch swipe for navigation
  let touchStartX = 0;
  document.addEventListener('touchstart', (e) => { touchStartX = e.touches[0].clientX; }, { passive: true });
  document.addEventListener('touchend', (e) => {
    const diff = e.changedTouches[0].clientX - touchStartX;
    if (diff > 80) {
      const active = document.querySelector('.screen.active');
      if (active && active.classList.contains('app-screen')) {
        goBack();
      }
    }
  }, { passive: true });

  // Demo: pre-fill login for easy testing
  const logEmail = document.getElementById('log-email');
  const logSenha = document.getElementById('log-senha');
  if (logEmail) logEmail.value = 'ana@knowly.app';
  if (logSenha) logSenha.value = '123456';

  console.log('🦉 Knowly App initialized!');
});
