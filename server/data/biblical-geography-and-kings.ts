import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import type { RawQuestionInput } from './question-helper.ts';

interface PlaceFact {
  name: string;
  significance: string;
  event: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const PLACES: PlaceFact[] = [
  { name: 'Belém de Judá', significance: 'Cidade de Davi onde nasceu o Messias prometido conforme Miqueias 5:2', event: 'Os magos do oriente seguiram a estrela até encontrar o menino Jesus com Maria', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 2:1-11; Miqueias 5:2', difficulty: 'facil' },
  { name: 'Nazaré', significance: 'Aldeia da Galileia onde Jesus cresceu após retornar do Egito', event: 'Ali Jesus proclamou na sinagoga, em dia de sábado, o cumprimento de Isaías 61 em Si mesmo', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 2:51; 4:16-21', difficulty: 'facil' },
  { name: 'Cafarnaum', significance: 'Cidade à beira do mar da Galileia que serviu como centro do ministério galileu de Jesus', event: 'Onde Jesus curou a sogra de Pedro, o servo do centurião e ensinou sobre o Pão da Vida', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Marcos 1:21-31; João 6:59', difficulty: 'medio' },
  { name: 'Jerusalém', significance: 'Capital escolhida por Davi e local do templo, da crucificação e do Pentecostes', event: 'Descerá renovada do céu como a Nova Jerusalém após o milênio, no juízo final', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: '2 Samuel 5:7; Apocalipse 21:2', difficulty: 'facil' },
  { name: 'Monte Sinai (Horebe)', significance: 'Montanha onde Moisés viu a sarça ardente e recebeu as duas tábuas dos Dez Mandamentos', event: 'Desceu sobre o monte fogo, nuvem espessa e o som de trombeta quando Deus proclamou Sua Lei', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 19:16-20; 20:1-17', difficulty: 'facil' },
  { name: 'Rio Jordão', significance: 'Principal rio da Terra Prometida, divisa entre o deserto e Canaã', event: 'Onde as águas pararam para Israel atravessar com a arca e onde João batizou Jesus', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Josué 3:14-17; Mateus 3:13-17', difficulty: 'facil' },
  { name: 'Betânia', significance: 'Aldeia a cerca de três quilômetros de Jerusalém onde moravam Lázaro, Marta e Maria', event: 'Onde Jesus ressuscitou Lázaro após quatro dias no sepulcro e de onde ascendeu ao céu', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 11:1, 43-44; Lucas 24:50-51', difficulty: 'medio' },
  { name: 'Ilha de Patmos', significance: 'Ilha rochosa no mar Egeu para onde o apóstolo João foi exilado por causa da Palavra de Deus', event: 'Local onde João recebeu as visões do Apocalipse no dia do Senhor', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 1:9-10', difficulty: 'facil' },
  { name: 'Damasco', significance: 'Antiga cidade da Síria cujo caminho testemunhou a conversão dramática de Saulo de Tarso', event: 'Onde Ananias orou por Saulo, devolvendo-lhe a visão e batizando-o em Cristo', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 9:1-18', difficulty: 'facil' },
  { name: 'Antioquia da Síria', significance: 'Base missionária gentia de onde Paulo e Barnabé partiram para evangelizar o Império Romano', event: 'Local onde os discípulos de Jesus foram chamados pela primeira vez de "cristãos"', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 11:26; 13:1-3', difficulty: 'medio' },
  { name: 'Ur dos Caldeus', significance: 'Cidade da Mesopotâmia de onde Deus chamou Abraão para sair com sua família rumo a Canaã', event: 'Ponto de partida da jornada de fé de Abraão, Sara e Ló em obediência ao chamado divino', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 11:31; 12:1-4', difficulty: 'medio' },
  { name: 'Betel ("Casa de Deus")', significance: 'Lugar chamado anteriormente de Luz onde Jacó sonhou com uma escada tocando os céus', event: 'Jacó erigiu ali uma coluna de pedra, ungiu-a com azeite e fez voto de fidelidade e dízimo', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 28:11-22', difficulty: 'medio' },
  { name: 'Getsêmani', significance: 'Jardim de oliveiras junto ao ribeiro de Cedrom onde Jesus orou em agonia antes da prisão', event: 'Onde Seu suor tornou-se como gotas de sangue enquanto clamava: "Não se faça a minha vontade, mas a tua"', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 26:36-42; Lucas 22:44', difficulty: 'facil' },
  { name: 'Gólgota (Lugar da Caveira)', significance: 'Colina fora dos muros de Jerusalém onde Jesus Cristo foi crucificado entre dois malfeitores', event: 'Ali Jesus proclamou "Está consumado!" pagando o resgate completo pela humanidade', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 19:17-30', difficulty: 'facil' },
  { name: 'Monte das Oliveiras', significance: 'Monte a leste de Jerusalém onde Jesus proferiu o sermão profético de Mateus 24', event: 'Lugar da ascensão visível de Cristo e local onde Seus pés tocarão na descida da Nova Jerusalém segundo Zacarias 14', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Mateus 24:3; Atos 1:9-12; Zacarias 14:4', difficulty: 'medio' },
  { name: 'Babilônia (Rio Eufrates)', significance: 'Capital imperial onde Judá ficou cativo por 70 anos e onde Daniel recebeu visões apocalípticas', event: 'No Apocalipse, seu nome tornou-se símbolo profético do sistema religioso apóstata que mistura verdade e erro', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Daniel 1:1; Apocalipse 17:5; 18:2', difficulty: 'medio' },
  { name: 'Filipos', significance: 'Colônia romana na Macedônia onde Paulo fundou a primeira igreja cristã em solo europeu', event: 'Onde Lídia foi batizada e o carcereiro perguntou: "Que devo fazer para ser salvo?"', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 16:12-34', difficulty: 'medio' },
  { name: 'Atenas (Areópago)', significance: 'Centro filosófico da Grécia onde Paulo pregou sobre o "Deus Desconhecido"', event: 'Paulo declarou que Deus criou todas as nações de um só sangue e fixou um dia em que julgará o mundo com justiça', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 17:22-31', difficulty: 'medio' },
  { name: 'Bereia', significance: 'Cidade da Macedônia cujos moradores comparavam diariamente o ensino apostólico com as Escrituras', event: 'Modelo do princípio bíblico de conferir toda pregação diretamente na Palavra de Deus', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Atos 17:10-12', difficulty: 'facil' },
  { name: 'Mar Vermelho', significance: 'Corpo de água aberto pelo poder de Deus mediante o bordão de Moisés na saída do Egito', event: 'Simboliza o batismo cristão em 1 Coríntios 10:1-2, marcando libertação definitiva da escravidão', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 14:21-29; 1 Coríntios 10:1-2', difficulty: 'facil' },
];

interface DoctrineMilestone {
  question: string;
  correct: string;
  distractors: [string, string, string];
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  explanation: string;
  difficulty: Difficulty;
}

const DOCTRINAL_MILESTONES: DoctrineMilestone[] = [
  {
    question: 'Qual concílio apostólico em Atos 15 decidiu que os gentios convertidos não precisavam ser circuncidados nem guardar a lei cerimonial mosaica?',
    correct: 'O Concílio de Jerusalém, presidido com participação de Pedro, Paulo, Barnabé e Tiago',
    distractors: ['O Concílio de Antioquia', 'O Concílio de Éfeso', 'O Concílio de Cesareia'],
    book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Atos 15:1-29',
    explanation: 'Em Atos 15, os apóstolos reafirmaram a salvação pela graça de Jesus tanto para judeus quanto para gentios, mantendo princípios morais essenciais sem impor a circuncisão.',
    difficulty: 'medio',
  },
  {
    question: 'Em Atos 20:7, quando Paulo pregou em Trôade até a meia-noite antes de partir ao amanhecer, qual dia da contagem judaica correspondia àquela reunião noturna?',
    correct: 'A noite de sábado para domingo (pois o dia bíblico começa ao pôr do sol do sábado)',
    distractors: ['A tarde de sexta-feira antes do sábado', 'A manhã de quinta-feira', 'A noite de terça para quarta-feira'],
    book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Atos 20:7-11; Gênesis 1:5',
    explanation: 'Na contagem bíblica de pôr do sol a pôr do sol, a reunião noturna do "primeiro dia da semana" era sábado à noite — uma despedida única antes da viagem de Paulo a pé no domingo de manhã.',
    difficulty: 'dificil',
  },
  {
    question: 'O que Paulo orientou em 1 Coríntios 16:2 para ser feito no "primeiro dia da semana" em casa?',
    correct: 'Que cada um pusesse à parte em casa uma quantia segundo sua prosperidade, para não haver coletas quando ele chegasse',
    distractors: [
      'Que todos substituíssem o sábado por um feriado obrigatório em Corinto',
      'Que realizassem um culto semanal no templo de Apolo',
      'Que distribuíssem os pães da proposição nas praças públicas',
    ],
    book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: '1 Coríntios 16:1-2',
    explanation: 'A expressão grega "par heautō" significa "junto de si / em casa", indicando planejamento financeiro particular logo após o sábado para a oferta aos pobres da Judeia — não uma mudança do dia de culto.',
    difficulty: 'dificil',
  },
  {
    question: 'Em qual livro bíblico Deus promete: "Não deixará o seu cetro, nem o bastão... mas sobre a Nova Terra de um sábado a outro sábado adorarão"?',
    correct: 'Isaías (capítulo 66)',
    distractors: ['Ezequiel', 'Malaquias', 'Sofonias'],
    book: 'Isaías', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Isaías 66:22-23',
    explanation: 'Isaías 66:22-23 prova que o sábado transcende tanto o Éden quanto a cruz e continuará sendo celebrado por todos os redimidos na eternidade da Nova Terra.',
    difficulty: 'facil',
  },
  {
    question: 'Em Ezequiel 28:12-17 e Isaías 14:12-15, como a Bíblia descreve a origem do pecado no universo?',
    correct: 'Um querubim ungido perfeito (Lúcifer) deixou seu coração se exaltar por orgulho e cobiçou o trono de Deus',
    distractors: [
      'Deus criou o mal deliberadamente como parte necessária do universo',
      'Adão inventou a rebelião antes mesmo da criação dos anjos',
      'O pecado surgiu de uma falha material na formação da Terra',
    ],
    book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Ezequiel 28:12-17; Isaías 14:12-15',
    explanation: 'O mal não foi criado por Deus; originou-se inexplicavelmente no mau uso do livre-arbítrio por Lúcifer, o querubim protetor perfeito até que se achou iniquidade nele.',
    difficulty: 'medio',
  },
  {
    question: 'Qual versículo garante em Naum 1:9 que, após o juízo final contra o pecado, a tragédia do mal jamais se repetirá no universo?',
    correct: '"A tribulação não se levantará por segunda vez"',
    distractors: [
      '"Haverá ciclos infinitos de queda e redenção"',
      '"O mal permanecerá acorrentado para servir de exemplo vivo"',
      '"Somente metade dos anjos permanecerá no céu"',
    ],
    book: 'Naum', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Naum 1:9',
    explanation: 'Pela transparência do juízo de Deus ao longo do milênio e no juízo executivo, todo o universo reconhecerá que Deus é justo e amoroso, assegurando que o pecado jamais surgirá novamente.',
    difficulty: 'dificil',
  },
  {
    question: 'Qual é o nome do rio onde Ezequiel teve sua primeira visão da glória de Deus entre os cativos de Judá?',
    correct: 'Rio Quebar',
    distractors: ['Rio Hidéquel', 'Rio Jordão', 'Rio Nilo'],
    book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Profetas',
    reference: 'Ezequiel 1:1-3',
    explanation: 'No quinto ano do cativeiro do rei Joaquim, junto ao rio Quebar na Babilônia, os céus se abriram e Ezequiel teve visões de Deus.',
    difficulty: 'dificil',
  },
  {
    question: 'Qual profeta recebeu visões importantes junto ao rio Ulai e junto ao grande rio Hidéquel (Tigre)?',
    correct: 'Daniel',
    distractors: ['Isaías', 'Jeremias', 'Zacarias'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Profetas',
    reference: 'Daniel 8:2; 10:4',
    explanation: 'Daniel recebeu a visão do carneiro, do bode e das 2.300 tardes e manhãs junto ao rio Ulai (em Susã) e a visão gloriosa do capítulo 10 junto ao rio Tigre (Hidéquel).',
    difficulty: 'dificil',
  },
  {
    question: 'Por quantos dias Daniel jejuou e orou em lamentação antes de receber a revelação do capítulo 10 sobre a batalha espiritual entre Miguel e os príncipes das trevas?',
    correct: 'Três semanas inteiras (21 dias)',
    distractors: ['Sete dias', 'Quarenta dias', 'Dez dias'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Profetas',
    reference: 'Daniel 10:2-13',
    explanation: 'Durante 21 dias Daniel abstive-se de manjares desejáveis e vinho enquanto orava pelo entendimento, até que o mensageiro celestial revelou que Miguel veio em seu auxílio contra o príncipe da Pérsia.',
    difficulty: 'dificil',
  },
  {
    question: 'Em Judas 1:9 e Daniel 12:1, quem é o "grande príncipe" Miguel que luta por Moisés e pelo povo de Deus no tempo da angústia?',
    correct: 'O próprio Jesus Cristo em Sua posição de Comandante supremo das hostes angelicais ("Quem é como Deus?")',
    distractors: [
      'Um anjo criado comum inferior aos serafins',
      'O profeta Moisés após sua ressurreição',
      'O apóstolo Pedro governando a igreja do céu',
    ],
    book: 'Judas', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Daniel 12:1; Judas 1:9; 1 Tessalonicenses 4:16',
    explanation: 'Na Bíblia há apenas um Arcanjo ("chefe dos anjos"), cuja voz ressuscita os mortos (1 Ts 4:16; Jo 5:28). Miguel ("Quem é como Deus?") é um título funcional de Cristo liderando o exército celestial.',
    difficulty: 'dificil',
  },
  {
    question: 'Qual é o livro do Novo Testamento que enfatiza que "a fé, se não tiver obras, por si só está morta"?',
    correct: 'Tiago',
    distractors: ['Romanos', 'Gálatas', 'Judas'],
    book: 'Tiago', testament: 'Novo Testamento', category: 'Epístolas',
    reference: 'Tiago 2:17',
    explanation: 'Paulo e Tiago se complementam: Paulo combate o legalismo (obras sem fé não salvam), enquanto Tiago combate o antinomianismo (fé morta sem frutos não é fé salvadora).',
    difficulty: 'facil',
  },
  {
    question: 'Em Apocalipse 10, qual é o significado simbólico do livrinho aberto na mão do Anjo poderoso, doce na boca e amargo no ventre?',
    correct: 'O livro selado de Daniel aberto no tempo do fim — doce pela esperança da vinda de Cristo, amargo pelo desapontamento de 1844 antes da compreensão do santuário',
    distractors: [
      'O livro de Provérbios rejeitado pelos judeus de Jerusalém',
      'Um tratado secreto sobre o fim do Império Persa',
      'As epístolas perdidas do apóstolo Paulo',
    ],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Apocalipse 10:1-11; Daniel 12:4',
    explanation: 'Apocalipse 10 retrata o grande movimento adventista de 1844: o anúncio da volta de Cristo foi doce como mel, amargo no desapontamento quando Cristo entrou no Santíssimo no céu, seguido da ordem: "Importa que profetizes outra vez a muitos povos".',
    difficulty: 'dificil',
  },
  {
    question: 'Qual capítulo de Mateus registra o sermão profético de Jesus respondendo sobre os sinais da Sua vinda e da consumação do século?',
    correct: 'Mateus 24',
    distractors: ['Mateus 5', 'Mateus 13', 'Mateus 28'],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Mateus 24:3-44',
    explanation: 'Em Mateus 24 (paralelo a Marcos 13 e Lucas 21), Jesus uniu os sinais da destruição de Jerusalém (70 d.C.) e os sinais cósmicos e mundiais que precedem Sua Segunda Vinda.',
    difficulty: 'facil',
  },
  {
    question: 'Quais sinais astronômicos profetizados em Mateus 24:29 e Apocalipse 6:12-13 precedem a Segunda Vinda de Cristo?',
    correct: 'O escurecimento do sol, a lua não dando a sua claridade e a queda das estrelas dos céus',
    distractors: [
      'A multiplicação do sol em sete astros luminosos no ocidente',
      'O desaparecimento completo da órbita terrestre antes do milênio',
      'Um eclipse permanente durando mil anos seguidos',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Mateus 24:29; Apocalipse 6:12-13',
    explanation: 'Os adventistas veem o cumprimento histórico desses sinais anunciados no grande terremoto de Lisboa (1755), no Dia Escuro (1780) e na grande chuva de meteoros (1833) como marcos da proximidade do fim.',
    difficulty: 'medio',
  },
  {
    question: 'Segundo Gênesis 11, por que Deus confundiu a língua dos construtores da torre de Babel?',
    correct: 'Porque rebelaram-se contra a ordem divina de encher a terra, querendo exaltar o próprio nome em orgulho e desafio',
    distractors: [
      'Porque construíram a torre utilizando madeira de cedro do Líbano',
      'Porque queriam erguer um altar de oração para agradecer a Noé',
      'Porque faltavam pedras na região de Sinear',
    ],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 11:1-9',
    explanation: 'Os habitantes de Sinear buscaram autossuficiência e unificação rebelde ("façamos nosso nome célebre") desobedecendo ao mandato de povoar toda a terra.',
    difficulty: 'facil',
  },
  {
    question: 'Qual filho de Abraão nasceu de Agar, a serva egípcia, antes do nascimento de Isaque?',
    correct: 'Ismael',
    distractors: ['Esaú', 'Midiã', 'Ló'],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 16:15',
    explanation: 'Antes que Abraão e Sara confiassem plenamente no cumprimento sobrenatural da promessa, Agar deu à luz Ismael quando Abraão tinha 86 anos.',
    difficulty: 'facil',
  },
  {
    question: 'Quantos anos tinha Abraão quando Isaque nasceu?',
    correct: '100 anos',
    distractors: ['75 anos', '86 anos', '120 anos'],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 21:5',
    explanation: 'Abraão tinha 75 anos quando saiu de Harã, 86 quando nasceu Ismael e 100 anos quando nasceu o filho da promessa, Isaque.',
    difficulty: 'facil',
  },
  {
    question: 'Qual o significado do nome "Jesus" (Yeshua) explicado pelo anjo a José em Mateus 1:21?',
    correct: '"O Senhor salva" — porque Ele salvará o Seu povo dos seus pecados',
    distractors: [
      '"Príncipe de Judá" — porque reinará em Jerusalém',
      '"Conselheiro dos reis" — porque vencerá Roma',
      '"Filho da promessa" — porque edificará o terceiro templo',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 1:21',
    explanation: 'O anjo revelou a missão redentora no próprio nome do Salvador: "Chamarás o seu nome Jesus, porque ele salvará o seu povo dos seus pecados".',
    difficulty: 'facil',
  },
  {
    question: 'Qual título dado a Jesus em Mateus 1:23, citado de Isaías 7:14, significa "Deus conosco"?',
    correct: 'Emanuel',
    distractors: ['Siló', 'Rabi', 'Messias'],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 1:23; Isaías 7:14',
    explanation: 'Emanuel ("Deus conosco") revela o mistério da encarnação: o Criador eterno veio habitar entre os seres humanos para nos resgatar.',
    difficulty: 'facil',
  },
  {
    question: 'Qual foi o último livro do Novo Testamento e de toda a Bíblia a ser escrito, contendo a promessa final "Certamente venho sem demora"?',
    correct: 'Apocalipse',
    distractors: ['2 Pedro', 'Hebreus', 'Judas'],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 22:20-21',
    explanation: 'O Apocalipse encerra o cânon sagrado com a resposta ardente da igreja ao longo dos séculos: "Amém! Vem, Senhor Jesus!"',
    difficulty: 'facil',
  },
];

export function generateGeographyAndMilestoneQuestions(): RawQuestionInput[] {
  const out: RawQuestionInput[] = [];

  for (let i = 0; i < PLACES.length; i++) {
    const p = PLACES[i];
    const others = PLACES.filter((x) => x.name !== p.name);
    const pick = (off: number) => others[(i * 3 + off) % others.length];

    out.push({
      question: `Qual lugar bíblico é descrito como: "${p.significance}"?`,
      correct: p.name,
      distractors: [pick(1).name, pick(5).name, pick(9).name],
      difficulty: p.difficulty,
      book: p.book,
      testament: p.testament,
      category: p.category,
      reference: p.reference,
      explanation: `${p.name} (${p.reference}) tem grande destaque bíblico por ser: ${p.significance.toLowerCase()}.`,
    });

    out.push({
      question: `Qual acontecimento bíblico ocorreu em ${p.name} (${p.reference})?`,
      correct: p.event,
      distractors: [pick(2).event, pick(6).event, pick(11).event],
      difficulty: p.difficulty === 'facil' ? 'medio' : 'dificil',
      book: p.book,
      testament: p.testament,
      category: p.category,
      reference: p.reference,
      explanation: `Em ${p.name} (${p.reference}), a Escritura relata que: ${p.event.toLowerCase()}.`,
    });
  }

  for (const m of DOCTRINAL_MILESTONES) {
    out.push({
      question: m.question,
      correct: m.correct,
      distractors: m.distractors,
      difficulty: m.difficulty,
      book: m.book,
      testament: m.testament,
      category: m.category,
      reference: m.reference,
      explanation: m.explanation,
    });
  }

  return out;
}
