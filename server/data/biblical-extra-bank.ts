import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

type BookendGroup = 'ot-early' | 'ot-late' | 'nt-hist' | 'nt-epist';

interface MiniBookDetail {
  name: string;
  group: BookendGroup;
  testament: Testament;
  category: QuestionCategory;
  openingIdea: string;
  closingHope: string;
  notableVerseRef: string;
}

const BOOK_BOOKENDS: MiniBookDetail[] = [
  { name: 'Gênesis', group: 'ot-early', testament: 'Antigo Testamento', category: 'Pentateuco', openingIdea: 'A formação dos céus e da terra pela Palavra criadora de Deus', closingHope: 'O pedido de José no Egito para que seus ossos fossem levados à terra prometida', notableVerseRef: 'Gênesis 1:1; 50:24-26' },
  { name: 'Êxodo', group: 'ot-early', testament: 'Antigo Testamento', category: 'Pentateuco', openingIdea: 'A multiplicação das famílias de Jacó no Egito sob nova opressão faraônica', closingHope: 'A nuvem da glória do Senhor enchendo o santuário recém-levantado', notableVerseRef: 'Êxodo 1:7; 40:34-38' },
  { name: 'Josué', group: 'ot-early', testament: 'Antigo Testamento', category: 'Históricos', openingIdea: 'O encorajamento divino ao ministro de Moisés para cruzar o rio Jordão', closingHope: 'A renovação solene da aliança em Siquém com uma grande pedra de testemunho', notableVerseRef: 'Josué 1:1-9; 24:25-31' },
  { name: 'Rute', group: 'ot-early', testament: 'Antigo Testamento', category: 'Históricos', openingIdea: 'A escassez de pão em Judá que levou Elimeleque e Noemi aos campos de Moabe', closingHope: 'A genealogia culminando no nascimento de Obede, pai de Jessé e avô de Davi', notableVerseRef: 'Rute 1:1; 4:17-22' },
  { name: 'Jó', group: 'ot-late', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'A apresentação da retidão de um servo na terra de Uz diante do conselho celestial', closingHope: 'A devolução em dobro dos bens e o nascimento de novos filhos após interceder pelos amigos', notableVerseRef: 'Jó 1:1-8; 42:10-17' },
  { name: 'Salmos', group: 'ot-late', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'A bem-aventurança de quem não anda no conselho dos ímpios e medita dia e noite na Lei', closingHope: 'A convocação final para que todo ser que respira louve ao Senhor com instrumentos', notableVerseRef: 'Salmos 1:1-2; 150:6' },
  { name: 'Eclesiastes', group: 'ot-late', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'A reflexão sobre a transitoriedade de todo labor humano debaixo do sol', closingHope: 'A conclusão de temer a Deus e guardar Seus mandamentos diante do juízo de toda obra oculta', notableVerseRef: 'Eclesiastes 1:2; 12:13-14' },
  { name: 'Isaías', group: 'ot-late', testament: 'Antigo Testamento', category: 'Profetas', openingIdea: 'O lamento do Senhor diante de filhos ingratos chamado-os ao perdão mesmo que os pecados sejam como escarlata', closingHope: 'A adoração contínua de toda carne de sábado em sábado nos novos céus e nova terra', notableVerseRef: 'Isaías 1:2-18; 66:22-23' },
  { name: 'Daniel', group: 'ot-late', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', openingIdea: 'O cerco babilônico a Jerusalém no terceiro ano de Jeoaquim e o propósito de fidelidade alimentar na corte', closingHope: 'A libertação do povo inscrito no livro, a ressurreição de muitos e o repouso até a herança no fim dos dias', notableVerseRef: 'Daniel 1:1-8; 12:1-13' },
  { name: 'Malaquias', group: 'ot-late', testament: 'Antigo Testamento', category: 'Profetas', openingIdea: 'A controvérsia sobre o amor pactual de Deus e o desprezo sacerdotal com ofertas defeituosas', closingHope: 'O nascimento do Sol da Justiça e o envio profético para converter o coração dos pais aos filhos antes do grande Dia', notableVerseRef: 'Malaquias 1:2-8; 4:2-6' },
  { name: 'Mateus', group: 'nt-hist', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'O registro genealógico do Messias como filho de Davi e filho de Abraão em três séries de quatorze gerações', closingHope: 'A ordem de fazer discípulos de todas as nações batizando-os e ensinando-os a guardar tudo o que Cristo ordenou', notableVerseRef: 'Mateus 1:1-17; 28:18-20' },
  { name: 'Marcos', group: 'nt-hist', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A voz que clama no deserto segundo os profetas anunciando o ministério batismal de João', closingHope: 'Os discípulos saindo a pregar por toda parte enquanto o Senhor cooperava confirmando a Palavra', notableVerseRef: 'Marcos 1:1-4; 16:15-20' },
  { name: 'Lucas', group: 'nt-hist', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A dedicação investigativa ao excelentíssimo Teófilo seguida pela aparição do anjo junto ao altar de incenso', closingHope: 'A bênção de Cristo em Betânia antes de subir ao céu e a alegria constante no templo', notableVerseRef: 'Lucas 1:1-11; 24:50-53' },
  { name: 'João', group: 'nt-hist', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A preexistência eterna do Verbo que estava com Deus e se fez carne habitando entre nós', closingHope: 'O diálogo triplo de restauração pastoral à beira do mar de Tiberíades sobre apascentar as ovelhas', notableVerseRef: 'João 1:1-14; 21:15-24' },
  { name: 'Atos dos Apóstolos', group: 'nt-hist', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A promessa de poder do Espírito Santo como testemunhas desde Jerusalém até os confins da terra', closingHope: 'Dois anos inteiros em casa alugada na capital imperial pregando abertamente o Reino sem impedimento', notableVerseRef: 'Atos 1:8-11; 28:30-31' },
  { name: 'Romanos', group: 'nt-epist', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'A apresentação do evangelho como poder de Deus para salvação revelando a justiça pela fé', closingHope: 'A doxologia ao Deus único e sábio que confirma os crentes segundo o mistério revelado às nações', notableVerseRef: 'Romanos 1:16-17; 16:25-27' },
  { name: 'Efésios', group: 'nt-epist', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'O louvor pelas bênçãos espirituais nas regiões celestiais e a redenção pelo sangue do Amado', closingHope: 'A exortação a tomar toda a armadura divina para resistir firme após ter vencido tudo no dia mau', notableVerseRef: 'Efésios 1:3-7; 6:10-18' },
  { name: 'Filipenses', group: 'nt-epist', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'A ação de graças pela comunhão no evangelho e a certeza de que Deus completará a boa obra até o Dia de Cristo', closingHope: 'A promessa do suprimento segundo as riquezas em glória e as saudações dos santos da casa de César', notableVerseRef: 'Filipenses 1:5-6; 4:19-22' },
  { name: 'Hebreus', group: 'nt-epist', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'O contraste entre a revelação fragmentária aos pais pelos profetas e a fala definitiva pelo Filho herdeiro de tudo', closingHope: 'A oração ao Deus da paz que tornou dos mortos o Grande Pastor das ovelhas pelo sangue da eterna aliança', notableVerseRef: 'Hebreus 1:1-3; 13:20-21' },
  { name: 'Apocalipse', group: 'nt-epist', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', openingIdea: 'A visão de Cristo glorificado com vestes talares e cinto de ouro caminhando entre sete candeeiros', closingHope: 'A promessa "Certamente cedo venho" respondida pela igreja com a súplica final "Amém, vem, Senhor Jesus!"', notableVerseRef: 'Apocalipse 1:12-16; 22:20-21' },
];

interface MiracleOrParable {
  title: string;
  kind: 'parable' | 'miracle';
  book: string;
  testament: Testament;
  category: QuestionCategory;
  detail: string;
  reference: string;
  distractorRefs: [string, string, string];
  detailQuestion: string;
  detailAnswer: string;
  detailDistractors: [string, string, string];
  difficulty: Difficulty;
}

const MIRACLES_AND_PARABLES: MiracleOrParable[] = [
  {
    title: 'Parábola do Semeador',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Quatro tipos de solo ilustram as respostas do coração à semente da Palavra, variando entre infrutíferos e colheitas de trinta, sessenta e cem por um',
    reference: 'Mateus 13:3-23',
    distractorRefs: ['Mateus 13:24-30', 'Mateus 13:44-46', 'Mateus 21:33-41'],
    detailQuestion: 'Na explicação de Jesus sobre a Parábola do Semeador, o que sufoca a semente caída entre os espinhos?',
    detailAnswer: 'Os cuidados deste mundo e a sedução das riquezas',
    detailDistractors: ['As aves do céu enviadas pelo maligno imediatamente ao ouvir', 'A ausência completa de chuva durante o inverno da Galileia', 'A perseguição imediata antes que a raiz toque o solo'],
    difficulty: 'facil',
  },
  {
    title: 'Parábola do Joio e do Trigo',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'O pai de família proíbe arrancar a erva daninha semeada pelo inimigo à noite até o tempo da ceifa final',
    reference: 'Mateus 13:24-30, 36-43',
    distractorRefs: ['Mateus 13:3-9', 'Mateus 13:47-50', 'Mateus 25:1-13'],
    detailQuestion: 'Na explicação dada por Jesus em Mateus 13:38-39 sobre o Joio e o Trigo, o que representam especificamente o campo e os ceifeiros?',
    detailAnswer: 'O campo é o mundo, e os ceifeiros são os anjos na consumação dos séculos',
    detailDistractors: ['O campo é o templo de Jerusalém, e os ceifeiros são os fariseus', 'O campo é a Galileia, e os ceifeiros são os doze apóstolos ainda nesta vida', 'O campo é o Éden, e os ceifeiros são os patriarcas'],
    difficulty: 'medio',
  },
  {
    title: 'Parábola do Tesouro Escondido e da Pérola de Grande Valor',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Dois quadros consecutivos mostram alguém vendendo tudo o que possui com alegria para adquirir uma dádiva inestimável',
    reference: 'Mateus 13:44-46',
    distractorRefs: ['Mateus 13:31-33', 'Mateus 18:23-35', 'Mateus 20:1-16'],
    detailQuestion: 'Qual contraste sutil distingue o achado do tesouro escondido e o da pérola de grande valor em Mateus 13:44-46?',
    detailAnswer: 'O tesouro foi achado casualmente no campo por um homem, enquanto a pérola foi buscada diligentemente por um negociante de boas pérolas',
    detailDistractors: ['Ambos foram comprados sem precisar abrir mão de nenhum bem anterior', 'O tesouro foi rejeitado por não ter valor suficiente', 'A pérola foi encontrada enterrada no fundo do mar da Galileia'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola da Ovelha Perdida',
    kind: 'parable',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Em resposta às murmurações dos escribas, retrata o pastor deixando noventa e nove no deserto para buscar a única desgarrada',
    reference: 'Lucas 15:4-7',
    distractorRefs: ['Lucas 15:8-10', 'Lucas 15:11-32', 'Lucas 18:9-14'],
    detailQuestion: 'Segundo Lucas 15:7, o que provoca mais alegria no céu do que noventa e nove justos que não necessitam de arrependimento?',
    detailAnswer: 'Um pecador que se arrepende',
    detailDistractors: ['Um sacerdote que multiplica jejuns semanais', 'Um doutor da lei que memoriza todo o Pentateuco', 'Um rico que constrói uma nova sinagoga'],
    difficulty: 'facil',
  },
  {
    title: 'Parábola da Dracma Perdida',
    kind: 'parable',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Em uma trilogia sobre o que se perdeu, uma mulher acende a candeia e varre cuidadosamente a casa até recuperar uma moeda de dez que possuía',
    reference: 'Lucas 15:8-10',
    distractorRefs: ['Lucas 15:4-7', 'Lucas 19:11-27', 'Lucas 16:1-9'],
    detailQuestion: 'Na Parábola da Dracma Perdida (Lucas 15:8-10), diante de quem há alegria no céu quando um pecador se arrepende?',
    detailAnswer: 'Diante dos anjos de Deus',
    detailDistractors: ['Diante dos anciãos do Sinédrio em Jerusalém', 'Diante dos governadores romanos na Judeia', 'Diante das almas dos antepassados no Sheol'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola dos Dois Alicerces (Rocha e Areia)',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Encerra o Sermão do Monte contrastando duas casas submetidas igualmente à chuva, rios transbordantes e ventos impetuosos',
    reference: 'Mateus 7:24-27',
    distractorRefs: ['Mateus 5:13-16', 'Mateus 13:1-9', 'Mateus 21:28-32'],
    detailQuestion: 'Segundo Mateus 7:24, qual atitude define especificamente o homem prudente que edificou sua casa sobre a rocha?',
    detailAnswer: 'Ouvir as palavras de Cristo e praticá-las',
    detailDistractors: ['Apenas ouvir os ensinamentos proféticos sem obedecer', 'Profetizar e expulsar demônios mesmo praticando iniquidade', 'Construir longe das margens dos rios sem conhecer a Palavra'],
    difficulty: 'facil',
  },
  {
    title: 'Parábola do Credor Incompassivo',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Um servo perdoado de uma dívida impagável recusou compaixão a um conservo por uma quantia mínima, ensinando o dever do perdão sincero',
    reference: 'Mateus 18:23-35',
    distractorRefs: ['Mateus 20:1-16', 'Mateus 25:14-30', 'Lucas 7:41-43'],
    detailQuestion: 'Quais eram as quantias contrastadas na Parábola do Credor Incompassivo em Mateus 18:24-28?',
    detailAnswer: 'Dez mil talentos perdoados pelo rei versus cem denários devidos pelo conservo',
    detailDistractors: ['Cinquenta denários perdoados versus quinhentos talentos devidos', 'Três minas perdoadas versus dez estáteres devidos', 'Duzentas dracmas perdoadas versus sete siclos devidos'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola das Minas',
    kind: 'parable',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Proferida perto de Jerusalém para corrigir a falsa expectativa de manifestação imediata do reino glorioso antes da partida do nobre',
    reference: 'Lucas 19:11-27',
    distractorRefs: ['Lucas 12:35-48', 'Lucas 14:15-24', 'Mateus 25:14-30'],
    detailQuestion: 'Na Parábola das Minas (Lucas 19:13), quanto o homem nobre entregou inicialmente a cada um de seus dez servos?',
    detailAnswer: 'Uma mina a cada servo, ordenando: "Negociai até que eu volte"',
    detailDistractors: ['Cinco talentos ao primeiro, dois ao segundo e um ao terceiro', 'Dez denários iguais a dois servos escolhidos', 'Mil siclos de prata somente ao mordomo principal'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola das Bodas (Veste Nupcial)',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Retrata o exame do rei sobre os convidados já sentados no salão antes da festa, expondo quem recusou o traje provido pelo anfitrião',
    reference: 'Mateus 22:1-14',
    distractorRefs: ['Mateus 25:1-13', 'Lucas 14:15-24', 'Mateus 21:33-44'],
    detailQuestion: 'O que simboliza biblicamente a "veste nupcial" exigida no exame do rei antes da festa em Mateus 22:11-12?',
    detailAnswer: 'A justiça de Cristo (caráter justo e atos de santidade conferidos pela graça)',
    detailDistractors: ['As obras próprias e méritos humanos acumulados sem fé', 'A descendência genealógica das doze tribos de Israel', 'Riquezas materiais trazidas pelos convidados ao palácio'],
    difficulty: 'medio',
  },
  {
    title: 'Parábola dos Trabalhadores na Vinha',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Contratados na primeira, terceira, sexta, nona e undécima horas recebem igualmente um denário pela bondade soberana do senhor',
    reference: 'Mateus 20:1-16',
    distractorRefs: ['Mateus 21:28-32', 'Mateus 21:33-41', 'Lucas 17:7-10'],
    detailQuestion: 'Em Mateus 20:8, em que ordem o mordomo pagou o denário combinado aos trabalhadores da vinha?',
    detailAnswer: 'Começando pelos últimos (da hora undécima) até os primeiros',
    detailDistractors: ['Pagando primeiro os da manhã com o dobro do combinado', 'Sortearando aleatoriamente apenas metade dos contratados', 'Deixando de pagar os chamados na última hora por terem trabalhado pouco'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola do Grão de Mostarda',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Compara o começo aparentemente humilde do Reino dos Céus a uma pequeníssima semente que cresce até tornar-se maior que as hortaliças',
    reference: 'Mateus 13:31-32',
    distractorRefs: ['Mateus 13:33', 'Mateus 17:20', 'Marcos 4:26-29'],
    detailQuestion: 'Qual outra parábola aparece imediatamente ligada ao Grão de Mostarda em Mateus 13:33 e Lucas 13:20-21 ilustrando a influência penetrante do Reino?',
    detailAnswer: 'A Parábola do Fermento escondido em três medidas de farinha',
    detailDistractors: ['A Parábola dos Dez Leprosos curados no caminho', 'A Parábola do Filho Pródigo no país distante', 'A Parábola dos Dois Devedores na casa de Simão'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola da Rede Lançada ao Mar',
    kind: 'parable',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Recolhe peixes de toda espécie até encher-se, sendo então puxada para a praia onde os bons vão para os cestos e os ruins são lançados fora',
    reference: 'Mateus 13:47-50',
    distractorRefs: ['Mateus 13:24-30', 'Mateus 4:18-20', 'Lucas 5:4-11'],
    detailQuestion: 'Na explicação de Mateus 13:49, quem realiza a separação final entre os maus e os justos simbolizada pela escolha dos peixes na praia?',
    detailAnswer: 'Os anjos, na consumação dos séculos',
    detailDistractors: ['Os pescadores de Cafarnaum ainda antes da crucificação', 'Os escribas do Sinédrio durante a festa da Páscoa', 'Os próprios peixes separando-se antes de entrarem na rede'],
    difficulty: 'medio',
  },
  {
    title: 'Parábola da Figueira Estéril',
    kind: 'parable',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Um dono insatisfeito por três anos sem frutos ouve o pedido do intercessor da vinha por mais um ano de cuidado e adubo antes do corte',
    reference: 'Lucas 13:6-9',
    distractorRefs: ['Lucas 13:18-21', 'Mateus 21:18-22', 'Marcos 13:28-31'],
    detailQuestion: 'Por quantos anos consecutivos o dono da vinha procurou fruto na figueira estéril em Lucas 13:7 antes de pedir para cortá-la?',
    detailAnswer: 'Três anos, pedindo o vinhateiro ainda mais um ano de graça e cuidado',
    detailDistractors: ['Sete anos completos sem nenhuma folha', 'Quarenta anos seguidos no deserto', 'Doze meses apenas após o plantio'],
    difficulty: 'dificil',
  },
  {
    title: 'Parábola do Rico Insensato',
    kind: 'parable',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Motiva a advertência contra a avareza mostrando alguém que planejou derrubar celeiros para construir maiores exatamente na noite em que sua vida seria pedida',
    reference: 'Lucas 12:16-21',
    distractorRefs: ['Lucas 16:19-31', 'Lucas 18:18-25', 'Lucas 14:28-33'],
    detailQuestion: 'Qual ocasião provocou Jesus a contar a Parábola do Rico Insensato em Lucas 12:13-15?',
    detailAnswer: 'Um homem da multidão pediu que Jesus mandasse seu irmão repartir a herança com ele',
    detailDistractors: ['Zaqueu prometeu devolver quatro vezes o que havia defraudado', 'Um jovem rico perguntou como herdar a vida eterna', 'Os fariseus indagaram se era lícito pagar tributo a César'],
    difficulty: 'dificil',
  },
  {
    title: 'Cura do servo do centurião romano',
    kind: 'miracle',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Jesus maravilhou-Se com a fé do comandante em Cafarnaum que entendeu a autoridade da Sua palavra à distância sem precisar ir até sua casa',
    reference: 'Mateus 8:5-13',
    distractorRefs: ['Mateus 9:2-8', 'João 4:46-54', 'Lucas 7:11-17'],
    detailQuestion: 'Segundo Lucas 7:4-5, por que os anciãos judeus intercederam em favor do centurião romano cujo servo estava à morte?',
    detailAnswer: 'Porque ele amava a nação judaica e lhes havia edificado uma sinagoga',
    detailDistractors: ['Porque havia pago os impostos romanos de todos os pescadores', 'Porque era primo direto de Herodes Antipas na Galileia', 'Porque já havia sido batizado por João Batista no Jordão'],
    difficulty: 'medio',
  },
  {
    title: 'Cura da mulher com fluxo de sangue',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Padecia havia doze anos, gastara tudo com médicos sem melhora, e recebeu libertação imediata ao tocar pela fé na orla do manto de Jesus',
    reference: 'Marcos 5:25-34',
    distractorRefs: ['Marcos 3:1-5', 'Marcos 7:24-30', 'Lucas 13:10-17'],
    detailQuestion: 'Por quantos anos a mulher com hemorragia havia sofrido antes de tocar na veste de Jesus a caminho da casa de Jairo?',
    detailAnswer: 'Doze anos',
    detailDistractors: ['Dezoito anos', 'Trinta e oito anos', 'Sete anos'],
    difficulty: 'medio',
  },
  {
    title: 'Cura do homem da mão ressequida no sábado',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Diante da vigilância hostil dos fariseus na sinagoga, Jesus perguntou se no sábado é lícito fazer o bem ou fazer o mal, salvar a vida ou matar',
    reference: 'Marcos 3:1-5',
    distractorRefs: ['Marcos 1:21-28', 'Lucas 13:10-16', 'Lucas 14:1-6'],
    detailQuestion: 'Qual foi a reação imediata dos fariseus após Jesus curar a mão ressequida na sinagoga em Marcos 3:6?',
    detailAnswer: 'Saíram e logo entraram em conselho com os herodianos contra Ele para ver como O destruiriam',
    detailDistractors: ['Arrependeram-se imediatamente e pediram batismo no mar da Galileia', 'Convidaram Jesus para presidir o Sinédrio em Jerusalém', 'Ordenaram que o homem curado voltasse apenas na terça-feira'],
    difficulty: 'dificil',
  },
  {
    title: 'Cura da mulher encurvada havia dezoito anos',
    kind: 'miracle',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Em uma sinagoga no dia de sábado, o Senhor soltou da prisão de Satanás uma filha de Abraão incapaz de endireitar-se',
    reference: 'Lucas 13:10-16',
    distractorRefs: ['Lucas 14:1-6', 'Marcos 3:1-5', 'Marcos 5:25-34'],
    detailQuestion: 'Que argumento prático Jesus usou contra o chefe da sinagoga indignado pela cura da mulher encurvada no sábado (Lucas 13:15)?',
    detailAnswer: 'Que no sábado cada um deles solta do estábulo o seu boi ou jumento para levá-lo a beber água',
    detailDistractors: ['Que os sacerdotes acendem fogo nas sinagogas durante todo o dia', 'Que o quarto mandamento fora anulado naquele sábado específico', 'Que Davi colheu espigas com seus soldados em Jericó'],
    difficulty: 'dificil',
  },
  {
    title: 'Ressurreição do filho da viúva de Naim',
    kind: 'miracle',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Compadecido diante do cortejo fúnebre à porta da cidade, tocou o esquife parando os carregadores e ordenou que o jovem filho único se levantasse',
    reference: 'Lucas 7:11-17',
    distractorRefs: ['Lucas 8:49-56', 'João 11:38-44', 'Marcos 1:29-31'],
    detailQuestion: 'Como Lucas 7:13-15 descreve a ação exata de Jesus ao deter o enterro em Naim?',
    detailAnswer: 'Disse à mãe "Não chores", tocou o esquife e ordenou: "Jovem, eu te digo: levanta-te"',
    detailDistractors: ['Orou por três horas dentro da sinagoga antes de visitar a casa', 'Deitou-se sete vezes sobre o esquife como fizera Eliseu', 'Aplicou óleo de oliva e vinho sobre a testa do falecido'],
    difficulty: 'medio',
  },
  {
    title: 'Cura do paralítico no tanque de Betesda',
    kind: 'miracle',
    book: 'João',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Um enfermo junto aos cinco alpendres perto da Porta das Ovelhas recebeu no sábado a ordem: "Levanta-te, toma o teu leito e anda"',
    reference: 'João 5:1-9',
    distractorRefs: ['João 9:1-11', 'João 4:46-54', 'Marcos 2:1-12'],
    detailQuestion: 'Há quantos anos o homem curado em Betesda sofria daquela enfermidade (João 5:5), e que advertência Jesus lhe deu depois no templo (5:14)?',
    detailAnswer: 'Trinta e oito anos; advertiu-o: "Não peques mais, para que não te suceda coisa pior"',
    detailDistractors: ['Doze anos; ordenou-lhe que oferecesse duas rolas aos saduceus', 'Dezoito anos; mandou que se lavasse sete vezes no rio Jordão', 'Vinte anos; pediu que permanecesse sempre junto aos cinco alpendres'],
    difficulty: 'dificil',
  },
  {
    title: 'Jesus andando sobre as águas do mar',
    kind: 'miracle',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Na quarta vigília da noite, aproximou-Se do barco açoitado pelas ondas e socorreu o discípulo que começou a submergir ao desviar os olhos para o vento',
    reference: 'Mateus 14:25-32',
    distractorRefs: ['Mateus 8:23-27', 'Lucas 5:4-11', 'João 21:1-11'],
    detailQuestion: 'Segundo Mateus 14:33, qual confissão unânime os discípulos fizeram ao entrarem Jesus e Pedro no barco e cessar o vento?',
    detailAnswer: 'Adoraram-nO dizendo: "Verdadeiramente és Filho de Deus!"',
    detailDistractors: ['Perguntaram uns aos outros: "Será este João Batista ressuscitado?"', 'Pediram que voltasse imediatamente para o deserto da Pereia', 'Ficaram calados sem reconhecer quem havia subido ao barco'],
    difficulty: 'facil',
  },
  {
    title: 'Cura da orelha de Malco no Getsêmani',
    kind: 'miracle',
    book: 'Lucas',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Último sinal físico realizado por Jesus antes da crucificação quando um discípulo golpeou com espada o servo do sumo sacerdote',
    reference: 'Lucas 22:50-51; João 18:10',
    distractorRefs: ['Lucas 17:11-19', 'Marcos 7:31-37', 'Mateus 26:69-75'],
    detailQuestion: 'Segundo João 18:10, quem golpeou o servo do sumo sacerdote Caifás, e qual orelha foi atingida antes de Jesus restaurá-la?',
    detailAnswer: 'Simão Pedro golpeou com a espada, cortando a orelha direita de Malco',
    detailDistractors: ['João golpeou com um cajado, ferindo a orelha esquerda', 'André lançou uma pedra atingindo ambos os ouvidos do guarda romano', 'Tomé desembainhou a espada cortando o braço do centurião'],
    difficulty: 'dificil',
  },
  {
    title: 'Ressurreição do filho da sunamita',
    kind: 'miracle',
    book: '2 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    detail: 'Após o fracasso do bordão levado por Geazi, o profeta entrou no quarto alto, orou e estendeu-se sobre o menino até ele espirrar sete vezes',
    reference: '2 Reis 4:32-35',
    distractorRefs: ['2 Reis 4:1-7', '2 Reis 4:38-41', '2 Reis 6:1-7'],
    detailQuestion: 'Por que o filho da sunamita faleceu repentinamente no campo em 2 Reis 4:18-20?',
    detailAnswer: 'Sentiu forte dor na cabeça ("Ai, a minha cabeça!") junto aos segadores ao sol e morreu ao meio-dia no colo da mãe',
    detailDistractors: ['Foi picado por uma serpente venenosa ao buscar água no Jordão', 'Caiu do muro de Jericó durante o cerco dos arameus', 'Morreu durante uma praga de lepra no palácio de Samaria'],
    difficulty: 'dificil',
  },
  {
    title: 'Multiplicação do azeite da viúva de profeta',
    kind: 'miracle',
    book: '2 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    detail: 'Para impedir que o credor levasse seus dois filhos como escravos, fechou a porta e encheu todas as vasilhas emprestadas dos vizinhos a partir de uma única botija',
    reference: '2 Reis 4:1-7',
    distractorRefs: ['2 Reis 4:32-35', '2 Reis 4:42-44', '2 Reis 2:19-22'],
    detailQuestion: 'Qual instrução final o profeta deu à viúva após as vasilhas ficarem cheias de azeite em 2 Reis 4:7?',
    detailAnswer: '"Vai, vende o azeite e paga a tua dívida; e tu e teus filhos vivei do resto"',
    detailDistractors: ['"Entrega todo o azeite ao rei de Israel como tributo"', '"Derrama metade no rio Jordão em sinal de voto"', '"Guarda todas as vasilhas fechadas por sete anos sem vender"'],
    difficulty: 'medio',
  },
  {
    title: 'Cura do filho da viúva de Sarepta',
    kind: 'miracle',
    book: '1 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    detail: 'Em território sidônio durante a grande seca, o profeta levou o menino morto ao quarto superior e clamou três vezes até a vida retornar',
    reference: '1 Reis 17:17-24',
    distractorRefs: ['1 Reis 17:8-16', '1 Reis 18:36-39', '1 Reis 19:5-8'],
    detailQuestion: 'O que a viúva de Sarepta declarou ao receber seu filho vivo de volta em 1 Reis 17:24?',
    detailAnswer: '"Nisto conheço agora que tu és homem de Deus, e que a palavra do Senhor na tua boca é verdade"',
    detailDistractors: ['"Agora oferecerei sacrifícios a Baal e ao Senhor juntos"', '"Devolve-me a farinha restante e parte da minha cidade"', '"Nunca mais permitirei que um profeta suba ao quarto superior"'],
    difficulty: 'medio',
  },
  {
    title: 'Travessia do Mar Vermelho a pé enxuto',
    kind: 'miracle',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    category: 'Pentateuco',
    detail: 'Sob um forte vento oriental soprado durante toda a noite enquanto a coluna de nuvem se interpunha entre o acampamento e os carros de Faraó',
    reference: 'Êxodo 14:21-29',
    distractorRefs: ['Êxodo 15:22-25', 'Êxodo 17:1-7', 'Êxodo 12:29-36'],
    detailQuestion: 'Como 1 Coríntios 10:1-2 interpreta espiritualmente a travessia de Israel sob a nuvem e pelo meio do mar?',
    detailAnswer: 'Como um batismo simbólico na nuvem e no mar em união com Moisés (prefigurando Cristo)',
    detailDistractors: ['Como simples fenômeno sazonal de maré baixa sem significado espiritual', 'Como abolição da aliança abraâmica após sair do Egito', 'Como prova de que aquela geração não precisava de fé para entrar em Canaã'],
    difficulty: 'facil',
  },
  {
    title: 'Cura do surdo e gago em Decápolis',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Retirando-o à parte da multidão, Jesus colocou os dedos nos ouvidos, tocou-lhe a língua e suspirou ao céu antes de pronunciar a palavra aramaica "Efatá!"',
    reference: 'Marcos 7:31-37',
    distractorRefs: ['Marcos 8:22-26', 'Marcos 9:17-27', 'Marcos 10:46-52'],
    detailQuestion: 'O que significa a palavra aramaica "Efatá!" pronunciada por Jesus ao curar o surdo e gago em Marcos 7:34?',
    detailAnswer: '"Abre-te!"',
    detailDistractors: ['"Levanta-te!"', '"Cala-te!"', '"Vem para fora!"'],
    difficulty: 'medio',
  },
  {
    title: 'Cura do endemoninhado gadareno (Legião)',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Após a manada de cerca de dois mil porcos precipitar-se no mar, o homem liberto em juízo perfeito pediu para ir no barco, mas foi comissionado missionário em Decápolis',
    reference: 'Marcos 5:1-20',
    distractorRefs: ['Marcos 1:21-28', 'Marcos 9:14-29', 'Lucas 4:31-37'],
    detailQuestion: 'Ao negar ao ex-endemoninhado o pedido para acompanhá-Lo no barco (Marcos 5:19), qual missão Jesus lhe confiou?',
    detailAnswer: '"Vai para tua casa, para os teus, e anuncia-lhes quão grandes coisas o Senhor te fez"',
    detailDistractors: ['"Sobe ao templo em Jerusalém e não fales a ninguém em Decápolis"', '"Permanece entre os sepulcros em silêncio por quarenta dias"', '"Vende o rebanho restante e muda-te para Cafarnaum"'],
    difficulty: 'medio',
  },
  {
    title: 'Purificação da água com sal em Jericó',
    kind: 'miracle',
    book: '2 Reis',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    detail: 'Os moradores reclamaram ao profeta recém-empossado que, embora a situação da cidade fosse boa, a água era má e a terra estéril',
    reference: '2 Reis 2:19-22',
    distractorRefs: ['2 Reis 4:38-41', '2 Reis 5:10-14', '2 Reis 6:1-7'],
    detailQuestion: 'O que Eliseu ordenou especificamente que os homens de Jericó lhe trouxessem antes de ir até a nascente estéril (2 Reis 2:20)?',
    detailAnswer: 'Um prato novo com sal nele',
    detailDistractors: ['Uma botija de azeite virgem e ramos de hissopo', 'Sete pedras lisas recolhidas do leito do Jordão', 'Um pouco de farinha para lançar na panela'],
    difficulty: 'dificil',
  },
  {
    title: 'Morte de Uza ao tocar na Arca da Aliança',
    kind: 'miracle',
    book: '2 Samuel',
    testament: 'Antigo Testamento',
    category: 'Históricos',
    detail: 'Ocorreu junto à eira de Nacom quando os bois tropeçaram durante um transporte em carro novo em vez de nos ombros dos levitas coatitas',
    reference: '2 Samuel 6:6-7; 1 Crônicas 15:13-15',
    distractorRefs: ['2 Samuel 5:22-25', '1 Samuel 6:13-19', '1 Reis 13:4-6'],
    detailQuestion: 'Na casa de quem a Arca permaneceu abençoada por três meses logo após a morte de Uza antes de Davi levá-la corretamente nos ombros dos levitas?',
    detailAnswer: 'Na casa de Obede-Edom, o geteu',
    detailDistractors: ['Na casa de Abinadabe em Quiriate-Jearim', 'Na casa de Araúna, o jebuseu', 'No tabernáculo de Gibeão sob Zadoque'],
    difficulty: 'dificil',
  },
  {
    title: 'Cura da filha da mulher siro-fenícia',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Nos termos de Tiro e Sidom, uma mãe gentia respondeu humildemente sobre os cachorrinhos debaixo da mesa comerem das migalhas dos filhos',
    reference: 'Marcos 7:24-30; Mateus 15:21-28',
    distractorRefs: ['Marcos 7:31-37', 'Mateus 8:5-13', 'Mateus 9:20-22'],
    detailQuestion: 'De acordo com Mateus 15:24-28, o que Jesus elogiou na mulher cananeia após ouvir sua resposta sobre as migalhas?',
    detailAnswer: '"Ó mulher, grande é a tua fé! Seja-te feito conforme queres"',
    detailDistractors: ['"Tua linhagem abraâmica garantiu a cura imediata"', '"Volta primeiro a Jerusalém para oferecer holocausto"', '"Teus jejuns de quarenta dias alcançaram o milagre"'],
    difficulty: 'medio',
  },
  {
    title: 'Ressurreição de Tabita (Dorcas) em Jope',
    kind: 'miracle',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'As viúvas choravam mostrando as túnicas e vestidos feitos pela discípula falecida antes de o apóstolo orar de joelhos no cenáculo',
    reference: 'Atos 9:36-42',
    distractorRefs: ['Atos 3:1-10', 'Atos 5:12-16', 'Atos 20:7-12'],
    detailQuestion: 'De qual cidade próxima os discípulos de Jope mandaram dois homens chamar Pedro com urgência quando Tabita faleceu (Atos 9:38)?',
    detailAnswer: 'De Lida',
    detailDistractors: ['De Cesareia', 'De Samaria', 'De Gaza'],
    difficulty: 'dificil',
  },
  {
    title: 'Multiplicação de pães para quatro mil homens',
    kind: 'miracle',
    book: 'Marcos',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Aconteceu após três dias de multidão contínua sem comer junto às bandas de Decápolis, partindo sete pães e alguns peixinhos',
    reference: 'Marcos 8:1-9; Mateus 15:32-38',
    distractorRefs: ['Marcos 6:34-44', 'Marcos 8:14-21', 'João 6:5-13'],
    detailQuestion: 'Quantos cestos (alcofas) de sobras foram recolhidos na multiplicação para quatro mil homens em Marcos 8:8, em contraste com os cinco mil?',
    detailAnswer: 'Sete alcofas cheias (diferente dos doze cestos da multiplicação para cinco mil)',
    detailDistractors: ['Doze alcofas cheias', 'Cinco cestos pequenos', 'Três alcofas e dois cântaros'],
    difficulty: 'dificil',
  },
  {
    title: 'Cura dos dois cegos junto a Jericó',
    kind: 'miracle',
    book: 'Mateus',
    testament: 'Novo Testamento',
    category: 'Evangelhos & Atos',
    detail: 'Sentados à beira do caminho, insistiram ainda mais alto clamando "Senhor, Filho de Davi, tem compaixão de nós!" e imediatamente recuperaram a vista',
    reference: 'Mateus 20:29-34',
    distractorRefs: ['Mateus 9:27-31', 'Marcos 8:22-26', 'Lucas 17:11-19'],
    detailQuestion: 'O que fizeram os dois cegos em Mateus 20:34 imediatamente após Jesus tocar-lhes os olhos?',
    detailAnswer: 'Recobraram a vista no mesmo instante e O seguiram pelo caminho',
    detailDistractors: ['Fugiram apavorados sem agradecer a Jesus', 'Foram antes ao tanque de Siloé lavar o lodo', 'Pediram dinheiro à multidão antes de retornar para casa'],
    difficulty: 'medio',
  },
];

interface BibleTermSpec {
  term: string;
  kind: 'word' | 'doctrine';
  definition: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  distractorRefs: [string, string, string];
  difficulty: Difficulty;
}

const BIBLE_TERMS: BibleTermSpec[] = [
  { term: 'Sola Scriptura', kind: 'word', definition: 'Princípio de que a Bíblia Sagrada é a única regra infalível de fé, doutrina e prática cristã', book: '2 Timóteo', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Isaías 8:20; 2 Timóteo 3:16-17', distractorRefs: ['Romanos 1:16-17; Gálatas 2:16', '1 Coríntios 15:51-54', 'Filipenses 3:20-21'], difficulty: 'medio' },
  { term: 'Maranata', kind: 'word', definition: 'Expressão aramaica registrada por Paulo ao final de 1 Coríntios significando "O Senhor vem!" ou "Vem, Senhor!"', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', reference: '1 Coríntios 16:22; Apocalipse 22:20', distractorRefs: ['Marcos 14:36; Gálatas 4:6', 'Mateus 21:9; Salmos 118:25', 'Romanos 8:15; 2 Coríntios 1:22'], difficulty: 'medio' },
  { term: 'Hosana', kind: 'word', definition: 'Aclamação hebraica de súplica e louvor significando "Salva-nos agora, rogamos!" entoada na entrada triunfal', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Salmos 118:25; Mateus 21:9', distractorRefs: ['1 Coríntios 16:22; Apocalipse 22:20', 'Isaías 7:14; Mateus 1:23', 'Salmos 150:1; Apocalipse 19:1'], difficulty: 'dificil' },
  { term: 'Emanuel', kind: 'word', definition: 'Nome profético atribuído ao Messias em Isaías e Mateus que significa "Deus conosco"', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Isaías 7:14; Mateus 1:23', distractorRefs: ['Isaías 9:6; Lucas 2:11', 'Miqueias 5:2; Mateus 2:6', 'Jeremias 23:6; Romanos 3:25'], difficulty: 'facil' },
  { term: 'Alfa e Ômega', kind: 'word', definition: 'Primeira e última letras do alfabeto grego designando a eternidade e soberania absoluta de Deus e de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 1:8; 22:13', distractorRefs: ['Apocalipse 12:17; 19:10', 'Apocalipse 7:2-3; 14:1', 'Apocalipse 20:5-6, 14'], difficulty: 'medio' },
  { term: 'Ebenezer', kind: 'word', definition: 'Pedra memorial erguida por Samuel entre Mispa e Sem significando "Até aqui nos ajudou o Senhor"', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 7:12', distractorRefs: ['Josué 4:19-20', 'Gênesis 28:18-19', '1 Samuel 15:12'], difficulty: 'dificil' },
  { term: 'Efrata', kind: 'word', definition: 'Antigo nome associado à região de Belém de Judá citado na profecia messiânica de Miqueias 5:2', book: 'Miqueias', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Gênesis 35:19; Miqueias 5:2', distractorRefs: ['Gênesis 14:18; Hebreus 7:1', '1 Reis 17:1; Tiago 5:17', '2 Reis 2:19-22'], difficulty: 'dificil' },
  { term: 'Aleluia', kind: 'word', definition: 'Expressão hebraica de louvor litúrgico ("Louvai ao Senhor") que aparece no Novo Testamento apenas em Apocalipse 19', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Salmos 150:1; Apocalipse 19:1-6', distractorRefs: ['Salmos 118:25; Mateus 21:9', '1 Coríntios 16:22; Apocalipse 22:20', 'João 3:16; 1 Coríntios 13:13'], difficulty: 'facil' },
  { term: 'Aba, Pai', kind: 'word', definition: 'Termo aramaico de intimidade filial usado por Jesus no Getsêmani e citado por Paulo sobre a adoção pelo Espírito', book: 'Romanos', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Marcos 14:36; Romanos 8:15; Gálatas 4:6', distractorRefs: ['1 Coríntios 16:22; Apocalipse 22:20', 'Mateus 27:46; Salmos 22:1', 'Marcos 7:34; Atos 9:40'], difficulty: 'dificil' },
  { term: 'Ágape', kind: 'word', definition: 'Termo grego neotestamentário para o amor abnegado, incondicional e fundamentado em princípio divino', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', reference: 'João 3:16; 1 Coríntios 13; 1 João 4:8', distractorRefs: ['Romanos 3:24-28; 5:1', '1 Tessalonicenses 4:3; 5:23', 'Filipenses 3:20; 1 Coríntios 15:52'], difficulty: 'medio' },

  { term: 'Justificação pela Fé', kind: 'doctrine', definition: 'Ato gracioso pelo qual Deus perdoa e declara justo o pecador arrependido pelos méritos exclusivos de Cristo', book: 'Romanos', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Romanos 3:24-28; 5:1', distractorRefs: ['1 Tessalonicenses 4:3; 5:23', '1 Coríntios 15:51-54', 'Filipenses 3:20-21'], difficulty: 'medio' },
  { term: 'Santificação', kind: 'doctrine', definition: 'Obra progressiva e vitalícia do Espírito Santo conformando o caráter do crente à obediência e semelhança de Cristo', book: '1 Tessalonicenses', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: '1 Tessalonicenses 4:3; 5:23; João 17:17', distractorRefs: ['Romanos 3:24-28; 5:1', '1 Coríntios 15:51-54', 'Romanos 6:3-5; Atos 8:38'], difficulty: 'medio' },
  { term: 'Glorificação', kind: 'doctrine', definition: 'Transformação física instantânea dos salvos na última trombeta com corpos incorruptíveis e imortais', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: '1 Coríntios 15:51-54; Filipenses 3:20-21', distractorRefs: ['Romanos 3:24-28; 5:1', '1 João 3:4; Romanos 7:7', '1 Pedro 2:9; Êxodo 19:6'], difficulty: 'dificil' },
  { term: 'Propiciatório', kind: 'doctrine', definition: 'Tampa de ouro maciço da Arca da Aliança com dois querubins onde o sangue expiatório era aspergido no Dia da Expiação', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Êxodo 25:17-22; Romanos 3:25', distractorRefs: ['Êxodo 28:30; Números 27:21', 'Números 6:1-8; Juízes 13:5', 'Levítico 25:8-13'], difficulty: 'dificil' },
  { term: 'Urim e Tumim', kind: 'doctrine', definition: 'Duas pedras sagradas postas no peitoral do juízo do sumo sacerdote para discernir a resposta direta de Deus', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 28:30; Números 27:21', distractorRefs: ['Êxodo 25:17-22', 'Levítico 16:8-22', 'Levítico 23:33-43'], difficulty: 'dificil' },
  { term: 'Voto de Nazireado', kind: 'doctrine', definition: 'Consagração especial abstendo-se de todo produto da videira, de cortar o cabelo e de tocar em cadáveres', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Números 6:1-8; Juízes 13:5', distractorRefs: ['Números 25:7-13', 'Levítico 25:8-13', 'Êxodo 28:30; Números 27:21'], difficulty: 'dificil' },
  { term: 'Ano do Jubileu', kind: 'doctrine', definition: 'Quinquagésimo ano anunciado pela trombeta no Dia da Expiação quando terras voltavam às famílias e servos eram libertos', book: 'Levítico', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Levítico 25:8-13', distractorRefs: ['Levítico 23:33-43', 'Levítico 16:8-22', 'Levítico 27:30-32'], difficulty: 'dificil' },
  { term: 'Armagedom', kind: 'doctrine', definition: 'Reunião simbólica final dos poderes rebeldes congregados por espíritos enganadores para a batalha do grande Dia do Deus Todo-Poderoso', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 16:14-16', distractorRefs: ['Apocalipse 13:16-17; 14:9', 'Apocalipse 20:5, 11-15', 'Apocalipse 12:17; 19:10'], difficulty: 'medio' },
  { term: 'Pentecostes', kind: 'doctrine', definition: 'Festa celebrada cinquenta dias após a apresentação do molho das primícias, marcada pelo derramamento da chuva temporã do Espírito', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Levítico 23:15-16; Atos 2:1-4', distractorRefs: ['Levítico 23:9-14; 1 Coríntios 15:20', 'Levítico 23:33-43; João 7:2', 'Romanos 6:3-5; Atos 8:38'], difficulty: 'medio' },
  { term: 'Juízo Investigativo (Pré-Advento)', kind: 'doctrine', definition: 'Fase final da obra sacerdotal de Cristo no Lugar Santíssimo iniciada em 1844 ao término das 2.300 tardes e manhãs', book: 'Daniel', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Daniel 7:9-10; 8:14; Apocalipse 14:7', distractorRefs: ['Daniel 9:24-27', 'Jeremias 30:7; Daniel 12:1', 'Levítico 27:30; Malaquias 3:8-10'], difficulty: 'dificil' },
  { term: 'Festa dos Tabernáculos (Cabanas)', kind: 'doctrine', definition: 'Última festa anual do outono celebrada em tendas comemorando a provisão no deserto e a colheita final dos salvos', book: 'Levítico', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Levítico 23:33-43; João 7:2', distractorRefs: ['Levítico 23:9-14', 'Levítico 23:15-21', 'Levítico 25:8-13'], difficulty: 'dificil' },
  { term: 'Festa das Primícias', kind: 'doctrine', definition: 'Apresentação do primeiro feixe da cevada após a Páscoa tipificando Cristo ressuscitado como garantia da ressurreição dos justos', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Levítico 23:9-14; 1 Coríntios 15:20', distractorRefs: ['Levítico 23:15-16; Atos 2:1-4', 'Levítico 23:33-43; João 7:2', '1 Coríntios 15:51-54'], difficulty: 'dificil' },
  { term: 'Pecado como transgressão da Lei', kind: 'doctrine', definition: 'Definição joanina literal vinculando a prática do pecado à violação objetiva dos mandamentos morais de Deus', book: '1 João', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: '1 João 3:4; Romanos 7:7', distractorRefs: ['1 João 1:9; 2:1', '1 Pedro 2:9; Êxodo 19:6', '1 Coríntios 6:19-20'], difficulty: 'medio' },
  { term: 'Sacerdócio Real', kind: 'doctrine', definition: 'Vocação de toda a comunidade dos salvos como geração eleita e nação santa para proclamar as virtudes de Cristo', book: '1 Pedro', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Êxodo 19:6; 1 Pedro 2:9', distractorRefs: ['1 João 3:4; Romanos 7:7', 'Filipenses 3:20-21', '1 Tessalonicenses 4:3; 5:23'], difficulty: 'dificil' },
  { term: 'Espírito de Profecia', kind: 'doctrine', definition: 'Designação apocalíptica dada ao testemunho de Jesus manifestado na igreja remanescente por meio do dom profético', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Apocalipse 12:17; 19:10', distractorRefs: ['Apocalipse 13:16-17; 14:9-12', 'Apocalipse 16:14-16', 'Apocalipse 20:5-6'], difficulty: 'medio' },
  { term: 'Chuva Serôdia', kind: 'doctrine', definition: 'Efusão final e extraordinária do Espírito Santo no tempo do fim para amadurecer a colheita evangélica antes da volta de Jesus', book: 'Joel', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Joel 2:23, 28; Tiago 5:7; Atos 3:19', distractorRefs: ['Jeremias 30:7; Daniel 12:1', 'Daniel 7:9-10; 8:14', 'Malaquias 3:8-10; 4:5'], difficulty: 'dificil' },
  { term: 'Tempo de Angústia de Jacó', kind: 'doctrine', definition: 'Crise final após o encerramento da intercessão celestial quando o remanescente permanece firme apenas na justiça de Cristo', book: 'Jeremias', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Jeremias 30:7; Daniel 12:1', distractorRefs: ['Daniel 7:9-10; 8:14', 'Joel 2:23, 28; Atos 3:19', 'Ezequiel 20:12, 20'], difficulty: 'dificil' },
  { term: 'Marca da Besta', kind: 'doctrine', definition: 'Símbolo profético de lealdade imposta por poder religioso apóstata em oposição aberta aos mandamentos e ao selo de Deus', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 13:16-17; 14:9-12', distractorRefs: ['Apocalipse 12:17; 19:10', 'Apocalipse 16:14-16', 'Apocalipse 20:5, 11-15'], difficulty: 'medio' },
  { term: 'Novo Céu e Nova Terra', kind: 'doctrine', definition: 'Recriação definitiva do planeta após o juízo executivo do fogo para habitação eterna dos redimidos sem dor ou morte', book: '2 Pedro', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Isaías 65:17; 2 Pedro 3:13; Apocalipse 21:1', distractorRefs: ['Apocalipse 20:5-6', '1 Coríntios 15:51-54', 'Filipenses 3:20-21'], difficulty: 'medio' },
  { term: 'Segunda Ressurreição', kind: 'doctrine', definition: 'Ressurreição dos ímpios ao término dos mil anos para ouvirem a sentença final diante do grande trono branco antes da segunda morte', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'João 5:28-29; Apocalipse 20:5, 11-15', distractorRefs: ['1 Tessalonicenses 4:16; Apocalipse 20:6', '1 Coríntios 15:51-54', 'Apocalipse 16:14-16'], difficulty: 'dificil' },
  { term: 'Primeira Ressurreição', kind: 'doctrine', definition: 'Ressurreição bem-aventurada e santa dos justos na segunda vinda visível de Cristo para reinar com Ele durante o milênio', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: '1 Tessalonicenses 4:16; Apocalipse 20:6', distractorRefs: ['Apocalipse 20:5, 11-15', 'Apocalipse 14:9-12', '2 Pedro 3:13; Apocalipse 21:1'], difficulty: 'dificil' },
  { term: 'Cidadania Celestial', kind: 'doctrine', definition: 'Identidade dos salvos em Filipenses 3:20 que não têm pátria definitiva neste mundo corrompido e aguardam do céu o Salvador', book: 'Filipenses', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Filipenses 3:20', distractorRefs: ['1 Coríntios 6:19-20', 'Romanos 6:3-5', '1 Pedro 2:9'], difficulty: 'dificil' },
  { term: 'Corpo como Templo', kind: 'doctrine', definition: 'Princípio bíblico da mordomia integral exigindo abstinência de vícios nocivos e cuidado da saúde para glória do Criador', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: '1 Coríntios 6:19-20; 3:16-17', distractorRefs: ['1 Coríntios 15:51-54', 'Romanos 6:3-5', '1 João 3:4'], difficulty: 'medio' },
  { term: 'Batismo por Imersão', kind: 'doctrine', definition: 'Ordenança de sepultamento completo na água e levantamento para novidade de vida, figurando morte, sepultamento e ressurreição de Cristo', book: 'Romanos', testament: 'Novo Testamento', category: 'Teologia Bíblica', reference: 'Mateus 3:16; Romanos 6:3-5; Atos 8:38-39', distractorRefs: ['1 Coríntios 6:19-20', 'Romanos 3:24-28', '1 Tessalonicenses 4:3'], difficulty: 'medio' },
  { term: 'Dízimo Sagrado', kind: 'doctrine', definition: 'Décima parte das rendas reconhecida biblicamente como santa ao Senhor para o sustento regular dos ministros do evangelho', book: 'Malaquias', testament: 'Antigo Testamento', category: 'Teologia Bíblica', reference: 'Levítico 27:30; Malaquias 3:8-10; Mateus 23:23', distractorRefs: ['Gênesis 14:20; Hebreus 7:4', 'Levítico 25:8-13', 'Números 6:1-8'], difficulty: 'medio' },
];

const EASY_OPENING_BOOKS = new Set([
  'Gênesis',
  'Mateus',
  'João',
  'Apocalipse',
]);

const HARD_BOOKEND_BOOKS = new Set([
  'Josué',
  'Rute',
  'Jó',
  'Eclesiastes',
  'Isaías',
  'Malaquias',
  'Romanos',
  'Efésios',
  'Filipenses',
  'Hebreus',
]);

export function generateExtraBankQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const bk of BOOK_BOOKENDS) {
    const sameGroup = BOOK_BOOKENDS.filter((other) => other.group === bk.group);
    const openingPool = sameGroup.map((b) => b.openingIdea);
    const closingPool = sameGroup.map((b) => b.closingHope);
    const namePool = sameGroup.map((b) => b.name);

    const [o1, o2, o3] = pickDistractors(openingPool, bk.openingIdea, `open:${bk.name}`);
    const [c1, c2, c3] = pickDistractors(closingPool, bk.closingHope, `close:${bk.name}`);
    const [b1, b2, b3] = pickDistractors(namePool, bk.name, `bname:${bk.name}`);

    const openDifficulty: Difficulty = EASY_OPENING_BOOKS.has(bk.name)
      ? 'facil'
      : HARD_BOOKEND_BOOKS.has(bk.name)
      ? 'dificil'
      : 'medio';

    const closeDifficulty: Difficulty = HARD_BOOKEND_BOOKS.has(bk.name) ? 'dificil' : 'medio';

    result.push({
      question: `Como inicia o livro bíblico de ${bk.name}?`,
      options: [bk.openingIdea, o1, o2, o3],
      correctIndex: 0,
      difficulty: openDifficulty,
      book: bk.name,
      testament: bk.testament,
      category: bk.category,
      reference: bk.notableVerseRef,
      explanation: `O livro de ${bk.name} abre destacando: ${bk.openingIdea.toLowerCase()} (${bk.notableVerseRef}).`,
    });

    result.push({
      question: `Com qual desfecho ou esperança principal encerra-se o livro de ${bk.name}?`,
      options: [bk.closingHope, c1, c2, c3],
      correctIndex: 0,
      difficulty: closeDifficulty,
      book: bk.name,
      testament: bk.testament,
      category: bk.category,
      reference: bk.notableVerseRef,
      explanation: `${bk.name} culmina com: ${bk.closingHope.toLowerCase()} (${bk.notableVerseRef}).`,
    });

    result.push({
      question: `Qual livro bíblico termina especificamente com: "${bk.closingHope}"?`,
      options: [bk.name, b1, b2, b3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: bk.name,
      testament: bk.testament,
      category: bk.category,
      reference: bk.notableVerseRef,
      explanation: `Esse encerramento pertence ao livro de ${bk.name} (${bk.notableVerseRef}).`,
    });
  }

  for (const mp of MIRACLES_AND_PARABLES) {
    const groupItems = MIRACLES_AND_PARABLES.filter(
      (m) => m.kind === mp.kind && m.testament === mp.testament
    );
    const titlePool = groupItems.map((m) => m.title);
    const [mt1, mt2, mt3] = pickDistractors(titlePool, mp.title, `mpt:${mp.title}`);

    const labelKind = mp.kind === 'parable' ? 'parábola bíblica' : 'milagre ou sinal bíblico';

    result.push({
      question: `Qual ${labelKind} apresenta este ensino ou fato: "${mp.detail}"?`,
      options: [mp.title, mt1, mt2, mt3],
      correctIndex: 0,
      difficulty: mp.difficulty,
      book: mp.book,
      testament: mp.testament,
      category: mp.category,
      reference: mp.reference,
      explanation: `Trata-se de "${mp.title}" (${mp.reference}).`,
    });

    result.push({
      question: mp.detailQuestion,
      options: [mp.detailAnswer, ...mp.detailDistractors],
      correctIndex: 0,
      difficulty: mp.difficulty === 'facil' ? 'medio' : 'dificil',
      book: mp.book,
      testament: mp.testament,
      category: mp.category,
      reference: mp.reference,
      explanation: `Em "${mp.title}" (${mp.reference}): ${mp.detailAnswer}.`,
    });

    result.push({
      question: `Em qual passagem bíblica está registrada "${mp.title}"?`,
      options: [mp.reference, ...mp.distractorRefs],
      correctIndex: 0,
      difficulty: 'dificil',
      book: mp.book,
      testament: mp.testament,
      category: mp.category,
      reference: mp.reference,
      explanation: `"${mp.title}" encontra-se em ${mp.reference}.`,
    });
  }

  for (const bt of BIBLE_TERMS) {
    const sameKindSameTestament = BIBLE_TERMS.filter(
      (t) => t.kind === bt.kind && t.testament === bt.testament
    );
    const sameKindAll = BIBLE_TERMS.filter((t) => t.kind === bt.kind);
    const pool = sameKindSameTestament.length >= 4 ? sameKindSameTestament : sameKindAll;

    const [tn1, tn2, tn3] = pickDistractors(
      pool.map((t) => t.term),
      bt.term,
      `btn:${bt.term}`
    );
    const [td1, td2, td3] = pickDistractors(
      pool.map((t) => t.definition),
      bt.definition,
      `btd:${bt.term}`
    );

    result.push({
      question: `No estudo fiel das Escrituras Sagradas, o que significa "${bt.term}"?`,
      options: [bt.definition, td1, td2, td3],
      correctIndex: 0,
      difficulty: bt.difficulty,
      book: bt.book,
      testament: bt.testament,
      category: bt.category,
      reference: bt.reference,
      explanation: `"${bt.term}" refere-se a: ${bt.definition.toLowerCase()} (${bt.reference}).`,
    });

    result.push({
      question: `Qual expressão ou conceito bíblico corresponde a: "${bt.definition}"?`,
      options: [bt.term, tn1, tn2, tn3],
      correctIndex: 0,
      difficulty: bt.difficulty === 'facil' ? 'medio' : bt.difficulty,
      book: bt.book,
      testament: bt.testament,
      category: bt.category,
      reference: bt.reference,
      explanation: `Essa definição corresponde a "${bt.term}" (${bt.reference}).`,
    });

    result.push({
      question: `Qual referência bíblica fundamenta diretamente o termo ou conceito "${bt.term}"?`,
      options: [bt.reference, ...bt.distractorRefs],
      correctIndex: 0,
      difficulty: 'dificil',
      book: bt.book,
      testament: bt.testament,
      category: bt.category,
      reference: bt.reference,
      explanation: `Base bíblica para "${bt.term}": ${bt.reference}.`,
    });
  }

  return result;
}
