import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface NumberFactSpec {
  prompt: string;
  answer: string;
  pool: string[];
  difficulty: 'facil' | 'medio' | 'dificil';
  book: string;
  testament: 'Antigo Testamento' | 'Novo Testamento';
  category: RawQuestionInput['category'];
  reference: string;
  explanation: string;
}

const NUMBER_FACTS: NumberFactSpec[] = [
  { prompt: 'Quantos livros formam o cânon completo da Bíblia Sagrada (Antigo e Novo Testamentos)?', answer: '66 livros (39 no AT e 27 no NT)', pool: ['73 livros', '60 livros', '52 livros', '64 livros'], difficulty: 'facil', book: '2 Timóteo', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Gênesis a Apocalipse', explanation: 'O cânon bíblico protestante e adventista contém 39 livros no Antigo Testamento e 27 no Novo Testamento, totalizando 66 livros.' },
  { prompt: 'Quantos dias e noites choveu sobre a terra no início do Dilúvio nos dias de Noé?', answer: '40 dias e 40 noites', pool: ['7 dias e 7 noites', '30 dias e 30 noites', '150 dias e 150 noites', '12 dias e 12 noites'], difficulty: 'facil', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 7:12', explanation: 'Choveu ininterruptamente por quarenta dias e quarenta noites, embora as águas prevalecessem por 150 dias.' },
  { prompt: 'Quantas pessoas foram salvas dentro da arca de Noé durante o Dilúvio?', answer: '8 pessoas', pool: ['6 pessoas', '10 pessoas', '12 pessoas', '4 pessoas'], difficulty: 'facil', book: '1 Pedro', testament: 'Novo Testamento', category: 'Pentateuco', reference: 'Gênesis 7:13; 1 Pedro 3:20', explanation: 'Foram salvos Noé, sua esposa, seus três filhos (Sem, Cam e Jafé) e as três noras.' },
  { prompt: 'Quantas pragas Deus enviou sobre o Egito antes da libertação de Israel?', answer: '10 pragas', pool: ['7 pragas', '12 pragas', '9 pragas', '14 pragas'], difficulty: 'facil', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 7–12', explanation: 'Foram dez pragas sucessivas demonstrando a soberania do Deus de Israel sobre os deuses egípcios.' },
  { prompt: 'Quantos anos o povo de Israel peregrinou pelo deserto após a incredulidade em Cades-Barneia?', answer: '40 anos', pool: ['7 anos', '20 anos', '70 anos', '12 anos'], difficulty: 'facil', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Números 14:33-34', explanation: 'Um ano para cada um dos quarenta dias que os espias gastaram reconhecendo Canaã.' },
  { prompt: 'Quantos anos viveu Moisés antes de falecer no monte Nebo?', answer: '120 anos', pool: ['100 anos', '110 anos', '147 anos', '95 anos'], difficulty: 'dificil', book: 'Deuteronômio', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Deuteronômio 34:7', explanation: 'Moisés viveu 120 anos (40 no Egito, 40 em Midiã e 40 liderando Israel), sem que seus olhos se escurecessem.' },
  { prompt: 'Quantas pedras lisas Davi escolheu no ribeiro antes de enfrentar Golias?', answer: '5 pedras', pool: ['3 pedras', '7 pedras', '1 pedra', '12 pedras'], difficulty: 'medio', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 17:40', explanation: 'Davi escolheu cinco pedras lisas, embora tenha bastado apenas uma pedra lançada pela funda com fé em Deus.' },
  { prompt: 'Quantos homens permaneceram no exército de Gideão após a prova da água?', answer: '300 homens', pool: ['100 homens', '1.000 homens', '120 homens', '700 homens'], difficulty: 'medio', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Juízes 7:7', explanation: 'De 32.000 homens iniciais, Deus reduziu a força para apenas 300 para que a vitória fosse claramente divina.' },
  { prompt: 'Quantos dias Neemias levou para reconstruir os muros destruídos de Jerusalém?', answer: '52 dias', pool: ['40 dias', '70 dias', '120 dias', '30 dias'], difficulty: 'dificil', book: 'Neemias', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Neemias 6:15', explanation: 'Com oração, vigilância e trabalho cooperativo, a muralha foi concluída em cinquenta e dois dias.' },
  { prompt: 'Quantos anos durou o cativeiro babilônico de Judá profetizado por Jeremias?', answer: '70 anos', pool: ['40 anos', '50 anos', '100 anos', '430 anos'], difficulty: 'dificil', book: 'Jeremias', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Jeremias 25:11; 29:10', explanation: 'O cativeiro durou setenta anos até o decreto restaurador de Ciro.' },
  { prompt: 'Quantas tardes e manhãs compõem a grande profecia de Daniel 8:14?', answer: '2.300 tardes e manhãs (anos proféticos)', pool: ['1.260 dias', '490 dias', '1.000 anos', '700 dias'], difficulty: 'dificil', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 8:14', explanation: 'Pelo princípio dia-ano (457 a.C. a 1844 d.C.), marca o início da purificação do santuário celestial.' },
  { prompt: 'Quantos dias e noites Jesus jejuou no deserto antes de ser tentado pelo diabo?', answer: '40 dias e 40 noites', pool: ['7 dias e 7 noites', '21 dias e 21 noites', '3 dias e 3 noites', '12 dias e 12 noites'], difficulty: 'facil', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 4:2', explanation: 'Jesus jejuou quarenta dias e quarenta noites em preparo espiritual e venceu o tentador com a Palavra de Deus.' },
  { prompt: 'Quantos cestos cheios de pedaços sobraram após a multiplicação dos cinco pães e dois peixinhos?', answer: '12 cestos', pool: ['7 cestos', '5 cestos', '3 cestos', '40 cestos'], difficulty: 'medio', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 14:20; João 6:13', explanation: 'Sobraram doze cestos cheios, um para cada apóstolo que distribuiu o pão à multidão de cinco mil homens.' },
  { prompt: 'Quantos dias Lázaro já estava sepultado quando Jesus chegou a Betânia e o ressuscitou?', answer: '4 dias', pool: ['2 dias', '3 dias', '7 dias', '1 dia'], difficulty: 'medio', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 11:17, 39', explanation: 'Marta lembrou que já havia quatro dias desde o sepultamento, evidenciando o poder absoluto de Cristo sobre a morte.' },
  { prompt: 'Por quantas moedas de prata Judas Iscariotes concordou em trair Jesus?', answer: '30 moedas de prata', pool: ['20 moedas de prata', '12 moedas de prata', '50 moedas de prata', '100 moedas de prata'], difficulty: 'medio', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 26:15; Zacarias 11:12', explanation: 'Trinta moedas de prata cumpriam a profecia messiânica registrada em Zacarias 11:12-13.' },
  { prompt: 'Quantos dias Jesus apareceu aos discípulos após a ressurreição antes de ascender ao céu?', answer: '40 dias', pool: ['7 dias', '10 dias', '50 dias', '12 dias'], difficulty: 'medio', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 1:3', explanation: 'Durante quarenta dias Jesus apresentou provas infalíveis da Sua ressurreição e ensinou sobre o reino de Deus.' },
  { prompt: 'Quantas pessoas aproximadamente foram batizadas no dia de Pentecostes após a pregação de Pedro?', answer: 'Cerca de 3.000 almas', pool: ['Cerca de 120 pessoas', 'Cerca de 500 pessoas', 'Cerca de 5.000 pessoas', 'Cerca de 1.000 pessoas'], difficulty: 'dificil', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 2:41', explanation: 'Cerca de três mil pessoas aceitaram a mensagem de arrependimento e salvação em Cristo e foram batizadas naquele dia.' },
  { prompt: 'Quantos diáconos foram escolhidos pela igreja de Jerusalém em Atos 6 (incluindo Estêvão e Filipe)?', answer: '7 diáconos', pool: ['12 diáconos', '3 diáconos', '10 diáconos', '5 diáconos'], difficulty: 'dificil', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 6:3-5', explanation: 'Sete homens de boa reputação, cheios do Espírito e de sabedoria, foram separados para o serviço assistencial.' },
  { prompt: 'Quantos anos durou o período profético dos "tempos, e tempos, e metade de um tempo" (1.260 dias) na profecia?', answer: '1.260 anos literais', pool: ['1.000 anos', '2.300 anos', '490 anos', '70 anos'], difficulty: 'dificil', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 7:25; Apocalipse 12:6, 14', explanation: 'Em profecia simbólica, 3 anos e meio = 42 meses = 1.260 dias proféticos = 1.260 anos literais (538 a 1798 d.C.).' },
  { prompt: 'Quantos são os selos, as trombetas e as últimas pragas estruturados no livro de Apocalipse?', answer: '7 de cada série', pool: ['12 de cada série', '3 de cada série', '10 de cada série', '4 de cada série'], difficulty: 'medio', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 6; 8; 16', explanation: 'O número sete simboliza plenitude divina: sete igrejas, sete selos, sete trombetas e sete últimas pragas.' },
];

const HANDCRAFTED_QUESTIONS: RawQuestionInput[] = [
  {
    question: 'Qual mandamento do Decálogo começa especificamente com a palavra "Lembra-te"?',
    options: [
      'O quarto mandamento, sobre a santificação do sábado',
      'O quinto mandamento, sobre honrar pai e mãe',
      'O primeiro mandamento, sobre não ter outros deuses',
      'O oitavo mandamento, sobre não furtar',
    ],
    correctIndex: 0,
    difficulty: 'facil',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Êxodo 20:8-11',
    explanation: 'Deus iniciou o quarto mandamento com "Lembra-te do dia de sábado" porque Ele já o havia instituído na Criação (Gênesis 2:1-3).',
  },
  {
    question: 'Segundo Gênesis 1 e 2, em qual dia da semana da Criação Deus abençoou e santificou o sábado?',
    options: ['No sétimo dia', 'No sexto dia', 'No primeiro dia', 'No quarto dia'],
    correctIndex: 0,
    difficulty: 'facil',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 2:1-3',
    explanation: 'Deus descansou no sétimo dia de toda a Sua obra, abençoou o sétimo dia e o santificou antes mesmo da entrada do pecado.',
  },
  {
    question: 'De acordo com Levítico 23:32 e Marcos 1:32, quando começa e quando termina o dia bíblico de sábado?',
    options: [
      'De pôr do sol de sexta-feira ao pôr do sol de sábado',
      'Da meia-noite de sexta-feira à meia-noite de sábado',
      'Do nascer do sol de sábado ao nascer do sol de domingo',
      'Do meio-dia de sexta-feira ao meio-dia de sábado',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'Levítico',
    testament: 'Antigo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Gênesis 1:5; Levítico 23:32; Lucas 23:54-56',
    explanation: 'Na contagem bíblica ("houve tarde e manhã"), o sábado se estende do pôr do sol da sexta-feira até o pôr do sol do sábado.',
  },
  {
    question: 'Na explicação de Cristo em João 11:11-14 e 1 Tessalonicenses 4:13-15, a que a Bíblia compara a morte?',
    options: [
      'A um sono profundo e inconsciente até a ressurreição',
      'À passagem imediata para um corpo espiritual no céu',
      'A um período de purgação consciente intermediária',
      'À reencarnação em outra existência terrena',
    ],
    correctIndex: 0,
    difficulty: 'facil',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'João 11:11-14; Eclesiastes 9:5; 1 Tessalonicenses 4:13-16',
    explanation: 'Jesus chamou a morte de Lázaro de "sono", ensinando que os mortos dormem inconscientes até o chamado da ressurreição.',
  },
  {
    question: 'O que significa a "segunda morte" descrita em Apocalipse 20:14 e 21:8?',
    options: [
      'A destruição completa e eterna do pecado, de Satanás e dos ímpios no lago de fogo',
      'Um segundo período de provação após a primeira ressurreição',
      'Um tormento consciente sem fim em chamas eternas',
      'A morte física comum herdada de Adão',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Apocalipse 20:14; Malaquias 4:1-3; 2 Pedro 3:7',
    explanation: 'A Bíblia ensina que o salário do pecado é a morte (extinção total da vida), não tormento consciente eterno; o fogo consumidor reduzirá o mal a cinzas.',
  },
  {
    question: 'Por que Paulo afirma em 1 Coríntios 6:19-20 que o cristão deve glorificar a Deus no seu corpo?',
    options: [
      'Porque o corpo é templo do Espírito Santo e foi comprado por alto preço',
      'Porque a salvação depende de jejuns físicos severos',
      'Porque apenas o corpo físico é mortal enquanto o espírito já é imortal',
      'Porque a alimentação determina quem entra na Nova Jerusalém por mérito',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: '1 Coríntios 6:19-20; 10:31',
    explanation: 'O cuidado com a saúde física, mental e espiritual é ato de mordomia e gratidão a Cristo que nos resgatou.',
  },
  {
    question: 'Qual prática bíblica antecede a distribuição do pão e do cálice na Ceia do Senhor entre os adventistas?',
    options: [
      'O rito da humildade (lava-pés) instituído por Jesus em João 13',
      'A oferta de incenso sobre um altar lateral',
      'A leitura silenciosa de penitências em latim',
      'A aspersão de água sobre os participantes',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'João 13:14-15; 1 Coríntios 11:23-26',
    explanation: 'Jesus lavou os pés dos discípulos e disse: "Dei-vos o exemplo, para que, como eu vos fiz, façais vós também."',
  },
  {
    question: 'Por que a Igreja Adventista utiliza suco de uva puro e pão sem fermento na Santa Ceia?',
    options: [
      'Porque o fermento simboliza o pecado e a corrupção, e Jesus usou o fruto da videira não fermentado na Páscoa',
      'Porque o pão com fermento não existia na Palestina do século I',
      'Para diferenciar a cerimônia das festas de primavera do templo',
      'Apenas por costume regional moderno sem base nas Escrituras',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Êxodo 12:15; 1 Coríntios 5:7-8; Mateus 26:29',
    explanation: 'Na Páscoa bíblica removia-se todo fermento (símbolo do pecado); pão ázimo e suco puro de uva representam o corpo sem mácula e o sangue puro de Cristo.',
  },
  {
    question: 'Segundo 1 Tessalonicenses 4:16-17 e Apocalipse 1:7, como será a segunda vinda de Jesus Cristo?',
    options: [
      'Literal, visível a todo olho, audível com trombeta de Deus e gloriosa nas nuvens',
      'Secreta e silenciosa, percebida apenas pelos crentes que desaparecerem',
      'Apenas uma vinda espiritual interior na conversão de cada pessoa',
      'Restrita à cidade terrestre de Jerusalém sem visibilidade global',
    ],
    correctIndex: 0,
    difficulty: 'facil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Mateus 24:27, 30; Atos 1:11; Apocalipse 1:7',
    explanation: 'Jesus advertiu contra qualquer ideia de volta secreta ("não acrediteis") e prometeu que todo olho O verá.',
  },
  {
    question: 'Qual é o destino dos salvos imediatamente após a volta de Jesus, durante os mil anos de Apocalipse 20?',
    options: [
      'Sobem para reinar e julgar com Cristo no Céu, enquanto a Terra fica desolada',
      'Permanecem na Terra atual convertendo os ímpios restantes',
      'Ficam dormindo no sepulcro até o fim do milênio',
      'Passam mil anos construindo cidades terrenas em Canaã',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'João 14:2-3; 1 Tessalonicenses 4:17; Apocalipse 20:4-6; Jeremias 4:23-26',
    explanation: 'Na primeira ressurreição os santos sobem ao encontro do Senhor nos ares para habitar nas moradas do Pai durante o milênio.',
  },
  {
    question: 'Quem são os únicos seres vivos que permanecem na Terra durante o milênio de Apocalipse 20?',
    options: [
      'Satanás e seus anjos caídos, aprisionados simbolicamente pelas circunstâncias em uma Terra desolada',
      'Os mártires da grande tribulação',
      'As nações que nunca ouviram o evangelho',
      'Os reis terrestres em paz mundial',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 20:1-3; Jeremias 4:23-27',
    explanation: 'Com os salvos no Céu e os ímpios mortos pela glória da vinda de Cristo, Satanás fica sem ninguém para tentar no "abismo" (a Terra caótica).',
  },
  {
    question: 'Qual capítulo de Hebreus explica que o santuário terrestre foi apenas figura e sombra do verdadeiro santuário no Céu?',
    options: ['Hebreus 8 e 9', 'Hebreus 1 e 2', 'Hebreus 5 e 6', 'Hebreus 12 e 13'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Hebreus',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Hebreus 8:1-5; 9:23-24',
    explanation: 'Hebreus 8:2 e 8:5 mostram que Jesus é ministro do santuário verdadeiro erguido pelo Senhor, do qual o tabernáculo de Moisés era cópia.',
  },
  {
    question: 'Em Daniel 9:24-27, quantas semanas proféticas foram determinadas (cortadas) especificamente para o povo judeu e Jerusalém?',
    options: ['70 semanas (490 anos)', '7 semanas (49 anos)', '62 semanas (434 anos)', '100 semanas (700 anos)'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Daniel',
    testament: 'Antigo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Daniel 9:24',
    explanation: 'As 70 semanas (490 anos) correspondem à primeira porção dos 2.300 anos iniciados em 457 a.C., culminando no Messias.',
  },
  {
    question: 'Segundo Daniel 9:25-27, em que ano exato Jesus foi ungido como o Messias no Seu batismo após 69 semanas (483 anos) a partir de 457 a.C.?',
    options: ['27 d.C.', '31 d.C.', '34 d.C.', '70 d.C.'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Daniel',
    testament: 'Antigo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Daniel 9:25; Lucas 3:1, 21-22',
    explanation: 'Contando 483 anos a partir do outono de 457 a.C. chega-se exatamente ao ano 27 d.C. (15º ano de Tibério César), quando Jesus foi batizado.',
  },
  {
    question: 'Em que ano Jesus pôs fim aos sacrifícios e ofertas cerimoniais na "metade da última semana" de Daniel 9:27?',
    options: ['31 d.C. (na cruz do Calvário)', '27 d.C. (no batismo)', '34 d.C. (no apedrejamento de Estêvão)', '1844 d.C. (no juízo)'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Daniel',
    testament: 'Antigo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Daniel 9:27; Mateus 27:51',
    explanation: 'Três anos e meio após 27 d.C., na primavera de 31 d.C., Cristo morreu na cruz e o véu do templo se rasgou.',
  },
  {
    question: 'Qual marco encerrou as 70 semanas (490 anos) de Daniel 9:24 no ano 34 d.C., abrindo o evangelho oficialmente aos gentios?',
    options: [
      'A rejeição formal do evangelho pelo Sinédrio e o martírio de Estêvão',
      'A destruição do templo por Tito',
      'O nascimento de João Batista',
      'A fuga de Paulo para Roma',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Daniel 9:24; Atos 7:54-60; 8:1-4',
    explanation: 'Em 34 d.C. completaram-se os 490 anos para Israel como nação teocrática; após Estêvão, o evangelho avançou para Samaria e aos gentios.',
  },
  {
    question: 'Como o livro de Apocalipse 19:10 define diretamente "o testemunho de Jesus"?',
    options: [
      'É o espírito de profecia',
      'É a tradição apostólica oral',
      'É o concílio das sete igrejas',
      'É apenas o cântico de Moisés',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Doutrina Adventista',
    reference: 'Apocalipse 19:10; 12:17',
    explanation: 'O anjo explicou a João: "O testemunho de Jesus é o espírito de profecia", conectando-o às marcas do povo remanescente em Apocalipse 12:17.',
  },
  {
    question: 'Qual é o conteúdo central da Primeira Mensagem Angélica em Apocalipse 14:6-7?',
    options: [
      'Temer a Deus, dar-Lhe glória pela chegada da hora do juízo e adorar o Criador do céu, da terra e do mar',
      'Anunciar o milênio de paz terrestre antes da vinda de Cristo',
      'Proibir os cristãos de ler os escritos do Antigo Testamento',
      'Declarar que todos os ímpios já foram condenados antes da criação',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 14:6-7; Êxodo 20:11',
    explanation: 'A frase "aquele que fez o céu, e a terra, e o mar" remete diretamente ao quarto mandamento do sábado em Êxodo 20:11.',
  },
  {
    question: 'Qual advertência traz a Segunda Mensagem Angélica em Apocalipse 14:8 (ampliada em Apocalipse 18:1-4)?',
    options: [
      '"Caiu, caiu Babilônia" — chamando o povo de Deus a sair da confusão religiosa contrária à Bíblia',
      '"Subi para Jerusalém" — ordenando reconstruir o templo literal',
      '"Não olheis para o céu" — proibindo o estudo das profecias',
      '"Cumpri os ritos cerimoniais de Levítico"',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 14:8; 18:2-4',
    explanation: 'Deus possui filhos sinceros espalhados nas religiões ("povo meu"), chamando-os amorosamente para fora dos erros de Babilônia.',
  },
  {
    question: 'Como Jesus descreveu a entrada do homem no Seu reino em João 3:5 durante a conversa com Nicodemos?',
    options: [
      'Nascer da água e do Espírito',
      'Cumprir sete peregrinações ao templo',
      'Ser descendente físico de Abraão',
      'Memorizar todos os salmos de Davi',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'João 3:5',
    explanation: 'O novo nascimento envolve o arrependimento e o batismo (água) unidos à obra regeneradora do Espírito Santo.',
  },
  {
    question: 'Em Mateus 24:14, qual sinal Jesus deu como precursor direto do fim deste mundo?',
    options: [
      'Este evangelho do reino será pregado em todo o mundo em testemunho a todas as nações',
      'Todas as línguas humanas voltarão a ser uma só',
      'Um terceiro templo de pedra será erguido em Roma',
      'Cessarão completamente todas as guerras por mil anos antes da volta',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 24:14',
    explanation: 'A pregação global do evangelho eterno a toda nação, tribo, língua e povo antecede o glorioso retorno de Cristo.',
  },
  {
    question: 'Qual é o único pecado que Jesus advertiu não ter perdão porque rejeita deliberadamente o único meio de convencimento divino?',
    options: [
      'A blasfêmia contra o Espírito Santo (rejeição persistente e endurecida à Sua voz)',
      'A dúvida momentânea de um discípulo diante da provação',
      'Comer sem lavar as mãos antes das refeições',
      'Esquecer uma oferta voluntária no templo',
    ],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 12:31-32',
    explanation: 'Não se trata de um deslize isolado em pessoa arrependida, mas da resistência contínua e definitiva ao Espírito Santo que impede o arrependimento.',
  },
  {
    question: 'Que nome recebeu o lugar na arca de Noé, na Bíblia, que simboliza a cobertura expiatória e deu origem à raiz hebraica de "propiciação"?',
    options: ['Betume (kopher) por dentro e por fora', 'Cedro do Líbano', 'Ouro de Ofir', 'Linho fino torcido'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 6:14',
    explanation: 'Em Gênesis 6:14, o verbo e substantivo hebraico kaphar/kopher ("cobrir com betume") tem a mesma raiz de "fazer expiação" e propiciatório.',
  },
  {
    question: 'Qual profeta do Antigo Testamento caminhou descalço e nu (sem a túnica exterior de profeta) por três anos como sinal contra o Egito e a Etiópia?',
    options: ['Isaías', 'Ezequiel', 'Amós', 'Ageu'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Isaías',
    testament: 'Antigo Testamento',
    category: 'Profetas',
    reference: 'Isaías 20:2-4',
    explanation: 'Deus ordenou a Isaías andar sem saco e sem sandálias como sinal profético de que a Assíria levaria cativos os egípcios e etíopes.',
  },
  {
    question: 'Quem foi o jovem que caiu da janela do terceiro andar enquanto dormia durante um longo discurso de Paulo em Trôade?',
    options: ['Êutico', 'Tíquico', 'Trófimo', 'Aristárquico'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Atos 20:9-12',
    explanation: 'Êutico caiu do terceiro andar e foi levantado vivo por Deus através de Paulo.',
  },
  {
    question: 'Qual era o nome do escriba fiel que escreveu o rolo profético ditado por Jeremias e o leu diante do povo e dos príncipes?',
    options: ['Baruque', 'Seraías', 'Gedalias', 'Safã'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: 'Jeremias',
    testament: 'Antigo Testamento',
    category: 'Profetas',
    reference: 'Jeremias 36:4-10',
    explanation: 'Baruque, filho de Nerias, foi o fiel secretário e amigo do profeta Jeremias.',
  },
  {
    question: 'Quem se tornou o primeiro rei após Salomão a governar apenas sobre Judá e Benjamim enquanto dez tribos formaram o Reino do Norte?',
    options: ['Roboão', 'Abias', 'Asa', 'Acaz'],
    correctIndex: 0,
    difficulty: 'dificil',
    book: '1 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: '1 Reis 12:16-21',
    explanation: 'Após Roboão endurecer o jugo sobre o povo, apenas Judá e Benjamim permaneceram fiéis à casa de Davi.',
  },
  {
    question: 'Qual é o capítulo mais curto e qual é o capítulo mais longo da Bíblia Sagrada, respectivamente?',
    options: [
      'Salmo 117 (2 versículos) e Salmo 119 (176 versículos)',
      'Salmo 1 (6 versículos) e Isaías 66 (24 versículos)',
      'Obadias 1 e Gênesis 1',
      'Judas 1 e Mateus 24',
    ],
    correctIndex: 0,
    difficulty: 'facil',
    book: 'Salmos',
    testament: 'Antigo Testamento',
    category: 'Poéticos & Sabedoria',
    reference: 'Salmos 117; 119',
    explanation: 'O Salmo 117 tem apenas 2 versículos, enquanto o Salmo 119 é um grande acróstico de 176 versículos exaltando a Lei e Palavra de Deus.',
  },
  {
    question: 'Em qual livro e capítulo encontramos as nove qualidades descritas como "o fruto do Espírito"?',
    options: ['Gálatas 5:22-23', 'Romanos 12:9-12', 'Efésios 4:1-6', '1 Coríntios 13:4-7'],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'Gálatas',
    testament: 'Novo Testamento',
    category: 'Epístolas',
    reference: 'Gálatas 5:22-23',
    explanation: 'Amor, alegria, paz, longanimidade, benignidade, bondade, fidelidade, mansidão e domínio próprio formam o fruto singular do Espírito.',
  },
  {
    question: 'Em Efésios 6:10-18, qual peça da armadura de Deus é chamada de "a espada do Espírito"?',
    options: [
      'A Palavra de Deus',
      'O escudo da fé',
      'O capacete da salvação',
      'A couraça da justiça',
    ],
    correctIndex: 0,
    difficulty: 'medio',
    book: 'Efésios',
    testament: 'Novo Testamento',
    category: 'Epístolas',
    reference: 'Efésios 6:17',
    explanation: 'A única arma ofensiva da armadura espiritual cristã é a Palavra de Deus, a espada do Espírito.',
  },
];

// Additional structured banks to expand well beyond 1,500 unique questions cleanly:
interface ExtraTopicSpec {
  subject: string;
  fact: string;
  ref: string;
  book: string;
  testament: Testament;
  category: RawQuestionInput['category'];
  difficulty: 'facil' | 'medio' | 'dificil';
}

type Testament = 'Antigo Testamento' | 'Novo Testamento';

const EXTRA_TOPICS: ExtraTopicSpec[] = [
  { subject: 'Arca de Noé', fact: 'Construída em madeira de gofer com três andares e 300 côvados de comprimento', ref: 'Gênesis 6:14-16', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { subject: 'Escada de Jacó', fact: 'Visão em Betel onde anjos subiam e desciam simbolizando Cristo como ponte entre o céu e a terra', ref: 'Gênesis 28:12; João 1:51', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { subject: 'Sarça Ardente', fact: 'Arbusto no monte Horebe que ardia em fogo sem se consumir quando Deus chamou Moisés', ref: 'Êxodo 3:2-6', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'facil' },
  { subject: 'Coluna de nuvem e de fogo', fact: 'Sinal visível da presença de Deus guiando Israel de dia e de noite no deserto', ref: 'Êxodo 13:21-22', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'facil' },
  { subject: 'Águas amargas de Mara', fact: 'Águas tornadas doces por Deus após Moisés lançar nelas uma madeira indicada pelo Senhor', ref: 'Êxodo 15:23-25', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'dificil' },
  { subject: 'Rocha de Horebe ferida por Moisés', fact: 'Fornceu água viva ao povo no deserto e simbolizava Cristo ferido por nós', ref: 'Êxodo 17:6; 1 Coríntios 10:4', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { subject: 'Vara de Arão que floresceu', fact: 'Vara da tribo de Levi que brotou, floresceu e produziu amêndoas maduras em uma noite', ref: 'Números 17:8', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { subject: 'Cidades de Refúgio', fact: 'Seis cidades designadas em Israel para abrigar quem cometesse homicídio involuntário até julgamento justo', ref: 'Números 35:6-15; Josué 20:1-9', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'dificil' },
  { subject: 'Velo de lã de Gideão', fact: 'Sinal duplo pedido a Deus no lagar: primeiro só o velo molhado, depois só o chão molhado', ref: 'Juízes 6:36-40', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'medio' },
  { subject: 'Fundação da Casa de Davi em Jerusalém', fact: 'Davi trouxe a arca para a cidade e compôs salmos de ação de graças para os cantores levitas', ref: '2 Samuel 6; 1 Crônicas 16', book: '2 Samuel', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'dificil' },
  { subject: 'Ramos de azeite e corvo no ribeiro de Querite', fact: 'Corvos levavam pão e carne pela manhã e à tarde para sustentar o profeta Elias na seca', ref: '1 Reis 17:4-6', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'medio' },
  { subject: 'Azeite multiplicado da viúva de Sarepta', fact: 'A farinha da panela não acabou e o azeite da botija não faltou até voltar a chover', ref: '1 Reis 17:14-16', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'medio' },
  { subject: 'Machado que flutuou no Jordão', fact: 'Eliseu lançou um pedaço de madeira na água fazendo emergir o ferro de machado emprestado', ref: '2 Reis 6:5-7', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'dificil' },
  { subject: 'Relógio de sol de Acaz', fact: 'Sinal de cura concedido ao rei Ezequias quando a sombra retrocedeu dez graus', ref: '2 Reis 20:9-11; Isaías 38:8', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'dificil' },
  { subject: 'Festa de Purim', fact: 'Comemoração anual judaica instituída após o livramento da conspiração de Hamã nos dias de Ester', ref: 'Ester 9:24-28', book: 'Ester', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'dificil' },
  { subject: 'Vale de ossos secos', fact: 'Visão dada a Ezequiel ilustrando a restauração espiritual e nacional do povo de Deus pelo Espírito', ref: 'Ezequiel 37:1-14', book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'medio' },
  { subject: 'Cova dos leões', fact: 'Livramento de Daniel quando o anjo do Senhor fechou a boca dos leões durante a noite', ref: 'Daniel 6:16-22', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', difficulty: 'facil' },
  { subject: 'Fornalha de fogo ardente', fact: 'Livramento dos três jovens hebreus acompanhados pelo quarto homem semelhante ao Filho dos deuses', ref: 'Daniel 3:19-27', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', difficulty: 'facil' },
  { subject: 'Estrela de Belém e os magos do Oriente', fact: 'Guiados até o menino Jesus, ofereceram-Lhe presentes de ouro, incenso e mirra', ref: 'Mateus 2:1-11', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Moeda na boca do peixe', fact: 'Milagre ordenado a Pedro em Cafarnaum para pagar o imposto do templo por Jesus e por ele', ref: 'Mateus 17:24-27', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'dificil' },
  { subject: 'Parábola das dez virgens', fact: 'Cinco prudentes levaram azeite em suas vasilhas (símbolo do Espírito Santo) para aguardar o Noivo', ref: 'Mateus 25:1-13', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Parábola dos talentos', fact: 'Ensina mordomia fiel e multiplicação dos dons concedidos por Cristo antes de Seu retorno', ref: 'Mateus 25:14-30', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Paralítico descido pelo telhado', fact: 'Quatro amigos abriram o teto em Cafarnaum para levá-lo a Jesus, que primeiro lhe perdoou os pecados', ref: 'Marcos 2:3-12', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Acalmar da tempestade no mar da Galileia', fact: 'Jesus repreendeu o vento e o mar dizendo "Cala-te, aquieta-te", trazendo grande bonança', ref: 'Marcos 4:37-41', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Oferta da viúva pobre', fact: 'Duas pequenas moedas que valiam mais aos olhos de Jesus porque ela deu tudo o que tinha para viver', ref: 'Marcos 12:41-44; Lucas 21:1-4', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Parábola do fariseu e do publicano', fact: 'O publicano bateu no peito orando "Ó Deus, tem misericórdia de mim, pecador!" e desceu justificado', ref: 'Lucas 18:9-14', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Água viva junto ao poço de Jacó', fact: 'Diálogo de Jesus com a mulher samaritana em Sicar revelando a verdadeira adoração em espírito e verdade', ref: 'João 4:5-26', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'Cura do cego de nascença no tanque de Siloé', fact: 'Jesus fez lodo com saliva, aplicou nos olhos do cego e mandou que se lavasse no tanque', ref: 'João 9:1-11', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'O Bom Pastor que dá a vida pelas ovelhas', fact: 'Discurso em João 10 contrastando Cristo com o mercenário que abandona o rebanho', ref: 'João 10:11-18', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { subject: 'A Videira Verdadeira e os ramos', fact: 'Ensino de Jesus na véspera da cruz: "Sem mim nada podeis fazer"', ref: 'João 15:1-8', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Pesca maravilhosa após a ressurreição', fact: 'Os discípulos lançaram a rede à direita do barco ao amanhecer e apanharam 153 grandes peixes', ref: 'João 21:1-11', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'dificil' },
  { subject: 'Visão do lençol com animais em Jope', fact: 'Deus revelou a Pedro que não deveria considerar nenhum ser humano gentio impuro para o evangelho', ref: 'Atos 10:9-35', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Libertação de Pedro pelo anjo na prisão', fact: 'As cadeias caíram das mãos de Pedro e a porta de ferro da cidade abriu-se por si mesma', ref: 'Atos 12:6-11', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Carcereiro de Filipos', fact: 'Após o terremoto que abriu as portas do cárcere, perguntou: "Senhores, que é necessário que eu faça para me salvar?"', ref: 'Atos 16:25-34', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { subject: 'Hino da humilhação e exaltação de Cristo', fact: 'Passagem em Filipenses 2 mostrando Cristo esvaziando-Se, tornando-Se obediente até morte de cruz', ref: 'Filipenses 2:5-11', book: 'Filipenses', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'dificil' },
  { subject: 'Galeria dos Heróis da Fé', fact: 'Capítulo de Hebreus que define a fé e enumera testemunhos de Abel, Enoque, Noé, Abraão, Moisés e Raabe', ref: 'Hebreus 11', book: 'Hebreus', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'medio' },
  { subject: 'O Cordeiro digno de abrir o livro selado com sete selos', fact: 'Em Apocalipse 5, o Leão da tribo de Judá aparece como Cordeiro que foi morto e resgatou pessoas de toda tribo e nação', ref: 'Apocalipse 5:5-10', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'medio' },
  { subject: 'Os 144.000 no monte Sião com o Cordeiro', fact: 'Têm o nome do Cordeiro e de Seu Pai escritos na fronte, sem engano em sua boca, seguindo o Cordeiro por onde quer que vá', ref: 'Apocalipse 14:1-5', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'dificil' },
  { subject: 'As bodas do Cordeiro', fact: 'Celebração alegre da união eterna entre Cristo e Sua igreja vestida de linho finíssimo, puro e resplandecente', ref: 'Apocalipse 19:7-9', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'medio' },
];

export function generateExpansionQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const nf of NUMBER_FACTS) {
    const [d1, d2, d3] = pickDistractors(nf.pool, nf.answer, `num:${nf.prompt}`);
    result.push({
      question: nf.prompt,
      options: [nf.answer, d1, d2, d3],
      correctIndex: 0,
      difficulty: nf.difficulty,
      book: nf.book,
      testament: nf.testament,
      category: nf.category,
      reference: nf.reference,
      explanation: nf.explanation,
    });
  }

  for (const h of HANDCRAFTED_QUESTIONS) {
    result.push(h);
  }

  const subjects = EXTRA_TOPICS.map((t) => t.subject);
  const facts = EXTRA_TOPICS.map((t) => t.fact);
  const refs = EXTRA_TOPICS.map((t) => t.ref);

  for (const t of EXTRA_TOPICS) {
    const [s1, s2, s3] = pickDistractors(subjects, t.subject, `ext_s:${t.subject}`);
    const [f1, f2, f3] = pickDistractors(facts, t.fact, `ext_f:${t.subject}`);
    const [r1, r2, r3] = pickDistractors(refs, t.ref, `ext_r:${t.subject}`);

    result.push({
      question: `Qual tema ou episódio bíblico é descrito como: "${t.fact}"?`,
      options: [t.subject, s1, s2, s3],
      correctIndex: 0,
      difficulty: t.difficulty,
      book: t.book,
      testament: t.testament,
      category: t.category,
      reference: t.ref,
      explanation: `${t.subject}: ${t.fact.toLowerCase()} (${t.ref}).`,
    });

    result.push({
      question: `O que a Bíblia Sagrada registra sobre "${t.subject}"?`,
      options: [t.fact, f1, f2, f3],
      correctIndex: 0,
      difficulty: t.difficulty,
      book: t.book,
      testament: t.testament,
      category: t.category,
      reference: t.ref,
      explanation: `Conforme ${t.ref}, "${t.subject}": ${t.fact.toLowerCase()}.`,
    });

    result.push({
      question: `Em qual passagem bíblica encontramos o relato sobre "${t.subject}"?`,
      options: [t.ref, r1, r2, r3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: t.book,
      testament: t.testament,
      category: t.category,
      reference: t.ref,
      explanation: `O episódio de "${t.subject}" está registrado em ${t.ref}.`,
    });
  }

  return result;
}
