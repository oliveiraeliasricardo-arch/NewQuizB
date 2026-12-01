import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

type PlaceGroup = 'mountain' | 'ot-city' | 'ot-region-valley' | 'nt-place';

interface PlaceSpec {
  place: string;
  group: PlaceGroup;
  event: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const PLACES: PlaceSpec[] = [
  {
    place: 'Jardim do Éden',
    group: 'ot-region-valley',
    event: 'Cenário da criação do homem, do descanso sabático original e da primeira promessa messiânica após a queda',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 2:8-15; 3:15',
    difficulty: 'facil',
  },
  {
    place: 'Monte Ararate',
    group: 'mountain',
    event: 'Elevação onde a arca repousou no décimo sétimo dia do sétimo mês ao recuarem as águas do dilúvio',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 8:4',
    difficulty: 'medio',
  },
  {
    place: 'Ur dos Caldeus',
    group: 'ot-city',
    event: 'Centro da antiga Mesopotâmia de onde Terá e Abrão partiram inicialmente rumo a Harã em direção a Canaã',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 11:31; 15:7',
    difficulty: 'medio',
  },
  {
    place: 'Monte Moriá',
    group: 'mountain',
    event: 'Local onde o carneiro substituto foi provido na prova de Abraão e onde Salomão posteriormente edificou a Casa do Senhor na eira de Ornã',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 22:2; 2 Crônicas 3:1',
    difficulty: 'medio',
  },
  {
    place: 'Peniel',
    group: 'ot-region-valley',
    event: 'Local junto ao ribeiro de Jaboque nomeado após Jacó ver a Deus face a face e ter sua vida preservada',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 32:24-30',
    difficulty: 'dificil',
  },
  {
    place: 'Gósen',
    group: 'ot-region-valley',
    event: 'Território fértil egípcio onde a família de Jacó se estabeleceu separada e protegida durante as pragas dos enxames, da peste e da saraiva',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Gênesis 47:6; Êxodo 8:22; 9:26',
    difficulty: 'dificil',
  },
  {
    place: 'Monte Sinai (Horebe)',
    group: 'mountain',
    event: 'Lugar da sarça ardente e da proclamação audível do Decálogo por Deus sobre tábuas de pedra',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Êxodo 3:1; 19:20; 20:1-17',
    difficulty: 'facil',
  },
  {
    place: 'Cades-Barneia',
    group: 'ot-region-valley',
    event: 'Acampamento fronteiriço no deserto de Parã de onde os doze espias partiram e onde o povo se rebelou adiando a entrada por quarenta anos',
    book: 'Números',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Números 13:26; 32:8',
    difficulty: 'dificil',
  },
  {
    place: 'Monte Nebo (Pisga)',
    group: 'mountain',
    event: 'Altura nas campinas de Moabe defronte de Jericó de onde o legislador contemplou toda a herança prometida antes de morrer',
    book: 'Deuteronômio',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    reference: 'Deuteronômio 34:1-5',
    difficulty: 'medio',
  },
  {
    place: 'Monte Ebal',
    group: 'mountain',
    event: 'Elevação em que Josué ergueu um altar de pedras não lavradas e leu todas as palavras da Lei diante de seis tribos enquanto outras seis respondiam do Gerizim',
    book: 'Josué',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: 'Deuteronômio 27:4-13; Josué 8:30-35',
    difficulty: 'dificil',
  },
  {
    place: 'Gilgal',
    group: 'ot-city',
    event: 'Primeiro pouso de Israel a leste de Jericó após cruzar o Jordão, onde ergueram doze pedras memoriais e celebraram a Páscoa antes de cessar o maná',
    book: 'Josué',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: 'Josué 4:19-20; 5:10-12',
    difficulty: 'dificil',
  },
  {
    place: 'Siló',
    group: 'ot-city',
    event: 'Sede central do tabernáculo da congregação durante os juízes e a infância de Samuel até a captura da arca em Afeca',
    book: 'Josué',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: 'Josué 18:1; 1 Samuel 1:3; 4:3-4',
    difficulty: 'dificil',
  },
  {
    place: 'Siquém',
    group: 'ot-city',
    event: 'Centro entre Ebal e Gerizim onde Abraão edificou seu primeiro altar em Canaã, os ossos de José foram sepultados e Josué renovou a aliança',
    book: 'Josué',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: 'Gênesis 12:6-7; Josué 24:1, 25, 32',
    difficulty: 'dificil',
  },
  {
    place: 'Vale de Elá',
    group: 'ot-region-valley',
    event: 'Depressão entre Socó e Azeca onde os exércitos de Saul e dos filisteus acamparam frente a frente por quarenta dias antes do duelo de Davi',
    book: '1 Samuel',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: '1 Samuel 17:1-2, 16, 49',
    difficulty: 'dificil',
  },
  {
    place: 'Belém de Judá',
    group: 'ot-city',
    event: 'Localidade também chamada Efrata, berço da linhagem davídica e anunciada em Miqueias 5:2 como o nascimento do Governador eterno',
    book: 'Miqueias',
    testament: 'Antigo Testamento',
    category: 'Profetas',
    reference: 'Miqueias 5:2; Rute 4:11; Mateus 2:1-6',
    difficulty: 'facil',
  },
  {
    place: 'Monte Carmelo',
    group: 'mountain',
    event: 'Cume próximo ao mar Grande onde Elias reconstruiu o altar com doze pedras e fogo do Senhor consumiu holocausto, lenha, pedras e água',
    book: '1 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: '1 Reis 18:19-39',
    difficulty: 'medio',
  },
  {
    place: 'Samaria',
    group: 'ot-city',
    event: 'Capital do Reino do Norte adquirida de Semer pelo rei Onri e posteriormente sitiada pela Assíria nos dias de Oseias',
    book: '1 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    reference: '1 Reis 16:24; 2 Reis 17:5-6',
    difficulty: 'dificil',
  },
  {
    place: 'Nínive',
    group: 'ot-city',
    event: 'Metrópole assíria às margens do Tigre que se arrependeu em pano de saco ao clamor de Jonas e depois caiu segundo a profecia de Naum',
    book: 'Jonas',
    testament: 'Antigo Testamento',
    category: 'Profetas',
    reference: 'Jonas 3:3-5; Naum 1:1; 3:7',
    difficulty: 'medio',
  },
  {
    place: 'Babilônia',
    group: 'ot-city',
    event: 'Metrópole às margens do Eufrates para onde Judá foi deportado por setenta anos e onde os exilados hebreus testemunharam na corte real',
    book: 'Daniel',
    testament: 'Antigo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Daniel 1:1-6; Jeremias 25:11; Salmos 137:1',
    difficulty: 'medio',
  },
  {
    place: 'Nazaré',
    group: 'nt-place',
    event: 'Localidade da Galileia onde Jesus cresceu após retornar do Egito e onde leu Isaías 61 na sinagoga no sábado',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 2:23; Lucas 4:16-21',
    difficulty: 'facil',
  },
  {
    place: 'Rio Jordão',
    group: 'nt-place',
    event: 'Curso de água onde João Batista pregava o batismo de arrependimento e onde o Pai testificou de Jesus na descida do Espírito como pomba',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 3:13-17',
    difficulty: 'facil',
  },
  {
    place: 'Cafarnaum',
    group: 'nt-place',
    event: 'Base operacional do ministério galileu de Jesus na fronteira de Zebulom e Naftali onde chamou Levi e curou o servo do centurião',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 4:13; 8:5; 9:1-9',
    difficulty: 'medio',
  },
  {
    place: 'Caná da Galileia',
    group: 'nt-place',
    event: 'Povoação onde Jesus realizou Seu primeiro sinal em um casamento e de onde declarou curado à distância o filho do oficial real',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'João 2:1-11; 4:46-54',
    difficulty: 'medio',
  },
  {
    place: 'Betânia',
    group: 'nt-place',
    event: 'Aldeia a cerca de quinze estádios de Jerusalém onde Jesus foi ungido por Maria antes da Páscoa e próximo de onde ascendeu ao céu',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'João 11:1, 18; 12:1-3; Lucas 24:50-51',
    difficulty: 'dificil',
  },
  {
    place: 'Getsêmani',
    group: 'nt-place',
    event: 'Lagar na encosta das Oliveiras onde Jesus enfrentou intensa agonia suando gotas como de sangue e pediu três vezes ao Pai',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Mateus 26:36-46; Lucas 22:44',
    difficulty: 'facil',
  },
  {
    place: 'Gólgota (Calvário)',
    group: 'nt-place',
    event: 'Colina fora da porta da cidade, chamada Lugar da Caveira, onde o Cordeiro de Deus foi crucificado entre dois malfeitores',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'João 19:17-18; Hebreus 13:12',
    difficulty: 'facil',
  },
  {
    place: 'Antioquia da Síria',
    group: 'nt-place',
    event: 'Centro missionário gentio onde Barnabé e Saulo ensinaram um ano inteiro e os discípulos receberam pela primeira vez o nome de cristãos',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Atos 11:26; 13:1-3',
    difficulty: 'dificil',
  },
  {
    place: 'Damasco',
    group: 'nt-place',
    event: 'Destino da expedição de Saulo munido de cartas do sumo sacerdote quando uma luz do céu o deteve ao meio-dia',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Atos 9:1-9; 22:6',
    difficulty: 'medio',
  },
  {
    place: 'Filipos',
    group: 'nt-place',
    event: 'Colônia romana na Macedônia onde Lídia abriu sua casa à igreja europeia inicial e o carcereiro foi batizado de madrugada',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Atos 16:12-34',
    difficulty: 'dificil',
  },
  {
    place: 'Bereia',
    group: 'nt-place',
    event: 'Comunidade na Macedônia cujos ouvintes foram chamados mais nobres que os de Tessalônica por conferirem diariamente as Escrituras',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    reference: 'Atos 17:10-11',
    difficulty: 'dificil',
  },
  {
    place: 'Ilha de Patmos',
    group: 'nt-place',
    event: 'Lugar de desterro no mar Egeu onde o apóstolo João ouviu a voz semelhante a trombeta no dia do Senhor e recebeu o Apocalipse',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 1:9-11',
    difficulty: 'medio',
  },
];

interface SymbolSpec {
  symbol: string;
  meaning: string;
  group: 'sanctuary' | 'prophetic';
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const SYMBOLS: SymbolSpec[] = [
  { symbol: 'Altar dos Holocaustos no átrio', meaning: 'O sacrifício expiatório único e suficiente de Cristo na cruz do Calvário', group: 'sanctuary', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Êxodo 27:1-8; Hebreus 13:10-12', difficulty: 'medio' },
  { symbol: 'Pia (Bacia) de Bronze no átrio', meaning: 'A purificação moral e o novo nascimento pela água e pela Palavra', group: 'sanctuary', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Êxodo 30:17-21; Efésios 5:26; Tito 3:5', difficulty: 'medio' },
  { symbol: 'Candelabro de Sete Lâmpadas (Menorá)', meaning: 'Cristo como a Luz do Mundo e a igreja iluminada pela plenitude do Espírito Santo', group: 'sanctuary', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Êxodo 25:31-40; João 8:12; Apocalipse 4:5', difficulty: 'medio' },
  { symbol: 'Mesa dos Pães da Proposição', meaning: 'Jesus como o Pão vivo descido do céu e as Escrituras que nutrem continuamente o crente', group: 'sanctuary', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Êxodo 25:23-30; João 6:35', difficulty: 'medio' },
  { symbol: 'Altar de Incenso diante do véu', meaning: 'As orações dos santos subindo diante de Deus perfumadas pelos méritos da intercessão de Cristo', group: 'sanctuary', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Êxodo 30:1-8; Apocalipse 8:3-4', difficulty: 'dificil' },
  { symbol: 'Dia da Expiação (Yom Kippur)', meaning: 'A purificação final do santuário celestial e o juízo pré-advento iniciado ao fim dos 2.300 anos', group: 'sanctuary', book: 'Levítico', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Levítico 16; Daniel 8:14; Hebreus 9:23', difficulty: 'dificil' },
  { symbol: 'Bode para o Senhor no Dia da Expiação', meaning: 'A morte expiatória de Cristo cujo sangue purifica e remove a culpa dos arrependidos', group: 'sanctuary', book: 'Levítico', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Levítico 16:8-15; Hebreus 9:12', difficulty: 'dificil' },
  { symbol: 'Bode emissário (Azazel) levado ao deserto', meaning: 'Satanás carregando no juízo final a culpa originária dos pecados já perdoados dos remidos antes da destruição', group: 'sanctuary', book: 'Levítico', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Levítico 16:20-22; Apocalipse 20:1-3', difficulty: 'dificil' },
  { symbol: 'Mulher pura vestida de sol em Apocalipse 12', meaning: 'A igreja fiel e verdadeira de Deus revestida da luz do evangelho ao longo dos séculos', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 12:1, 17', difficulty: 'medio' },
  { symbol: 'Grande dragão vermelho em Apocalipse 12', meaning: 'Satanás atuando por meio de poderes terrenos para destruir Cristo e perseguir Seu povo remanescente', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 12:3-9', difficulty: 'medio' },
  { symbol: 'Águas, multidões, nações e línguas em Apocalipse 17', meaning: 'Grandes concentrações de povos e nações habitadas da Terra na simbologia apocalíptica', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 17:15', difficulty: 'dificil' },
  { symbol: 'Chifre em profecias de Daniel e Apocalipse', meaning: 'Um rei ou poder político-religioso que se levanta sucessivamente no cenário mundial', group: 'prophetic', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 7:24; 8:20-22', difficulty: 'medio' },
  { symbol: 'Princípio profético dia-ano', meaning: 'Regra hermenêutica em que cada dia simbólico na profecia apocalíptica equivale a um ano literal', group: 'prophetic', book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Números 14:34; Ezequiel 4:6', difficulty: 'medio' },
  { symbol: 'Selo de Deus na fronte dos fiéis', meaning: 'O sinal da aliança e do caráter de Deus gravado na mente, inseparável da guarda do sábado criacional', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Ezequiel 20:12, 20; Apocalipse 7:2-3; 14:1', difficulty: 'dificil' },
  { symbol: 'Quatro ventos retidos nos cantos da terra em Apocalipse 7', meaning: 'Guerras, convulsões e forças destruidoras contidas pela misericórdia divina até o selamento dos servos de Deus', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Jeremias 49:36; Apocalipse 7:1-3', difficulty: 'dificil' },
  { symbol: 'Lago de fogo que arde com enxofre em Apocalipse 20', meaning: 'A execução final da segunda morte, que extermina completamente o pecado, Satanás e os ímpios para nunca mais existir mal', group: 'prophetic', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Malaquias 4:1-3; Apocalipse 20:14-15', difficulty: 'dificil' },
];

interface ChurchOrKingSpec {
  name: string;
  fact: string;
  kind: 'church' | 'king';
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const CHURCHES_7: ChurchOrKingSpec[] = [
  { name: 'Igreja de Éfeso', fact: 'Louvada por provar os falsos apóstolos e odiar as obras dos nicolaítas, mas repreendida por abandonar o primeiro amor', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:1-7', difficulty: 'medio' },
  { name: 'Igreja de Esmirna', fact: 'Encorajada na pobreza material e tribulação de dez dias proféticos com a promessa de não sofrer dano da segunda morte', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:8-11', difficulty: 'medio' },
  { name: 'Igreja de Pérgamo', fact: 'Localizada onde estava o trono de Satanás e onde Antipas foi fiel mártir, recebendo a promessa do maná escondido e da pedra branca', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:12-17', difficulty: 'medio' },
  { name: 'Igreja de Tiatira', fact: 'Repreendida por tolerar a sedução espiritual da falsa profetisa Jezabel e exortada a reter o que tem até que Cristo venha', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:18-29', difficulty: 'medio' },
  { name: 'Igreja de Sardes', fact: 'Advertida porque tinha nome de que vivia, mas estava morta, embora conservasse uns poucos nomes que não contaminaram as vestes', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:1-6', difficulty: 'medio' },
  { name: 'Igreja de Filadélfia', fact: 'Recebeu diante de si uma porta aberta que ninguém pode fechar por ter pouca força, guardar a palavra da perseverança e não negar o nome de Cristo', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:7-13', difficulty: 'medio' },
  { name: 'Igreja de Laodiceia', fact: 'Confrontada pela autossuficiência e mornidão espiritual, recebendo o conselho de comprar ouro refinado, vestes brancas e colírio', kind: 'church', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:14-22', difficulty: 'medio' },
];

const KINGS_MONARCHS: ChurchOrKingSpec[] = [
  { name: 'Rei Saul', fact: 'Primeiro monarca de Israel, da tribo de Benjamim, rejeitado após precipitar-se no sacrifício em Gilgal e poupar o despojo de Amaleque', kind: 'king', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 9–15', difficulty: 'medio' },
  { name: 'Rei Roboão', fact: 'Filho de Salomão cuja recusa em aliviar a carga das tribos segundo o conselho dos jovens provocou a secessão das dez tribos do norte', kind: 'king', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 12:1-19', difficulty: 'medio' },
  { name: 'Rei Jeroboão I', fact: 'Primeiro monarca do Reino do Norte que instituiu bezerros de ouro em Betel e Dã e criou uma festa no oitavo mês para impedir idas a Jerusalém', kind: 'king', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 12:26-33', difficulty: 'dificil' },
  { name: 'Rei Acabe', fact: 'Monarca de Samaria casado com a princesa sidônia Jezabel que usurpou a vinha de Nabote e enfrentou Elias e Micaías', kind: 'king', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 16:30–22:37', difficulty: 'medio' },
  { name: 'Rei Asa', fact: 'Rei de Judá que removeu os altares estranhos e confiou no Senhor diante de um exército de um milhão vindo com Zerá, o etíope', kind: 'king', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 14:2-12', difficulty: 'dificil' },
  { name: 'Rei Josafá', fact: 'Rei de Judá que enviou príncipes e levitas para ensinar o livro da Lei pelas cidades e enfrentou Moabe e Amom com cantores à frente', kind: 'king', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 17:7-9; 20:20-22', difficulty: 'medio' },
  { name: 'Rei Uzias (Azarias)', fact: 'Rei próspero de Judá que sofreu lepra na testa até o fim da vida ao invadir o Lugar Santo para queimar incenso no altar', kind: 'king', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 26:16-21', difficulty: 'dificil' },
  { name: 'Rei Ezequias', fact: 'Monarca de Judá que restaurou o culto no templo, confiou em Deus no cerco assírio e teve quinze anos acrescentados à vida', kind: 'king', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 18–20', difficulty: 'medio' },
  { name: 'Rei Manassés', fact: 'Rei de Judá de reinado mais extenso (55 anos) que promoveu grave idolatria, mas humilhou-se profundamente no cativeiro babilônico', kind: 'king', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 33:1-16', difficulty: 'dificil' },
  { name: 'Rei Josias', fact: 'Rei reformador entronizado aos oito anos que purificou Judá até Betel após a leitura do Livro da Lei achado por Hilquias', kind: 'king', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 22–23', difficulty: 'medio' },
  { name: 'Rei Zedequias', fact: 'Último monarca da casa de Davi em Jerusalém antes da destruição da cidade em 586 a.C., levado cego para Babilônia após Ribla', kind: 'king', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 24:17–25:7', difficulty: 'dificil' },
  { name: 'Rei Jeú', fact: 'Comandante ungido por um discípulo de Eliseu em Ramote-Gileade que exterminou a dinastia de Acabe e o culto a Baal em Samaria', kind: 'king', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 9:1-10; 10:18-28', difficulty: 'dificil' },
];

export function generateGeographyAndKingsQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const p of PLACES) {
    const sameGroup = PLACES.filter((other) => other.group === p.group);
    const namesPool = sameGroup.map((x) => x.place);
    const eventsPool = sameGroup.map((x) => x.event);

    const [p1, p2, p3] = pickDistractors(namesPool, p.place, `pl:${p.place}`);
    const [e1, e2, e3] = pickDistractors(eventsPool, p.event, `plev:${p.place}`);

    result.push({
      question: `Qual lugar bíblico está associado a este fato: "${p.event}"?`,
      options: [p.place, p1, p2, p3],
      correctIndex: 0,
      difficulty: p.difficulty,
      book: p.book,
      testament: p.testament,
      category: p.category,
      reference: p.reference,
      explanation: `${p.place}: ${p.event.toLowerCase()} (${p.reference}).`,
    });

    result.push({
      question: `O que aconteceu de marcante em "${p.place}" na narrativa bíblica?`,
      options: [p.event, e1, e2, e3],
      correctIndex: 0,
      difficulty: p.difficulty === 'facil' ? 'medio' : 'dificil',
      book: p.book,
      testament: p.testament,
      category: p.category,
      reference: p.reference,
      explanation: `Em ${p.place} (${p.reference}): ${p.event.toLowerCase()}.`,
    });
  }

  const sanctuaryNames = SYMBOLS.filter((s) => s.group === 'sanctuary').map((s) => s.symbol);
  const sanctuaryMeanings = SYMBOLS.filter((s) => s.group === 'sanctuary').map((s) => s.meaning);
  const propheticNames = SYMBOLS.filter((s) => s.group === 'prophetic').map((s) => s.symbol);
  const propheticMeanings = SYMBOLS.filter((s) => s.group === 'prophetic').map((s) => s.meaning);

  for (const s of SYMBOLS) {
    const namesPool = s.group === 'sanctuary' ? sanctuaryNames : propheticNames;
    const meaningsPool = s.group === 'sanctuary' ? sanctuaryMeanings : propheticMeanings;
    const [m1, m2, m3] = pickDistractors(meaningsPool, s.meaning, `symm:${s.symbol}`);
    const [s1, s2, s3] = pickDistractors(namesPool, s.symbol, `symn:${s.symbol}`);

    result.push({
      question: `Na simbologia e profecia das Escrituras Sagradas, o que representa "${s.symbol}"?`,
      options: [s.meaning, m1, m2, m3],
      correctIndex: 0,
      difficulty: s.difficulty,
      book: s.book,
      testament: s.testament,
      category: s.category,
      reference: s.reference,
      explanation: `${s.symbol} aponta para: ${s.meaning.toLowerCase()} (${s.reference}).`,
    });

    result.push({
      question: `Qual símbolo bíblico ou profético representa diretamente: "${s.meaning}"?`,
      options: [s.symbol, s1, s2, s3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: s.book,
      testament: s.testament,
      category: s.category,
      reference: s.reference,
      explanation: `Isso é representado por "${s.symbol}" conforme ${s.reference}.`,
    });
  }

  const churchNames = CHURCHES_7.map((c) => c.name);
  const churchFacts = CHURCHES_7.map((c) => c.fact);
  for (const c of CHURCHES_7) {
    const [cn1, cn2, cn3] = pickDistractors(churchNames, c.name, `chn:${c.name}`);
    const [cf1, cf2, cf3] = pickDistractors(churchFacts, c.fact, `chf:${c.name}`);
    result.push({
      question: `A qual das sete igrejas do Apocalipse refere-se este registro: "${c.fact}"?`,
      options: [c.name, cn1, cn2, cn3],
      correctIndex: 0,
      difficulty: c.difficulty,
      book: c.book,
      testament: c.testament,
      category: c.category,
      reference: c.reference,
      explanation: `Trata-se de ${c.name} (${c.reference}).`,
    });
    result.push({
      question: `Qual mensagem ou característica identifica biblicamente "${c.name}"?`,
      options: [c.fact, cf1, cf2, cf3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: c.book,
      testament: c.testament,
      category: c.category,
      reference: c.reference,
      explanation: `${c.name}: ${c.fact.toLowerCase()} (${c.reference}).`,
    });
  }

  const kingNames = KINGS_MONARCHS.map((k) => k.name);
  const kingFacts = KINGS_MONARCHS.map((k) => k.fact);
  for (const k of KINGS_MONARCHS) {
    const [kn1, kn2, kn3] = pickDistractors(kingNames, k.name, `kgn:${k.name}`);
    const [kf1, kf2, kf3] = pickDistractors(kingFacts, k.fact, `kgf:${k.name}`);
    result.push({
      question: `A qual monarca de Israel ou Judá refere-se este registro bíblico: "${k.fact}"?`,
      options: [k.name, kn1, kn2, kn3],
      correctIndex: 0,
      difficulty: k.difficulty,
      book: k.book,
      testament: k.testament,
      category: k.category,
      reference: k.reference,
      explanation: `Trata-se de ${k.name} (${k.reference}).`,
    });
    result.push({
      question: `Qual característica histórica e espiritual identifica "${k.name}" nas Escrituras?`,
      options: [k.fact, kf1, kf2, kf3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: k.book,
      testament: k.testament,
      category: k.category,
      reference: k.reference,
      explanation: `${k.name}: ${k.fact.toLowerCase()} (${k.reference}).`,
    });
  }

  return result;
}
