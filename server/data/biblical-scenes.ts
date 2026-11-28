import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import type { RawQuestionInput } from './question-helper.ts';

interface PlagueMeta {
  order: number;
  name: string;
  detail: string;
  reference: string;
  difficulty: Difficulty;
}

const PLAGUES: PlagueMeta[] = [
  { order: 1, name: 'Águas do rio Nilo transformadas em sangue', detail: 'Os peixes morreram e os egípcios cavaram poços ao redor do rio porque não podiam beber da água', reference: 'Êxodo 7:20-24', difficulty: 'facil' },
  { order: 2, name: 'Rãs saindo do rio e invadindo o Egito', detail: 'Subiram até às casas, quartos, camas e fornos dos egípcios antes de morrerem amontoadas', reference: 'Êxodo 8:1-14', difficulty: 'facil' },
  { order: 3, name: 'Piolhos (ou mosquitos) surgidos do pó da terra', detail: 'Os magos de Faraó não puderam reproduzir esta praga e disseram: "Isto é o dedo de Deus"', reference: 'Êxodo 8:16-19', difficulty: 'medio' },
  { order: 4, name: 'Enxames de moscas sobre o Egito (poupando Gósen)', detail: 'A partir desta praga Deus fez separação explícita entre a terra de Gósen e o restante do Egito', reference: 'Êxodo 8:21-24', difficulty: 'medio' },
  { order: 5, name: 'Peste gravíssima nos rebanhos dos egípcios', detail: 'Atingiu cavalos, jumentos, camelos, bois e ovelhas do campo, sem morrer nenhum animal de Israel', reference: 'Êxodo 9:3-6', difficulty: 'medio' },
  { order: 6, name: 'Úlceras e tumores em homens e animais', detail: 'Moisés lançou cinza de forno para o ar diante de Faraó, causando feridas até nos magos', reference: 'Êxodo 9:8-11', difficulty: 'dificil' },
  { order: 7, name: 'Chuva de pedras (saraiva) misturada com fogo', detail: 'Destruiu o linho e a cevada que já tinham espigado, poupando quem recolheu seus servos em casa', reference: 'Êxodo 9:22-26', difficulty: 'medio' },
  { order: 8, name: 'Nuvem de gafanhotos trazida pelo vento oriental', detail: 'Devorou toda a erva da terra e todo fruto das árvores que havia escapado da saraiva', reference: 'Êxodo 10:12-15', difficulty: 'facil' },
  { order: 9, name: 'Trevas densas que se podiam apalpar por três dias', detail: 'Ninguém pôde ver seu próximo nem se levantar do lugar, enquanto havia luz nas casas de Israel', reference: 'Êxodo 10:21-23', difficulty: 'facil' },
  { order: 10, name: 'Morte de todos os primogênitos do Egito à meia-noite', detail: 'Os israelitas foram poupados pelo sangue do cordeiro pascal aspergido nos umbrais das portas', reference: 'Êxodo 12:12-30', difficulty: 'facil' },
];

interface CommandmentMeta {
  num: number;
  summary: string;
  principle: string;
  reference: string;
  difficulty: Difficulty;
}

const COMMANDMENTS: CommandmentMeta[] = [
  { num: 1, summary: 'Não terás outros deuses diante de mim', principle: 'Lealdade e adoração exclusiva ao único Deus verdadeiro que liberta da escravidão', reference: 'Êxodo 20:3', difficulty: 'facil' },
  { num: 2, summary: 'Não farás para ti imagem de escultura nem as adorarás', principle: 'Proibição da idolatria e de qualquer tentativa de representar ou adorar a Deus por meio de imagens', reference: 'Êxodo 20:4-6', difficulty: 'facil' },
  { num: 3, summary: 'Não tomarás o nome do Senhor teu Deus em vão', principle: 'Reverência absoluta pelo caráter, pelo nome e pelo testemunho público de Deus', reference: 'Êxodo 20:7', difficulty: 'facil' },
  { num: 4, summary: 'Lembra-te do dia de sábado para o santificar', principle: 'Sinal eterno da Criação e santificação, reservando o sétimo dia de descanso semanal', reference: 'Êxodo 20:8-11', difficulty: 'facil' },
  { num: 5, summary: 'Honra a teu pai e a tua mãe', principle: 'Primeiro mandamento com promessa, preservando o respeito, cuidado e ordem na família', reference: 'Êxodo 20:12; Efésios 6:2', difficulty: 'facil' },
  { num: 6, summary: 'Não matarás', principle: 'Valorização sagrada da vida humana e rejeição ao ódio ou violência injusta', reference: 'Êxodo 20:13; Mateus 5:21-22', difficulty: 'facil' },
  { num: 7, summary: 'Não adulterarás', principle: 'Pureza moral e fidelidade sagrada dentro da aliança do matrimônio', reference: 'Êxodo 20:14; Mateus 5:27-28', difficulty: 'facil' },
  { num: 8, summary: 'Não furtarás', principle: 'Honestidade irrestrita nos negócios, nos bens do próximo e nos dízimos devidos a Deus', reference: 'Êxodo 20:15; Malaquias 3:8', difficulty: 'facil' },
  { num: 9, summary: 'Não dirás falso testemunho contra o teu próximo', principle: 'Integridade na fala, defesa da verdade e proteção da reputação do próximo', reference: 'Êxodo 20:16', difficulty: 'medio' },
  { num: 10, summary: 'Não cobiçarás coisa alguma do teu próximo', principle: 'Contentamento interior que ataca a raiz do pecado no coração humano', reference: 'Êxodo 20:17; Romanos 7:7', difficulty: 'medio' },
];

interface ParableMeta {
  title: string;
  book: string;
  reference: string;
  lesson: string;
  detail: string;
  difficulty: Difficulty;
}

