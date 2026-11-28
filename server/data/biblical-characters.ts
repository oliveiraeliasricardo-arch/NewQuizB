import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import type { RawQuestionInput } from './question-helper.ts';

interface CharacterFact {
  name: string;
  role: string;
  keyDeed: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const CHARACTERS: CharacterFact[] = [
  { name: 'Adão', role: 'Primeiro ser humano criado por Deus do pó da terra', keyDeed: 'Recebeu o domínio do Éden e deu nome a todos os animais antes da queda', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 2:7, 19-20', difficulty: 'facil' },
  { name: 'Eva', role: 'Primeira mulher, formada da costela de Adão e chamada "mãe de todos os viventes"', keyDeed: 'Foi enganada pela serpente junto à árvore do conhecimento do bem e do mal', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 2:21-22; 3:20', difficulty: 'facil' },
  { name: 'Abel', role: 'Segundo filho de Adão e Eva, pastor de ovelhas', keyDeed: 'Ofereceu sacrifício aceito por Deus pela fé e foi morto por seu irmão Caim', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 4:2-8; Hebreus 11:4', difficulty: 'facil' },
  { name: 'Noé', role: 'Patriarca justo e pregador da justiça antes do dilúvio', keyDeed: 'Construiu a arca de madeira de gofer salvando sua família e casais de animais', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 6:9-22; 2 Pedro 2:5', difficulty: 'facil' },
  { name: 'Matusalém', role: 'Filho de Enoque e avô de Noé', keyDeed: 'Registrou a maior longevidade bíblica, vivendo 969 anos', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 5:25-27', difficulty: 'facil' },
  { name: 'Abraão', role: 'Patriarca chamado de Ur dos Caldeus e "pai dos que creem"', keyDeed: 'Saiu sem saber para onde ia e confiou em Deus até ao Monte Moriá', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 12:1-4; Hebreus 11:8', difficulty: 'facil' },
  { name: 'Sara', role: 'Esposa de Abraão e mãe da promessa na velhice', keyDeed: 'Deu à luz Isaque aos noventa anos pelo poder fiel de Deus', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 21:1-3; Hebreus 11:11', difficulty: 'facil' },
  { name: 'Isaque', role: 'Filho da promessa nascido a Abraão e Sara', keyDeed: 'Submeteu-se ao pai no altar do Monte Moriá e casou-se com Rebeca', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 22:9; 24:67', difficulty: 'facil' },
  { name: 'Rebeca', role: 'Irmã de Labão e esposa de Isaque', keyDeed: 'Deu de beber aos camelos do servo de Abraão junto ao poço na Mesopotâmia', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 24:15-20', difficulty: 'medio' },
  { name: 'Jacó', role: 'Filho de Isaque cujo nome Deus mudou para Israel', keyDeed: 'Teve a visão da escada até o céu em Betel e gerou os doze patriarcas', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 28:12-15; 32:28', difficulty: 'facil' },
  { name: 'Esaú', role: 'Irmão gêmeo de Jacó, hábil caçador e ancestral de Edom', keyDeed: 'Vendeu o direito de primogenitura por um prato de guisado de lentilhas', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 25:29-34', difficulty: 'facil' },
  { name: 'José do Egito', role: 'Filho de Jacó e Raquel vendido como escravo e elevado a governador do Egito', keyDeed: 'Interpretou os sonhos de Faraó sobre sete anos de fartura e sete de fome', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 41:25-41', difficulty: 'facil' },
  { name: 'Moisés', role: 'Libertador e legislador de Israel escolhido na sarça ardente', keyDeed: 'Conduziu o povo pelo Mar Vermelho e recebeu as tábuas dos Dez Mandamentos no Sinai', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 3:2-10; 14:21', difficulty: 'facil' },
  { name: 'Arão', role: 'Irmão mais velho de Moisés e primeiro sumo sacerdote de Israel', keyDeed: 'Sua vara brotou flores e amêndoas em confirmação divina do sacerdócio levítico', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 28:1; Números 17:8', difficulty: 'medio' },
  { name: 'Calebe', role: 'Espia fiel da tribo de Judá companheiro de Josué', keyDeed: 'Pediu aos 85 anos o monte de Hebrom prometido por Moisés pela sua perseverança', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 14:6-13', difficulty: 'medio' },
  { name: 'Josué', role: 'Filho de Num, sucessor de Moisés na liderança de Israel', keyDeed: 'Declarou diante das tribos: "Eu e a minha casa serviremos ao Senhor"', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 24:15', difficulty: 'facil' },
  { name: 'Débora', role: 'Profetisa e juíza que julgava Israel sob uma palmeira em Efraim', keyDeed: 'Encorajou Baraque na batalha contra Sísera e entoou um cântico de vitória', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Juízes 4:4-9; 5:1', difficulty: 'medio' },
  { name: 'Gideão', role: 'Juiz chamado por Deus enquanto malhava trigo no lagar', keyDeed: 'Pediu o sinal do velo de lã molhado e depois seco antes de vencer os midianitas', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Juízes 6:11, 36-40', difficulty: 'facil' },
  { name: 'Sansão', role: 'Juiz nazireu dotado de força sobrenatural pelo Espírito', keyDeed: 'Derrubou as colunas do templo de Dagom em Gaza ao clamar a Deus pela última vez', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Juízes 16:28-30', difficulty: 'facil' },
  { name: 'Ana', role: 'Mãe de Samuel que orou silenciosamente no santuário de Siló', keyDeed: 'Consagrou seu filho primogênito integralmente ao serviço do tabernáculo', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 1:10-28', difficulty: 'facil' },
  { name: 'Samuel', role: 'Último juiz, sacerdote e primeiro grande profeta da monarquia', keyDeed: 'Ouvindo a voz divina na infância respondeu: "Fala, Senhor, porque o teu servo ouve"', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 3:9-10', difficulty: 'facil' },
  { name: 'Saul', role: 'Primeiro rei de Israel, da tribo de Benjamim', keyDeed: 'Perdeu o reino por desobedecer à ordem divina e consultar uma médium em En-Dor', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 15:22-23; 28:7', difficulty: 'medio' },
  { name: 'Jônatas', role: 'Filho primogênito de Saul e amigo leal de Davi', keyDeed: 'Fez aliança de amizade com Davi dando-lhe seu manto, espada e arco', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 18:1-4', difficulty: 'medio' },
  { name: 'Davi', role: 'Pastor de Belém, salmista e rei segundo o coração de Deus', keyDeed: 'Derrotou Golias com uma funda e cinco pedras lisas em nome do Senhor dos Exércitos', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 17:45-50', difficulty: 'facil' },
  { name: 'Salomão', role: 'Filho de Davi que pediu a Deus um coração compreensivo para julgar', keyDeed: 'Recebeu sabedoria incomparável, edificou o templo e recebeu a rainha de Sabá', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 3:9-12; 10:1', difficulty: 'facil' },
  { name: 'Elias', role: 'Profeta tisbita que confrontou o culto a Baal no reinado de Acabe', keyDeed: 'Foi trasladado vivo ao céu em um redemoinho com carruagem e cavalos de fogo', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 2:11', difficulty: 'facil' },
  { name: 'Eliseu', role: 'Discípulo e sucessor profético de Elias que pediu porção dobrada do Espírito', keyDeed: 'Multiplicou o azeite da viúva e ressuscitou o filho da sunamita', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 2:9; 4:1-37', difficulty: 'medio' },
  { name: 'Ezequias', role: 'Rei reformador de Judá que confiou em Deus diante do cerco assírio', keyDeed: 'Orou diante da carta de Senaqueribe e teve 15 anos acrescentados à sua vida', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 19:14-35; 20:5-6', difficulty: 'medio' },
  { name: 'Jeosafá', role: 'Rei de Judá que nomeou cantores para marchar à frente do exército', keyDeed: 'Venceu a coalizão inimiga pelo louvor e ouviu: "Crede no Senhor e estareis seguros"', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 20:20-22', difficulty: 'dificil' },
  { name: 'Manassés', role: 'Rei de Judá que reinou 55 anos, promoveu idolatria, mas arrependeu-se no cativeiro', keyDeed: 'Humilhou-se profundamente na Babilônia e Deus o restaurou ao trono em Jerusalém', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 33:11-13', difficulty: 'dificil' },
  { name: 'Esdras', role: 'Sacerdote e escriba hábil na Lei de Moisés', keyDeed: 'Dispos o coração para buscar a Lei do Senhor, cumpri-la e ensiná-la em Israel', book: 'Esdras', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Esdras 7:10', difficulty: 'medio' },
  { name: 'Ester (Hadassa)', role: 'Jovem judia elevada a rainha da Pérsia ao lado do rei Assuero', keyDeed: 'Jejuou três dias e apresentou-se ao rei dizendo: "Se perecer, pereci"', book: 'Ester', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Ester 2:7; 4:16', difficulty: 'facil' },
  { name: 'Daniel', role: 'Jovem nobre de Judá levado à Babilônia que serviu como estadista e profeta', keyDeed: 'Permaneceu fiel na oração três vezes ao dia e foi preservado ileso na cova dos leões', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 6:10, 22', difficulty: 'facil' },
  { name: 'Hananias, Misael e Azarias', role: 'Três companheiros de Daniel também chamados Sadraque, Mesaque e Abede-Nego', keyDeed: 'Recusaram curvar-se diante da estátua de ouro na planície de Dura', book: 'Daniel', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Daniel 1:7; 3:16-18', difficulty: 'medio' },
  { name: 'Jeremias', role: 'Profeta chamado desde o ventre materno nos últimos dias do reino de Judá', keyDeed: 'Foi lançado numa cisterna lamacenta por anunciar a submissão à Babilônia', book: 'Jeremias', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Jeremias 1:5; 38:6', difficulty: 'medio' },
  { name: 'Ezequiel', role: 'Sacerdote e profeta exilado junto ao rio Quebar na Babilônia', keyDeed: 'Recebeu visões da glória divina e da futura restauração do povo de Deus', book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Ezequiel 1:1-3', difficulty: 'medio' },
  { name: 'João Batista', role: 'Precursor do Messias que pregou no deserto da Judeia', keyDeed: 'Apontou para Jesus dizendo: "Eis o Cordeiro de Deus, que tira o pecado do mundo"', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 1:29', difficulty: 'facil' },
  { name: 'Zacarias (sacerdote)', role: 'Sacerdote do turno de Abias e pai de João Batista', keyDeed: 'Ficou mudo até o nascimento do filho por duvidar do anúncio do anjo Gabriel no templo', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 1:5, 18-20, 64', difficulty: 'medio' },
  { name: 'Isabel', role: 'Esposa de Zacarias e parenta de Maria, mãe de João Batista', keyDeed: 'Cheia do Espírito Santo abençoou Maria como a mãe do seu Senhor', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 1:41-43', difficulty: 'medio' },
  { name: 'Maria de Nazaré', role: 'Jovem da linhagem de Davi escolhida para ser a mãe humana de Jesus', keyDeed: 'Entoou o cântico do Magnificat exaltando a fidelidade e misericórdia de Deus', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 1:38, 46-55', difficulty: 'facil' },
  { name: 'José de Nazaré', role: 'Carpinteiro justo descendente de Davi e pai adotivo de Jesus', keyDeed: 'Obedeceu em sonho ao anjo fugindo para o Egito para proteger o menino Jesus de Herodes', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 1:19; 2:13-15', difficulty: 'facil' },
  { name: 'Simeão', role: 'Ancião justo e piedoso em Jerusalém que aguardava a consolação de Israel', keyDeed: 'Tomou o menino Jesus nos braços no templo declarando tê-lo visto como luz para as nações', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 2:25-32', difficulty: 'medio' },
  { name: 'Ana (profetisa)', role: 'Profetisa idosa de 84 anos da tribo de Aser que servia no templo noite e dia', keyDeed: 'Deu graças a Deus ao ver o menino Jesus e falava dele a todos que esperavam a redenção', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 2:36-38', difficulty: 'dificil' },
  { name: 'Simão Pedro', role: 'Pescador da Galileia, irmão de André e apóstolo de Jesus', keyDeed: 'Confessou: "Tu és o Cristo, o Filho do Deus vivo" e pregou no Pentecostes convertendo cerca de três mil almas', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 16:16; Atos 2:41', difficulty: 'facil' },
  { name: 'André', role: 'Irmão de Simão Pedro e um dos primeiros discípulos a seguir Jesus', keyDeed: 'Conduziu seu irmão Pedro a Cristo e apresentou o rapaz com cinco pães e dois peixinhos', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 1:40-42; 6:8-9', difficulty: 'medio' },
  { name: 'João (apóstolo)', role: 'Filho de Zebedeu, chamado "discípulo a quem Jesus amava"', keyDeed: 'Recebeu as visões do Apocalipse enquanto estava exilado na ilha de Patmos', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'João 19:26; Apocalipse 1:9', difficulty: 'facil' },
  { name: 'Tiago (filho de Zebedeu)', role: 'Irmão de João e primeiro apóstolo a ser martirizado por Herodes Agripa', keyDeed: 'Participou com Pedro e João da transfiguração no monte e do Getsêmani', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Marcos 9:2; Atos 12:1-2', difficulty: 'dificil' },
  { name: 'Mateus (Levi)', role: 'Cobrador de impostos em Cafarnaum chamado por Jesus enquanto estava na coletoria', keyDeed: 'Deixou tudo imediatamente e ofereceu um grande banquete para apresentar colegas a Jesus', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 5:27-29', difficulty: 'facil' },
  { name: 'Tomé (Dídimo)', role: 'Apóstolo que pediu evidência física da ressurreição de Jesus', keyDeed: 'Ao ver o Senhor ressuscitado adorou-O exclamando: "Senhor meu e Deus meu!"', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 20:24-28', difficulty: 'facil' },
  { name: 'Natanael (Bartolomeu)', role: 'Israelita de Caná da Galileia elogiado por Jesus como homem sem dolo', keyDeed: 'Perguntou "Pode vir alguma coisa boa de Nazaré?" antes de reconhecer Jesus como Rei de Israel', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 1:45-49', difficulty: 'dificil' },
  { name: 'Nicodemos', role: 'Fariseu e membro do Sinédrio que procurou Jesus à noite', keyDeed: 'Ouviu de Jesus sobre o novo nascimento da água e do Espírito e ajudou no sepultamento', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 3:1-5; 19:39', difficulty: 'facil' },
  { name: 'Zaqueu', role: 'Chefe dos publicanos de Jericó de baixa estatura', keyDeed: 'Subiu em um sicômoro para ver Jesus e comprometeu-se a restituir quatro vezes o que fraudara', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 19:1-10', difficulty: 'facil' },
  { name: 'Maria Madalena', role: 'Discípula de quem Jesus expulsara sete demônios', keyDeed: 'Foi a primeira testemunha a ver Jesus ressuscitado junto ao túmulo na manhã de domingo', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Marcos 16:9; João 20:11-18', difficulty: 'facil' },
  { name: 'Marta e Maria de Betânia', role: 'Irmãs de Lázaro que hospedavam Jesus em Betânia', keyDeed: 'Maria escolheu a boa parte ouvindo aos pés de Jesus e ungiu-Lhe os pés com nardo puro', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 10:38-42; João 12:3', difficulty: 'facil' },
  { name: 'José de Arimateia', role: 'Membro ilustre do conselho judeu que aguardava o reino de Deus', keyDeed: 'Pediu o corpo de Jesus a Pilatos e o depositou em seu próprio túmulo novo aberto na rocha', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 27:57-60; Marcos 15:43', difficulty: 'medio' },
  { name: 'Estêvão', role: 'Um dos sete diáconos da igreja primitiva e primeiro mártir cristão', keyDeed: 'Antes de ser apedrejado viu os céus abertos e Jesus em pé à direita de Deus', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 6:5; 7:55-60', difficulty: 'facil' },
  { name: 'Filipe (evangelista)', role: 'Diácono que pregou em Samaria e no deserto rumo a Gaza', keyDeed: 'Explicou Isaías 53 ao oficial etíope e o batizou na água pelo caminho', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 8:5, 26-38', difficulty: 'medio' },
  { name: 'Paulo (Saulo de Tarso)', role: 'Fariseu perseguidor transformado em apóstolo dos gentios no caminho de Damasco', keyDeed: 'Realizou três viagens missionárias, guardava o sábado nas sinagogas e escreveu treze epístolas', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 9:1-15; 17:2', difficulty: 'facil' },
  { name: 'Barnabé', role: 'Levita natural de Chipre cujo nome significa "filho da consolação"', keyDeed: 'Vendeu um campo para ajudar os pobres e acompanhou Paulo na primeira viagem missionária', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 4:36-37; 13:2', difficulty: 'medio' },
  { name: 'Silas (Silvano)', role: 'Companheiro missionário de Paulo na segunda viagem', keyDeed: 'Cantou hinos com Paulo à meia-noite na prisão de Filipos pouco antes do terremoto', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 16:25-34', difficulty: 'medio' },
  { name: 'Timóteo', role: 'Jovem pastor de Listra educado nas Escrituras pela mãe Eunice e pela avó Loide', keyDeed: 'Acompanhou Paulo e pastoreou a igreja em Éfeso recebendo duas epístolas pastorais', book: '2 Timóteo', testament: 'Novo Testamento', category: 'Epístolas', reference: '2 Timóteo 1:5; 3:15', difficulty: 'medio' },
  { name: 'Lídia', role: 'Vendedora de púrpura da cidade de Tiatira residente em Filipos', keyDeed: 'Teve o coração aberto pelo Senhor às margens do rio e tornou-se a primeira convertida europeia', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 16:13-15', difficulty: 'dificil' },
  { name: 'Áquila e Priscila', role: 'Casal judeu fabricante de tendas que colaborou com Paulo em Corinto e Éfeso', keyDeed: 'Expuseram com maior exatidão o caminho de Deus ao eloquente Apolo', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 18:2-3, 24-26', difficulty: 'dificil' },
  { name: 'Dorcas (Tabita)', role: 'Discípula de Jope notável por suas boas obras e túnicas feitas para as viúvas', keyDeed: 'Foi ressuscitada por Deus através da oração do apóstolo Pedro', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 9:36-41', difficulty: 'medio' },
  { name: 'Cornélio', role: 'Centurião romano piedoso da coorte italiana em Cesareia', keyDeed: 'Recebeu a visita de Pedro e com sua casa foi batizado após o derramamento do Espírito Santo', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 10:1-2, 44-48', difficulty: 'medio' },
  { name: 'Lucas', role: 'Médico gentio companheiro fiel de Paulo até sua última prisão em Roma', keyDeed: 'Escreveu o Evangelho de Lucas e o livro de Atos dos Apóstolos dirigidos a Teófilo', book: 'Colossenses', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Colossenses 4:14; Lucas 1:1-4', difficulty: 'medio' },
];

export function generateCharacterQuestions(): RawQuestionInput[] {
  const out: RawQuestionInput[] = [];

  for (let i = 0; i < CHARACTERS.length; i++) {
    const c = CHARACTERS[i];
    const others = CHARACTERS.filter((x) => x.name !== c.name);
    const sameTestament = others.filter((x) => x.testament === c.testament);
    const pool = sameTestament.length >= 4 ? sameTestament : others;
    const pick = (offset: number) => pool[(i * 3 + offset) % pool.length];

    // Q1: Identificação pelo feito bíblico
    out.push({
      question: `Qual personagem bíblico é descrito pelo seguinte acontecimento: "${c.keyDeed}"?`,
      correct: c.name,
      distractors: [pick(1).name, pick(5).name, pick(9).name],
      difficulty: c.difficulty,
      book: c.book,
      testament: c.testament,
      category: c.category,
      reference: c.reference,
      explanation: `${c.name} (${c.role.toLowerCase()}) protagonizou esse registro bíblico em ${c.reference}.`,
    });

    // Q2: Papel / identidade bíblica
    out.push({
      question: `Quem foi ${c.name} na história bíblica?`,
      correct: c.role,
      distractors: [pick(2).role, pick(6).role, pick(11).role],
      difficulty: c.difficulty === 'facil' ? 'medio' : c.difficulty,
      book: c.book,
      testament: c.testament,
      category: c.category,
      reference: c.reference,
      explanation: `Nas Escrituras (${c.reference}), ${c.name} é apresentado como: ${c.role.toLowerCase()}.`,
    });

    // Q3: Fato marcante associado ao personagem
    out.push({
      question: `Qual destes fatos bíblicos está associado diretamente à vida de ${c.name}?`,
      correct: c.keyDeed,
      distractors: [pick(3).keyDeed, pick(7).keyDeed, pick(12).keyDeed],
      difficulty: c.difficulty === 'dificil' ? 'dificil' : 'medio',
      book: c.book,
      testament: c.testament,
      category: c.category,
      reference: c.reference,
      explanation: `Em ${c.reference}, a Bíblia narra sobre ${c.name}: ${c.keyDeed.toLowerCase()}.`,
    });
  }

  return out;
}