const PARABLES: ParableMeta[] = [
  { title: 'O Semeador', book: 'Mateus', reference: 'Mateus 13:3-23', lesson: 'As quatro reações do coração humano à pregação da Palavra de Deus', detail: 'Sementes caem à beira do caminho, em pedregais, entre espinhos e em boa terra produzindo a trinta, sessenta e cem por um', difficulty: 'facil' },
  { title: 'O Joio e o Trigo', book: 'Mateus', reference: 'Mateus 13:24-30, 36-43', lesson: 'A separação definitiva entre justos e ímpios acontecerá apenas na colheita do fim do mundo', detail: 'Os servos são orientados a deixar ambos crescerem juntos até a ceifa pelos anjos', difficulty: 'medio' },
  { title: 'O Tesouro Escondido e a Pérola de Grande Valor', book: 'Mateus', reference: 'Mateus 13:44-46', lesson: 'O Reino dos Céus vale o abandono alegre de qualquer bem terreno para alcançá-lo', detail: 'O mercador vende tudo quanto possui para adquirir a única pérola preciosa', difficulty: 'facil' },
  { title: 'O Credor Incompassivo', book: 'Mateus', reference: 'Mateus 18:23-35', lesson: 'Quem recebeu perdão imenso de Deus deve perdoar de coração o seu conservo', detail: 'Um servo perdoado de dez mil talentos estrangulou o conservo que lhe devia cem denários', difficulty: 'medio' },
  { title: 'Os Trabalhadores da Vinha', book: 'Mateus', reference: 'Mateus 20:1-16', lesson: 'A salvação é concedida pela generosa graça soberana de Deus e não por cálculo meritório humano', detail: 'Os contratados na undécima hora receberam o mesmo denário combinado com os da primeira hora', difficulty: 'medio' },
  { title: 'As Bodas do Filho do Rei', book: 'Mateus', reference: 'Mateus 22:1-14', lesson: 'O convite da graça exige revestir-se da veste nupcial da justiça de Cristo antes da inspeção do Rei', detail: 'Um convidado sem veste nupcial foi excluído do banquete durante o exame pré-advento', difficulty: 'dificil' },
  { title: 'Os Talentos', book: 'Mateus', reference: 'Mateus 25:14-30', lesson: 'Cada servo deve multiplicar fielmente os dons recebidos até a volta do Senhor', detail: 'Os servos que receberam cinco e dois talentos dobraram o valor; o de um talento enterrou-o na terra', difficulty: 'facil' },
  { title: 'As Ovelhas e os Bodes', book: 'Mateus', reference: 'Mateus 25:31-46', lesson: 'O juízo final revela a fé genuína pelo amor prático dedicado aos pequeninos necessitados', detail: 'O Rei declara: "Sempre que o fizestes a um destes meus pequeninos irmãos, a mim o fizestes"', difficulty: 'facil' },
  { title: 'A Ovelha Perdida', book: 'Lucas', reference: 'Lucas 15:4-7', lesson: 'O Pastor busca incansavelmente o pecador perdido e há grande júbilo no céu por um que se arrepende', detail: 'O pastor deixa as noventa e nove no campo para procurar a única ovelha extraviada', difficulty: 'facil' },
  { title: 'A Dracma Perdida', book: 'Lucas', reference: 'Lucas 15:8-10', lesson: 'O cuidado meticuloso da igreja e de Deus para resgatar cada pessoa perdida dentro de casa', detail: 'Uma mulher acende a candeia e varre a casa diligentemente até encontrar a moeda de prata', difficulty: 'medio' },
  { title: 'O Filho Pródigo (Pai Amoroso)', book: 'Lucas', reference: 'Lucas 15:11-32', lesson: 'O Pai corre ao encontro do filho arrependido e adverte o irmão mais velho contra a justiça própria', detail: 'O filho mais moço gastou sua herança em vida dissoluta e caiu em si desejando voltar como jornaleiro', difficulty: 'facil' },
  { title: 'O Rico Insensato', book: 'Lucas', reference: 'Lucas 12:16-21', lesson: 'A vida do ser humano não consiste na abundância de bens, mas em ser rico para com Deus', detail: 'Planejou derrubar celeiros para construir maiores exatamente na noite em que sua vida lhe foi pedida', difficulty: 'medio' },
  { title: 'O Fariseu e o Publicano', book: 'Lucas', reference: 'Lucas 18:9-14', lesson: 'Deus justifica o pecador humilde e contrito, não o religioso orgulhoso de suas próprias obras', detail: 'O publicano batia no peito dizendo: "Ó Deus, sê propício a mim, pecador!"', difficulty: 'facil' },
  { title: 'O Juiz Iníquo e a Viúva Persistente', book: 'Lucas', reference: 'Lucas 18:1-8', lesson: 'O dever de orar sempre e nunca esmorecer enquanto aguardamos a justiça na volta de Cristo', detail: 'Jesus conclui perguntando: "Quando vier o Filho do Homem, achará fé na terra?"', difficulty: 'medio' },
  { title: 'A Figueira Estéril', book: 'Lucas', reference: 'Lucas 13:6-9', lesson: 'A paciência misericordiosa de Deus concede nova oportunidade antes do juízo final', detail: 'O viticultor intercedeu por mais um ano para cavar e adubar a árvore infrutífera', difficulty: 'dificil' },
  { title: 'O Rico e Lázaro', book: 'Lucas', reference: 'Lucas 16:19-31', lesson: 'As decisões da vida presente são irreversíveis após a morte e ninguém é convencido se rejeitar Moisés e os Profetas', detail: 'Parábola em linguagem figurada judaica enfatizando a urgência da conversão nesta vida, não um tratado literal sobre a morte', difficulty: 'dificil' },
];

interface MiracleMeta {
  title: string;
  book: string;
  reference: string;
  detail: string;
  lesson: string;
  difficulty: Difficulty;
}

const MIRACLES: MiracleMeta[] = [
  { title: 'Cura do servo do centurião em Cafarnaum', book: 'Mateus', reference: 'Mateus 8:5-13', detail: 'O centurião romano disse que bastava Jesus enviar uma palavra sem precisar entrar em sua casa', lesson: 'Jesus admirou-se dessa fé gentia afirmando não ter achado fé igual em Israel', difficulty: 'medio' },
  { title: 'Tempestade acalmada no mar da Galileia', book: 'Marcos', reference: 'Marcos 4:35-41', detail: 'Jesus dormia na popa sobre um travesseiro e repreendeu o vento e o mar: "Acalma-te, emudece!"', lesson: 'Revelou Seu poder criador absoluto sobre as forças da natureza', difficulty: 'facil' },
  { title: 'Libertação do endemoninhado gadareno', book: 'Marcos', reference: 'Marcos 5:1-20', detail: 'A legião de demônios pediu para entrar numa manada de cerca de dois mil porcos', lesson: 'O homem restaurado recebeu ordem de anunciar em Decápolis o que o Senhor lhe fizera', difficulty: 'medio' },
  { title: 'Cura da mulher com fluxo de sangue há doze anos', book: 'Marcos', reference: 'Marcos 5:25-34', detail: 'Ela tocou pela fé apenas a orla das vestes de Jesus no meio da multidão', lesson: 'Jesus a chamou de "Filha" e declarou que a sua fé a havia salvado', difficulty: 'facil' },
  { title: 'Ressurreição da filha de Jairo', book: 'Marcos', reference: 'Marcos 5:22-24, 35-43', detail: 'Jesus entrou apenas com Pedro, Tiago, João e os pais e disse: "Talita cumi"', lesson: 'Diante do poder de Cristo, a morte se comporta como um sono passageiro', difficulty: 'medio' },
  { title: 'Primeira multiplicação dos pães e peixes', book: 'João', reference: 'João 6:5-13', detail: 'Com cinco pães de cevada e dois peixinhos alimentou cinco mil homens, sobrando doze cestos cheios', lesson: 'Jesus apresentou-se em seguida como o verdadeiro Pão da Vida descido do céu', difficulty: 'facil' },
  { title: 'Jesus anda sobre as águas e sustenta Pedro', book: 'Mateus', reference: 'Mateus 14:22-33', detail: 'Na quarta vigília da noite Jesus caminhou sobre o mar e socorreu Pedro quando este olhou para o vento', lesson: 'Os discípulos no barco adoraram-No confessando: "Verdadeiramente és Filho de Deus"', difficulty: 'facil' },
  { title: 'Cura do paralítico de Cafarnaum descido pelo telhado', book: 'Marcos', reference: 'Marcos 2:1-12', detail: 'Quatro amigos abriram o eirado da casa para baixar o leito diante de Jesus', lesson: 'Jesus demonstrou Sua autoridade divina perdoando primeiro os pecados e depois curando o corpo', difficulty: 'facil' },
  { title: 'Cura do cego de nascença no tanque de Siloé', book: 'João', reference: 'João 9:1-7', detail: 'Jesus fez lodo com saliva, aplicou nos olhos do cego e mandou que se lavasse em Siloé', lesson: 'O próprio Jesus desfez a falsa ideia de que toda doença resulta de pecado pessoal direto', difficulty: 'medio' },
  { title: 'Cura dos dez leprosos no caminho para Jerusalém', book: 'Lucas', reference: 'Lucas 17:11-19', detail: 'Todos foram purificados enquanto iam mostrar-se aos sacerdotes, mas apenas um voltou agradecendo', lesson: 'O único que retornou para glorificar a Deus em alta voz era um estrangeiro samaritano', difficulty: 'facil' },
  { title: 'Ressurreição do filho da viúva de Naim', book: 'Lucas', reference: 'Lucas 7:11-17', detail: 'Jesus compadeceu-se da mãe viúva, tocou o esquife na porta da cidade e devolveu o jovem vivo', lesson: 'A compaixão de Cristo venceu a morte em pleno cortejo fúnebre', difficulty: 'medio' },
  { title: 'Cura do paralítico do tanque de Betesda em dia de sábado', book: 'João', reference: 'João 5:1-16', detail: 'O homem enfermo há 38 anos tomou sua maca e andou pela palavra soberana de Jesus', lesson: 'Jesus mostrou que fazer o bem e restaurar vidas glorifica o sábado verdadeiro', difficulty: 'medio' },
  { title: 'Cura da orelha de Malco no Getsêmani', book: 'Lucas', reference: 'Lucas 22:50-51', detail: 'Pedro feriu o servo do sumo sacerdote com uma espada, mas Jesus tocou sua orelha e o curou', lesson: 'Foi o último milagre de cura de Jesus antes da crucificação, revelando amor até aos inimigos', difficulty: 'medio' },
  { title: 'Pesca maravilhosa após a ressurreição no mar de Tiberíades', book: 'João', reference: 'João 21:1-11', detail: 'Obedecendo à ordem de lançar a rede à direita do barco, recolheram 153 grandes peixes sem romper a rede', lesson: 'Preparou a restauração pastoral de Pedro com a tríplice pergunta "Amas-me?"', difficulty: 'dificil' },
  { title: 'Cura do coxo na Porta Formosa do templo', book: 'Atos dos Apóstolos', reference: 'Atos 3:1-10', detail: 'Pedro disse: "Não tenho prata nem ouro, mas o que tenho isso te dou: em nome de Jesus Cristo, anda"', lesson: 'O homem de nascença aleijado entrou no templo andando, saltando e louvando a Deus', difficulty: 'facil' },
  { title: 'Multiplicação do azeite da viúva por Eliseu', book: '2 Reis', reference: '2 Reis 4:1-7', detail: 'Uma única botija de azeite encheu todas as vasilhas vazias emprestadas dos vizinhos até a última', lesson: 'Com a venda do azeite a viúva quitou sua dívida e livrou seus dois filhos da escravidão', difficulty: 'medio' },
  { title: 'O machado que flutuou no rio Jordão', book: '2 Reis', reference: '2 Reis 6:1-7', detail: 'Eliseu lançou um pedaço de madeira na água fazendo o ferro do machado emprestado boiar', lesson: 'Demonstra o cuidado cuidadoso de Deus até nas necessidades simples de Seus servos', difficulty: 'dificil' },
  { title: 'Ressurreição de Êutico em Trôade durante o culto', book: 'Atos dos Apóstolos', reference: 'Atos 20:7-12', detail: 'O jovem caiu da janela do terceiro andar enquanto Paulo prolongava o sermão até a meia-noite', lesson: 'Paulo desceu, abraçou-o e afirmou que a vida estava nele, devolvendo-o consolado à igreja', difficulty: 'dificil' },
];

interface ChurchMeta {
  name: string;
  period: string;
  commendationOrRebuke: string;
  promise: string;
  reference: string;
  difficulty: Difficulty;
}

const SEVEN_CHURCHES: ChurchMeta[] = [
  { name: 'Éfeso', period: 'Igreja apostólica do primeiro século (31–100 d.C.)', commendationOrRebuke: 'Louvada pelo labor perseverante contra falsos apóstolos, porém repreendida por abandonar o primeiro amor', promise: 'Comer da árvore da vida que se encontra no paraíso de Deus', reference: 'Apocalipse 2:1-7', difficulty: 'medio' },
  { name: 'Esmirna', period: 'Igreja perseguida sob o Império Romano (100–313 d.C.)', commendationOrRebuke: 'Não recebeu nenhuma repreensão; encorajada a ser fiel até a morte durante dez dias proféticos de tribulação', promise: 'Receber a coroa da vida e não sofrer dano da segunda morte', reference: 'Apocalipse 2:8-11', difficulty: 'medio' },
  { name: 'Pérgamo', period: 'Igreja da união com o Estado e compromissos doutrinários (313–538 d.C.)', commendationOrRebuke: 'Onde estava o trono de Satanás; tolerava os ensinos de Balaão e dos nicolaítas', promise: 'Receber do maná escondido e uma pedra branca com um novo nome', reference: 'Apocalipse 2:12-17', difficulty: 'dificil' },
  { name: 'Tiatira', period: 'Igreja da Idade Média e supremacia papal (538–1517 d.C.)', commendationOrRebuke: 'Repreendida por tolerar a profetisa Jezabel seduzindo os servos à idolatria e imoralidade', promise: 'Ter autoridade sobre as nações e receber a estrela da manhã', reference: 'Apocalipse 2:18-29', difficulty: 'dificil' },
  { name: 'Sardes', period: 'Período da Reforma Protestante e posterior formalismo (1517–1798 d.C.)', commendationOrRebuke: 'Tinha nome de que vivia, mas estava morta espiritualmente, precisando despertar e firmar o que restava', promise: 'Vestir vestes brancas e jamais ter o nome apagado do Livro da Vida', reference: 'Apocalipse 3:1-6', difficulty: 'medio' },
  { name: 'Filadélfia', period: 'Período do grande despertamento missionário e adventista (1798–1844)', commendationOrRebuke: 'Nenhuma censura; tinha pouca força mas guardou a Palavra e recebeu diante de si uma porta aberta', promise: 'Tornar-se coluna no santuário de Deus e receber o nome de Deus e da Nova Jerusalém', reference: 'Apocalipse 3:7-13', difficulty: 'medio' },
  { name: 'Laodiceia', period: 'Igreja dos últimos dias até a Volta de Cristo (1844–Fim)', commendationOrRebuke: 'Repreendida pela mornidão e autossuficiência espiritual; aconselhada a comprar ouro, vestes brancas e colírio', promise: 'Assentar-se com Cristo no Seu trono assim como Ele venceu e Se assentou com o Pai', reference: 'Apocalipse 3:14-22', difficulty: 'facil' },
];

interface ProphecyAndDoctrineDetail {
  topic: string;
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

const PROPHECY_DETAILS: ProphecyAndDoctrineDetail[] = [
  {
    topic: 'Daniel 7 — Leão com asas de águia',
    question: 'Em Daniel 7, qual império mundial foi simbolizado pelo primeiro animal: um leão com asas de águia?',
    correct: 'Babilônia (605–539 a.C.)',
    distractors: ['Medo-Pérsia', 'Grécia', 'Roma Imperial'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Daniel 7:4',
    explanation: 'O leão com asas de águia corresponde à cabeça de ouro de Daniel 2, simbolizando o Império Babilônico em seu apogeu sob Nabucodonosor.',
    difficulty: 'facil',
  },
  {
    topic: 'Daniel 7 — Urso levantado de um lado',
    question: 'Em Daniel 7, o segundo animal semelhante a um urso com três costelas na boca representou qual império?',
    correct: 'Medo-Pérsia, onde os persas prevaleceram sobre os medos e conquistaram Lídia, Babilônia e Egito',
    distractors: ['Babilônia sob Belsazar', 'Grécia sob Alexandre', 'Assíria sob Senaqueribe'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Daniel 7:5',
    explanation: 'O urso levantado de um lado retrata a aliança Medo-Persa (com predominância persa) que subjugou três grandes potências.',
    difficulty: 'medio',
  },
  {
    topic: 'Daniel 7 — Leopardo com quatro asas e quatro cabeças',
    question: 'Em Daniel 7, o leopardo com quatro asas de ave e quatro cabeças representou qual império e sua divisão?',
    correct: 'A Grécia de Alexandre, o Grande, dividida entre seus quatro generais',
    distractors: ['O Império Romano dividido em dez reinos', 'A Medo-Pérsia sob quatro reis', 'O Egito dividido em quatro dinastias'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Daniel 7:6; 8:21-22',
    explanation: 'As quatro asas enfatizam a rapidez fulminante das conquistas de Alexandre, e as quatro cabeças previam a divisão entre Cassandro, Lisímaco, Seleuco e Ptolomeu.',
    difficulty: 'medio',
  },
  {
    topic: 'Daniel 7 — 1.260 anos proféticos',
    question: 'Na profecia de Daniel 7:25 ("um tempo, tempos e metade de um tempo"), a qual período histórico esse tempo profético equivale pelo princípio dia-ano?',
    correct: '1.260 anos de supremacia político-religiosa (538 d.C. a 1798 d.C.)',
    distractors: ['3 anos e meio literais no século I', '490 anos até o ministério de Cristo', '2.300 anos até 1844'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Daniel 7:25; Apocalipse 12:6, 14; 13:5',
    explanation: 'Um tempo (1 ano) + tempos (2 anos) + metade (0,5 ano) = 3,5 anos proféticos = 42 meses = 1.260 dias proféticos = 1.260 anos literais (538–1798 d.C.).',
    difficulty: 'dificil',
  },
  {
    topic: 'Daniel 8 — Carneiro e Bode',
    question: 'Na visão de Daniel 8, quem são identificados explicitamente pelo anjo Gabriel como o carneiro de dois chifres e o bode peludo?',
    correct: 'Os reis da Média e da Pérsia (carneiro) e o rei da Grécia (bode)',
    distractors: ['Babilônia (carneiro) e Roma (bode)', 'Assíria (carneiro) e Egito (bode)', 'Judá (carneiro) e Israel (bode)'],
    book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Daniel 8:20-21',
    explanation: 'A própria Escritura interpreta os símbolos em Daniel 8:20-21: o carneiro representa os reis da Média e da Pérsia, e o bode peludo é o rei da Grécia.',
    difficulty: 'medio',
  },
  {
    topic: 'Apocalipse 13 — Besta que sobe da terra',
    question: 'Em Apocalipse 13:11, quais características identificam a segunda besta que sobe da terra (diferente da que subiu do mar)?',
    correct: 'Tinha dois chifres semelhantes aos de um cordeiro, mas falava como dragão',
    distractors: [
      'Tinha sete cabeças, dez chifres e dez diademas',
      'Era toda escarlate com nomes de blasfêmia',
      'Possuía seis asas cheias de olhos ao redor',
    ],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Apocalipse 13:11-17',
    explanation: 'Na interpretação historicista adventista, a besta semelhante ao cordeiro que surge em território pouco povoado ("da terra") simboliza os Estados Unidos, fundados sobre liberdade civil e religiosa, mas que falarão como dragão ao impor falsa adoração.',
    difficulty: 'dificil',
  },
  {
    topic: 'Santuário — Móveis do Lugar Santo',
    question: 'No tabernáculo de Moisés, quais eram exatamente os três móveis situados dentro do primeiro compartimento (Lugar Santo)?',
    correct: 'O candelabro de ouro de sete lâmpadas, a mesa dos pães da proposição e o altar de incenso',
    distractors: [
      'A arca da aliança, a pia de bronze e o altar de holocaustos',
      'O propiciatório, o candelabro e a serpente de bronze',
      'A mesa dos doze pães, a bacia de cobre e os dois querubins',
    ],
    book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Êxodo 25:23-40; 30:1-6; Hebreus 9:2',
    explanation: 'O Lugar Santo abrigava o candelabro (Cristo, Luz do mundo e obra do Espírito), a mesa com 12 pães (Cristo, Pão da Vida) e o altar de incenso (orações dos santos misturadas aos méritos de Cristo).',
    difficulty: 'medio',
  },
  {
    topic: 'Santuário — Conteúdo da Arca da Aliança',
    question: 'O que estava guardado dentro da Arca da Aliança no Lugar Santíssimo, segundo Hebreus 9:4 e 1 Reis 8:9?',
    correct: 'As duas tábuas da Lei (Dez Mandamentos), além do vaso de ouro com o maná e a vara de Arão que floresceu',
    distractors: [
      'O livro completo dos Salmos e a coroa de Davi',
      'A túnica de José e a pedra de Ebenézer',
      'Sete trombetas de prata e o cajado de Abraão',
    ],
    book: 'Hebreus', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Hebreus 9:4; Êxodo 25:16',
    explanation: 'A arca guardava as tábuas da aliança (os Dez Mandamentos, base do trono de Deus), mostrando que a misericórdia no propiciatório não anula a Lei santa de Deus.',
    difficulty: 'medio',
  },
  {
    topic: 'Santuário — Símbolo do Véu',
    question: 'O que simbolizava o espesso véu do templo que se rasgou de alto a baixo no momento da morte de Jesus?',
    correct: 'O corpo de Cristo sacrificado e o fim do sistema típico de sacrifícios animais terrestres',
    distractors: [
      'A destruição imediata do sábado semanal',
      'A abertura para cultos idólatras dentro de Jerusalém',
      'O fim da leitura do Antigo Testamento pelos cristãos',
    ],
    book: 'Hebreus', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Mateus 27:51; Hebreus 10:19-20',
    explanation: 'Quando Jesus expirou na cruz, Deus rasgou o véu de cima a baixo, encerrando o sacerdócio levítico e abrindo acesso direto ao santuário celestial pelo sangue de Jesus.',
    difficulty: 'medio',
  },
  {
    topic: 'Festas de Levítico 23 — Páscoa e Primícias',
    question: 'Como Jesus cumpriu com precisão profética as festas da primavera de Levítico 23 (Páscoa, Pães Ázimos e Primícias)?',
    correct: 'Morreu como Cordeiro Pascal no dia 14 de Nisã, descansou no túmulo no sábado e ressuscitou como Primícias no dia 16',
    distractors: [
      'Nasceu no dia da Páscoa e ascendeu ao céu no mesmo dia',
      'Substituiu as três festas por concílios realizados em Antioquia',
      'Cumpriu todas elas somente no século XIX em Jerusalém',
    ],
    book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Levítico 23:5-11; 1 Coríntios 5:7; 15:20',
    explanation: 'Paulo afirma: "Cristo, nossa Páscoa, foi sacrificado por nós" e "ressuscitou dentre os mortos, sendo ele as primícias dos que dormem".',
    difficulty: 'dificil',
  },
  {
    topic: 'Saúde Adventista — Os 8 Remédios Naturais',
    question: 'Quais elementos compõem os oito remédios naturais ensinados na mensagem adventista de saúde em harmonia com a Bíblia?',
    correct: 'Ar puro, luz solar, abstinência (temperança), repouso, exercício físico, alimentação saudável, água e confiança em Deus',
    distractors: [
      'Jejuns prolongados mensais, isolamento, banhos termais e ervas exóticas',
      'Apenas vitaminas sintéticas, ginástica olímpica e dieta líquida',
      'Consumo moderado de vinho fermentado, descanso apenas anual e meditação oriental',
    ],
    book: '3 João', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: '3 João 1:2; 1 Coríntios 6:19; Gênesis 1:29',
    explanation: 'O plano original do Criador no Éden valoriza prevenção e restauração integral através de água, luz solar, ar puro, alimentação baseada em vegetais, exercício, descanso, temperança e fé em Deus.',
    difficulty: 'facil',
  },
  {
    topic: 'Alimentação Original no Éden',
    question: 'Qual foi o regime alimentar prescrito originalmente por Deus para a humanidade e os animais na Criação em Gênesis 1:29-30?',
    correct: 'Ervas que dão semente e árvores frutíferas (dieta vegetariana original)',
    distractors: [
      'Carne de animais limpos e peixes desde o sexto dia',
      'Apenas leite, mel e carne de ovelha',
      'Somente raízes silvestres e frutos secos após o dilúvio',
    ],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Doutrina Adventista',
    reference: 'Gênesis 1:29-30',
    explanation: 'Antes da entrada do pecado e da morte, Deus deu exclusivamente grãos, castanhas, sementes e frutas como alimento perfeito — padrão ao qual a mensagem de saúde nos aproxima.',
    difficulty: 'facil',
  },
  {
    topic: 'Segunda Vinda — Falsa imitação',
    question: 'Em Mateus 24:23-27, como Jesus alertou os discípulos para não serem enganados por falsos cristos antes da Sua volta?',
    correct: 'Explicando que a Sua vinda será como o relâmpago que brilha do oriente até o ocidente, visível a todos, jamais oculta em desertos ou câmaras interiores',
    distractors: [
      'Dizendo que apareceria secretamente apenas em Jerusalém',
      'Afirmando que enviaria primeiro uma aparição espiritual nos templos antigos',
      'Informando o dia e a hora exatos ao apóstolo Pedro',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Mateus 24:23-27',
    explanation: 'Satanás imitará a vinda de Cristo em aparições localizadas; por isso Jesus garantiu que Sua vinda real será global, simultânea e inconfundível como o relâmpago no céu.',
    difficulty: 'medio',
  },
  {
    topic: 'Apocalipse 12 — A Mulher e o Dragão',
    question: 'Na profecia simbólica de Apocalipse 12, o que representam a mulher vestida do sol e o dragão vermelho?',
    correct: 'A mulher pura representa a igreja fiel de Deus ao longo dos séculos; o dragão é Satanás atuando através de reinos perseguidores',
    distractors: [
      'A mulher representa a cidade de Babilônia; o dragão representa o profeta Elias',
      'A mulher simboliza o império persa; o dragão simboliza o mar Mediterrâneo',
      'Ambos representam fenômenos astronômicos literais sem sentido espiritual',
    ],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 12:1-9; Jeremias 6:2',
    explanation: 'Na profecia bíblica, uma mulher pura simboliza a igreja verdadeira (noiva de Cristo), enquanto o dragão é identificado no verso 9 como "a antiga serpente, que se chama diabo e Satanás".',
    difficulty: 'medio',
  },
  {
    topic: 'Apocalipse 19 — O Cavaleiro Fiel e Verdadeiro',
    question: 'Em Apocalipse 19:11-16, qual título está escrito no manto e na coxa do Cavaleiro que vem julgar e guerrear com justiça?',
    correct: 'REI DOS REIS E SENHOR DOS SENHORES',
    distractors: [
      'PROFETA DE NAZARÉ E FILHO DE DAVI',
      'ARCANJO DO ORIENTE E PRÍNCIPE DA PAZ',
      'ALFA E ÔMEGA DA ANTIGA ALIANÇA',
    ],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 19:11-16',
    explanation: 'Apocalipse 19 retrata Cristo retornando gloriosamente à frente dos exércitos celestiais como Rei dos reis e Senhor dos senhores.',
    difficulty: 'facil',
  },
  {
    topic: 'Tribos de Israel — Sacerdócio',
    question: 'Qual das doze tribos de Israel não recebeu território próprio de herança na divisão de Canaã, pois o próprio Senhor era a sua herança no serviço do santuário?',
    correct: 'Tribo de Levi',
    distractors: ['Tribo de Judá', 'Tribo de Benjamim', 'Tribo de Naftali'],
    book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Números 18:20; Josué 13:33',
    explanation: 'Os levitas foram separados para o ministério do santuário e sustentados pelos dízimos de Israel, habitando em 48 cidades levíticas espalhadas entre as demais tribos.',
    difficulty: 'medio',
  },
  {
    topic: 'Cidades de Refúgio',
    question: 'Qual era a finalidade das seis cidades de refúgio estabelecidas em Israel em Números 35 e Josué 20?',
    correct: 'Proteger quem matasse alguém acidentalmente (sem intenção) contra a vingança precipitada até julgamento justo',
    distractors: [
      'Abrigar criminosos violentos que recusassem o arrependimento',
      'Servir como centros comerciais isentos de impostos na fronteira',
      'Funcionar como quartéis militares secretos contra a Síria',
    ],
    book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos',
    reference: 'Números 35:9-15; Josué 20:1-9',
    explanation: 'As cidades de refúgio garantiam justiça imparcial ao homicida involuntário e simbolizavam Cristo como nosso único refúgio seguro.',
    difficulty: 'dificil',
  },
  {
    topic: 'Conversão e Novo Nascimento',
    question: 'O que Jesus explicou a Nicodemos em João 3:3-5 como condição indispensável para ver e entrar no reino de Deus?',
    correct: 'Nascer de novo — nascer da água e do Espírito',
    distractors: [
      'Memorizar todos os tratados da tradição dos anciãos',
      'Oferecer sacrifícios semanais de touros no templo',
      'Descender biologicamente da tribo de Levi',
    ],
    book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'João 3:3-5',
    explanation: 'A regeneração operada pelo Espírito Santo transforma o coração humano e encontra expressão pública no batismo nas águas.',
    difficulty: 'facil',
  },
  {
    topic: 'Oração do Pai Nosso',
    question: 'Em Mateus 6:9-13, qual petição aparece na oração modelo do Pai Nosso ligada à vinda do reino de Deus?',
    correct: '"Venha o teu reino; faça-se a tua vontade, assim na terra como no céu"',
    distractors: [
      '"Concede-nos o domínio político sobre as nações vizinhas"',
      '"Envia fogo do céu para destruir imediatamente nossos adversários"',
      '"Permite que permaneçamos para sempre nesta terra sem tribulações"',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 6:10',
    explanation: 'A oração que Jesus ensinou coloca em primeiro plano a santificação do nome de Deus, a vinda do Seu reino e o cumprimento da Sua vontade.',
    difficulty: 'facil',
  },
  {
    topic: 'Armadura de Deus',
    question: 'Em Efésios 6:14-17, qual peça da armadura espiritual do cristão é identificada como "a espada do Espírito"?',
    correct: 'A Palavra de Deus',
    distractors: [
      'O escudo da fé',
      'O capacete da salvação',
      'A couraça da justiça',
    ],
    book: 'Efésios', testament: 'Novo Testamento', category: 'Epístolas',
    reference: 'Efésios 6:17',
    explanation: 'Na armadura do cristão descrita por Paulo, a única arma ofensiva é a espada do Espírito, que é a Palavra de Deus — exatamente como Jesus a utilizou nas tentações no deserto.',
    difficulty: 'facil',
  },
];

interface NumberSymbolFact {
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

const EXTRA_BIBLICAL_FACTS: NumberSymbolFact[] = [
  {
    question: 'Quantos anos durou o dilúvio sobre a terra ou quantos dias choveu continuamente segundo Gênesis 7:12?',
    correct: 'Choveu 40 dias e 40 noites (e as águas prevaleceram por 150 dias)',
    distractors: ['Choveu 7 dias e 7 noites', 'Choveu 120 dias e 120 noites', 'Choveu 70 dias e 70 noites'],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 7:12, 24',
    explanation: 'As comportas dos céus e as fontes do grande abismo romperam-se, chovendo intensamente por 40 dias e 40 noites, permanecendo Noé mais de um ano inteiro na arca.',
    difficulty: 'facil',
  },
  {
    question: 'Quantas pessoas no total foram salvas dentro da arca de Noé durante o dilúvio?',
    correct: '8 pessoas (Noé, sua esposa, seus três filhos Sem, Cam e Jafé e suas três noras)',
    distractors: ['6 pessoas', '10 pessoas', '12 pessoas'],
    book: '1 Pedro', testament: 'Novo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 7:13; 1 Pedro 3:20',
    explanation: 'Pedro registra explicitamente que apenas "poucas, a saber, oito almas, se salvaram através da água".',
    difficulty: 'facil',
  },
  {
    question: 'Qual foi o primeiro nome da cidade onde Abraão comprou a caverna de Macpela para sepultar Sara?',
    correct: 'Quiriate-Arba, isto é, Hebrom',
    distractors: ['Salém', 'Siquém', 'Berseba'],
    book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Gênesis 23:2, 17-19',
    explanation: 'Abraão adquiriu o campo de Efrom, o heteu, com a caverna de Macpela diante de Manre (Hebrom), onde também foram sepultados Abraão, Isaque, Rebeca, Leia e Jacó.',
    difficulty: 'dificil',
  },
  {
    question: 'Quais eram os nomes das duas parteiras hebreias que temeram a Deus e recusaram matar os meninos recém-nascidos no Egito?',
    correct: 'Sifrá e Puá',
    distractors: ['Zilpa e Bila', 'Miriã e Elisabete', 'Débora e Jael'],
    book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Êxodo 1:15-21',
    explanation: 'Sifrá e Puá temeram a Deus mais do que a ordem de Faraó, preservando a vida dos meninos israelitas, e Deus lhes edificou famílias.',
    difficulty: 'dificil',
  },
  {
    question: 'Qual instrumento de bronze Moisés fez no deserto para que todo israelita picado pelas serpentes abrasadoras olhasse e vivesse?',
    correct: 'Uma serpente de bronze posta sobre uma haste',
    distractors: ['Um cordeiro de bronze sobre o altar', 'Um escudo polido com o nome de Deus', 'Uma coluna com doze sinos de prata'],
    book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco',
    reference: 'Números 21:8-9; João 3:14-15',
    explanation: 'Em João 3:14, Jesus aplicou esse episódio a Si mesmo: assim como Moisés levantou a serpente no deserto, importava que o Filho do Homem fosse levantado na cruz para que todo o que nEle crer tenha a vida eterna.',
    difficulty: 'facil',
  },
  {
    question: 'Quantas vezes o povo de Israel rodeou Jericó no sétimo dia antes de os muros desabarem ao som das trombetas e do grito?',
    correct: 'Sete vezes no sétimo dia (após uma vez em cada um dos seis primeiros dias)',
    distractors: ['Uma vez no sétimo dia', 'Três vezes no sétimo dia', 'Doze vezes no sétimo dia'],
    book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos',
    reference: 'Josué 6:3-5, 15-20',
    explanation: 'Em marcha silenciosa conduzida por sete sacerdotes com trombetas de chifre de carneiro diante da arca, Israel marchou uma vez ao dia por seis dias e sete vezes no sétimo dia.',
    difficulty: 'facil',
  },
  {
    question: 'Quem foi o rei que sucedeu Davi e cujo filho Roboão causou a divisão do reino em Israel (Norte) e Judá (Sul)?',
    correct: 'Salomão',
    distractors: ['Absalão', 'Ezequias', 'Josafá'],
    book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos',
    reference: '1 Reis 12:1-19',
    explanation: 'Após a morte de Salomão, Roboão rejeitou o conselho dos anciãos e endureceu o jugo sobre o povo, levando dez tribos a seguirem Jeroboão no Reino do Norte.',
    difficulty: 'medio',
  },
  {
    question: 'Qual profeta foi alimentado por corvos junto ao ribeiro de Querite durante a grande seca em Israel?',
    correct: 'Elias',
    distractors: ['Eliseu', 'Isaías', 'Micaías'],
    book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos',
    reference: '1 Reis 17:2-6',
    explanation: 'Durante a seca de três anos e meio anunciada a Acabe, Deus sustentou Elias em Querite enviando corvos com pão e carne pela manhã e à tarde.',
    difficulty: 'facil',
  },
  {
    question: 'Qual livro do Antigo Testamento descreve um diálogo poético sem mencionar explicitamente o nome de Deus no texto hebraico, mas exalta o amor conjugal fiel?',
    correct: 'Cantares de Salomão (e Ester também não cita o nome de Deus diretamente)',
    distractors: ['Rute', 'Eclesiastes', 'Lamentações'],
    book: 'Cantares de Salomão', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria',
    reference: 'Cantares 8:6; Ester 4:14',
    explanation: 'Tanto Ester quanto Cantares de Salomão demonstram a presença divina implícita na providência e no amor puro, embora o livro de Ester também não use o termo "Deus" explicitamente.',
    difficulty: 'dificil',
  },
  {
    question: 'Quantos livros compõem ao todo a Bíblia Sagrada aceita pelo cânon protestante e adventista (Antigo e Novo Testamentos)?',
    correct: '66 livros (39 no Antigo Testamento e 27 no Novo Testamento)',
    distractors: [
      '73 livros (46 no Antigo Testamento e 27 no Novo Testamento)',
      '60 livros (35 no Antigo Testamento e 25 no Novo Testamento)',
      '64 livros (39 no Antigo Testamento e 25 no Novo Testamento)',
    ],
    book: '2 Timóteo', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: 'Lucas 24:44; 2 Timóteo 3:16',
    explanation: 'O cânon bíblico reconhecido por Cristo (Lei, Profetas e Salmos) e pelos apóstolos contém 39 livros no Antigo Testamento e 27 no Novo Testamento, totalizando 66 livros inspirados.',
    difficulty: 'facil',
  },
  {
    question: 'Quem são os doze apóstolos escolhidos originalmente por Jesus em Mateus 10:2-4?',
    correct: 'Simão Pedro, André, Tiago (de Zebedeu), João, Filipe, Bartolomeu, Tomé, Mateus, Tiago (de Alfeu), Tadeu, Simão Zelote e Judas Iscariotes',
    distractors: [
      'Pedro, Paulo, João, Tiago, Barnabé, Silas, Timóteo, Lucas, Marcos, Estevão, Filipe e Matias',
      'Pedro, André, João, Lázaro, Nicodemos, Zaqueu, Mateus, Tomé, Filipe, Bartolomeu, Judas e Simão',
      'Pedro, Tiago, João, Mateus, Marcos, Lucas, Paulo, Tito, Filemom, Judas, André e Tomé',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 10:2-4',
    explanation: 'Mateus 10:2-4 lista os doze apóstolos originais chamados por Jesus após uma noite inteira em oração (Lucas 6:12-16).',
    difficulty: 'medio',
  },
  {
    question: 'Em qual monte Jesus subiu com Pedro, Tiago e João onde Seu rosto resplandeceu como o sol e apareceram Moisés e Elias?',
    correct: 'Monte da Transfiguração (alto monte)',
    distractors: ['Monte das Oliveiras', 'Monte Moriá', 'Monte Carmelo'],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 17:1-5',
    explanation: 'Na transfiguração, Moisés (representando os que ressuscitam dentre os mortos) e Elias (representando os trasladados vivos) conversaram com Jesus sobre Sua partida em Jerusalém, prefigurando o reino vindouro.',
    difficulty: 'facil',
  },
  {
    question: 'O que aconteceu quando Judas Iscariotes devolveu as trinta moedas de prata aos principais sacerdotes?',
    correct: 'Eles compraram com o dinheiro o campo do oleiro para cemitério de estrangeiros (Campo de Sangue)',
    distractors: [
      'Eles usaram as moedas para revestir a porta do templo',
      'Eles distribuíram o valor igualmente aos doze discípulos',
      'Eles lançaram as moedas no Mar Morto em cerimônia de purificação',
    ],
    book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Mateus 27:3-10; Zacarias 11:12-13',
    explanation: 'Cumprindo a profecia de Zacarias, os sacerdotes consideraram preço de sangue ilícito para o tesouro e compraram o Campo do Oleiro (Aceldama).',
    difficulty: 'medio',
  },
  {
    question: 'No caminho de Emaús após a ressurreição, como os dois discípulos reconheceram finalmente que o viajante era Jesus?',
    correct: 'Quando Ele tomou o pão, abençoou-o, partiu-o e lho deu à mesa',
    distractors: [
      'Quando Ele caminhou sobre as águas de um ribeiro',
      'Quando Ele escreveu os nomes deles na areia',
      'Quando anjos apareceram iluminando a estrada ao meio-dia',
    ],
    book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos',
    reference: 'Lucas 24:13-35',
    explanation: 'Primeiro Jesus fez arder o coração deles explicando todas as Escrituras desde Moisés e os Profetas; depois, ao partir o pão, seus olhos se abriram.',
    difficulty: 'medio',
  },
  {
    question: 'Qual expressão aramaica preservada em 1 Coríntios 16:22 expressa o anseio ardente dos primeiros cristãos pela volta de Cristo?',
    correct: 'Maranata ("Vem, Senhor nosso!")',
    distractors: ['Hosana ("Salva-nos agora")', 'Ebenézer ("Pedra de socorro")', 'Talita cumi ("Menina, levanta-te")'],
    book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista',
    reference: '1 Coríntios 16:22; Apocalipse 22:20',
    explanation: 'Maranata era a saudação de esperança da igreja apostólica aguardando o breve retorno de Jesus, ecoando o "Vem, Senhor Jesus!" no encerramento do Apocalipse.',
    difficulty: 'medio',
  },
  {
    question: 'Segundo Apocalipse 22:1-2, o que nasce de um e de outro lado do rio da água da vida na Nova Jerusalém?',
    correct: 'A árvore da vida, que produz doze frutos, dando o seu fruto de mês em mês, e cujas folhas são para a cura dos povos',
    distractors: [
      'Sete oliveiras de ouro que alimentam as lâmpadas do templo terreno',
      'A árvore do conhecimento do bem e do mal novamente vigiada por querubins',
      'Uma videira simbólica cujos ramos se estendem apenas até o Jordão',
    ],
    book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia',
    reference: 'Apocalipse 22:1-2',
    explanation: 'A árvore da vida, vedada após o pecado no Éden (Gênesis 3:22-24), reaparece plenamente acessível aos redimidos na Nova Jerusalém.',
    difficulty: 'facil',
  },
];

export function generateSceneQuestions(): RawQuestionInput[] {
  const out: RawQuestionInput[] = [];

  // 1. 10 Pragas do Egito (20 questões)
  for (let i = 0; i < PLAGUES.length; i++) {
    const p = PLAGUES[i];
    const others = PLAGUES.filter((x) => x.order !== p.order);
    const pick = (off: number) => others[(i + off) % others.length];

    out.push({
      question: `Qual foi a ${p.order}ª praga enviada por Deus sobre o Egito antes da libertação de Israel?`,
      correct: p.name,
      distractors: [pick(1).name, pick(4).name, pick(7).name],
      difficulty: p.difficulty,
      book: 'Êxodo',
      testament: 'Antigo Testamento',
      category: 'Pentateuco',
      reference: p.reference,
      explanation: `A ${p.order}ª praga do Egito (${p.reference}) consistiu em: ${p.name.toLowerCase()}. ${p.detail}.`,
    });

    out.push({
      question: `Em relação às pragas do Egito, qual detalhe bíblico descreve especificamente a praga "${p.name}"?`,
      correct: p.detail,
      distractors: [pick(2).detail, pick(5).detail, pick(8).detail],
      difficulty: p.difficulty === 'facil' ? 'medio' : 'dificil',
      book: 'Êxodo',
      testament: 'Antigo Testamento',
      category: 'Pentateuco',
      reference: p.reference,
      explanation: `Em ${p.reference} lemos sobre essa praga: ${p.detail.toLowerCase()}.`,
    });
  }

  // 2. 10 Mandamentos (20 questões)
  for (let i = 0; i < COMMANDMENTS.length; i++) {
    const c = COMMANDMENTS[i];
    const others = COMMANDMENTS.filter((x) => x.num !== c.num);
    const pick = (off: number) => others[(i + off) % others.length];

    out.push({
      question: `Qual é o ${c.num}º mandamento da Lei de Deus escrita pelo dedo de Deus nas tábuas de pedra no Sinai?`,
      correct: c.summary,
      distractors: [pick(1).summary, pick(4).summary, pick(7).summary],
      difficulty: c.difficulty,
      book: 'Êxodo',
      testament: 'Antigo Testamento',
      category: 'Doutrina Adventista',
      reference: c.reference,
      explanation: `O ${c.num}º mandamento (${c.reference}) ordena "${c.summary}", expressando: ${c.principle.toLowerCase()}.`,
    });

    out.push({
      question: `Qual princípio moral eterno é protegido pelo ${c.num}º mandamento ("${c.summary}")?`,
      correct: c.principle,
      distractors: [pick(2).principle, pick(5).principle, pick(8).principle],
      difficulty: 'medio',
      book: 'Êxodo',
      testament: 'Antigo Testamento',
      category: 'Doutrina Adventista',
      reference: c.reference,
      explanation: `O ${c.num}º mandamento (${c.reference}) ensina: ${c.principle.toLowerCase()}.`,
    });
  }

  // 3. Parábolas de Jesus (32 questões)
  for (let i = 0; i < PARABLES.length; i++) {
    const p = PARABLES[i];
    const others = PARABLES.filter((x) => x.title !== p.title);
    const pick = (off: number) => others[(i + off) % others.length];

    out.push({
      question: `Na parábola de "${p.title}" (${p.reference}), qual é a lição central ensinada por Jesus?`,
      correct: p.lesson,
      distractors: [pick(1).lesson, pick(5).lesson, pick(9).lesson],
      difficulty: p.difficulty,
      book: p.book,
      testament: 'Novo Testamento',
      category: 'Evangelhos & Atos',
      reference: p.reference,
      explanation: `Em "${p.title}" (${p.reference}), Jesus ensinou: ${p.lesson.toLowerCase()}.`,
    });

    out.push({
      question: `Qual elemento narrativo caracteriza a parábola de "${p.title}"?`,
      correct: p.detail,
      distractors: [pick(2).detail, pick(6).detail, pick(10).detail],
      difficulty: p.difficulty === 'facil' ? 'medio' : 'dificil',
      book: p.book,
      testament: 'Novo Testamento',
      category: 'Evangelhos & Atos',
      reference: p.reference,
      explanation: `O detalhe marcante dessa parábola (${p.reference}) é que: ${p.detail.toLowerCase()}.`,
    });
  }

  // 4. Milagres de Jesus e dos Profetas/Apóstolos (36 questões)
  for (let i = 0; i < MIRACLES.length; i++) {
    const m = MIRACLES[i];
    const others = MIRACLES.filter((x) => x.title !== m.title);
    const pick = (off: number) => others[(i + off) % others.length];

    out.push({
      question: `No milagre bíblico "${m.title}" (${m.reference}), qual acontecimento específico ocorreu?`,
      correct: m.detail,
      distractors: [pick(1).detail, pick(5).detail, pick(10).detail],
      difficulty: m.difficulty,
      book: m.book,
      testament: m.book === '2 Reis' ? 'Antigo Testamento' : 'Novo Testamento',
      category: m.book === '2 Reis' ? 'Históricos' : 'Evangelhos & Atos',
      reference: m.reference,
      explanation: `Em ${m.reference}, a narrativa registra que: ${m.detail.toLowerCase()}.`,
    });

    out.push({
      question: `Qual revelação ou lição espiritual destacou-se no episódio "${m.title}"?`,
      correct: m.lesson,
      distractors: [pick(2).lesson, pick(6).lesson, pick(11).lesson],
      difficulty: m.difficulty === 'facil' ? 'medio' : 'dificil',
      book: m.book,
      testament: m.book === '2 Reis' ? 'Antigo Testamento' : 'Novo Testamento',
      category: m.book === '2 Reis' ? 'Históricos' : 'Evangelhos & Atos',
      reference: m.reference,
      explanation: `O episódio de ${m.reference} evidencia que: ${m.lesson.toLowerCase()}.`,
    });
  }

  // 5. Sete Igrejas do Apocalipse (21 questões)
  for (let i = 0; i < SEVEN_CHURCHES.length; i++) {
    const ch = SEVEN_CHURCHES[i];
    const others = SEVEN_CHURCHES.filter((x) => x.name !== ch.name);
    const pick = (off: number) => others[(i + off) % others.length];

    out.push({
      question: `Na carta às sete igrejas do Apocalipse, qual período profético da história cristã é representado pela igreja de ${ch.name}?`,
      correct: ch.period,
      distractors: [pick(1).period, pick(3).period, pick(5).period],
      difficulty: 'dificil',
      book: 'Apocalipse',
      testament: 'Novo Testamento',
      category: 'Doutrina Adventista',
      reference: ch.reference,
      explanation: `Na interpretação histórico-profética adventista de Apocalipse 2–3, ${ch.name} retrata: ${ch.period.toLowerCase()}.`,
    });

    out.push({
      question: `Qual foi a avaliação espiritual enviada por Cristo à igreja de ${ch.name} (${ch.reference})?`,
      correct: ch.commendationOrRebuke,
      distractors: [
        pick(1).commendationOrRebuke,
        pick(2).commendationOrRebuke,
        pick(4).commendationOrRebuke,
      ],
      difficulty: ch.difficulty,
      book: 'Apocalipse',
      testament: 'Novo Testamento',
      category: 'Apocalipse & Profecia',
      reference: ch.reference,
      explanation: `A carta a ${ch.name} (${ch.reference}) declara: ${ch.commendationOrRebuke.toLowerCase()}.`,
    });

    out.push({
      question: `Qual promessa Cristo concedeu "ao vencedor" na carta à igreja de ${ch.name}?`,
      correct: ch.promise,
      distractors: [pick(1).promise, pick(3).promise, pick(5).promise],
      difficulty: 'medio',
      book: 'Apocalipse',
      testament: 'Novo Testamento',
      category: 'Apocalipse & Profecia',
      reference: ch.reference,
      explanation: `Ao vencedor da era de ${ch.name} (${ch.reference}), Jesus promete: ${ch.promise.toLowerCase()}.`,
    });
  }

  // 6. Profecias & Fatos Extras
  for (const item of [...PROPHECY_DETAILS, ...EXTRA_BIBLICAL_FACTS]) {
    out.push({
      question: item.question,
      correct: item.correct,
      distractors: item.distractors,
      difficulty: item.difficulty,
      book: item.book,
      testament: item.testament,
      category: item.category,
      reference: item.reference,
      explanation: item.explanation,
    });
  }

  return out;
}
