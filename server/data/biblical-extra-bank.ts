import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface MiniBookDetail {
  name: string;
  testament: Testament;
  category: QuestionCategory;
  openingIdea: string;
  closingHope: string;
  notableVerseRef: string;
}

const BOOK_BOOKENDS: MiniBookDetail[] = [
  { name: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', openingIdea: 'A criação dos céus e da terra pela Palavra de Deus', closingHope: 'A morte de José no Egito crendo na promessa de retorno a Canaã', notableVerseRef: 'Gênesis 1:1; 50:24-26' },
  { name: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', openingIdea: 'O crescimento dos filhos de Israel no Egito sob opressão', closingHope: 'A glória do Senhor enchendo o tabernáculo recém-erguido', notableVerseRef: 'Êxodo 1:7; 40:34-38' },
  { name: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', openingIdea: 'O comissionamento de Josué após a morte de Moisés junto ao Jordão', closingHope: 'A renovação da aliança em Siquém e a fidelidade da geração de Josué', notableVerseRef: 'Josué 1:1-9; 24:25-31' },
  { name: 'Rute', testament: 'Antigo Testamento', category: 'Históricos', openingIdea: 'A fome em Belém que levou Elimeleque e Noemi a Moabe', closingHope: 'O nascimento de Obede, avô de Davi, na linhagem do Messias', notableVerseRef: 'Rute 1:1; 4:17-22' },
  { name: 'Jó', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'O testemunho celestial da integridade de Jó na terra de Uz', closingHope: 'A restauração em dobro dos bens e da família de Jó após orar pelos amigos', notableVerseRef: 'Jó 1:1-8; 42:10-17' },
  { name: 'Salmos', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'A bem-aventurança do justo que medita dia e noite na Lei do Senhor', closingHope: 'O convite universal para que todo ser que respira louve ao Senhor', notableVerseRef: 'Salmos 1:1-2; 150:6' },
  { name: 'Eclesiastes', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', openingIdea: 'A investigação sobre o sentido da existência debaixo do sol', closingHope: 'O temor a Deus, a guarda dos Seus mandamentos e o juízo vindouro', notableVerseRef: 'Eclesiastes 1:2; 12:13-14' },
  { name: 'Isaías', testament: 'Antigo Testamento', category: 'Profetas', openingIdea: 'O chamado ao arrependimento diante da rebelião de Judá', closingHope: 'Os novos céus e a nova terra onde todos adorarão de sábado em sábado', notableVerseRef: 'Isaías 1:2-18; 66:22-23' },
  { name: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', openingIdea: 'A fidelidade alimentar de Daniel e seus três amigos na corte de Babilônia', closingHope: 'A libertação final do povo escrito no livro e a ressurreição para a vida eterna', notableVerseRef: 'Daniel 1:8; 12:1-3' },
  { name: 'Malaquias', testament: 'Antigo Testamento', category: 'Profetas', openingIdea: 'A reafirmação do amor de Deus por Israel apesar da ingratidão sacerdotal', closingHope: 'O Sol da Justiça trazendo cura e a missão restauradora de Elias antes do grande dia', notableVerseRef: 'Malaquias 1:2; 4:2-6' },
  { name: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A genealogia de Jesus Cristo, filho de Davi e filho de Abraão', closingHope: 'A Grande Comissão e a promessa "Eis que estou convosco todos os dias"', notableVerseRef: 'Mateus 1:1; 28:18-20' },
  { name: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'O início do evangelho de Jesus Cristo anunciado por João Batista', closingHope: 'Os discípulos pregando por toda parte com o Senhor cooperando com eles', notableVerseRef: 'Marcos 1:1-4; 16:15-20' },
  { name: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'O prólogo histórico dedicado a Teófilo e o anúncio do nascimento de João e Jesus', closingHope: 'A ascensão de Jesus em Betânia e os discípulos louvando a Deus no templo', notableVerseRef: 'Lucas 1:1-4; 24:50-53' },
  { name: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'O Verbo eterno que estava com Deus e se fez carne entre nós', closingHope: 'A restauração pastoral de Pedro e o testemunho fiel do discípulo amado', notableVerseRef: 'João 1:1-14; 21:15-24' },
  { name: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', openingIdea: 'A promessa do Espírito Santo e a ascensão de Jesus no monte das Oliveiras', closingHope: 'Paulo pregando livremente o reino de Deus e ensinando sobre Jesus em Roma', notableVerseRef: 'Atos 1:8-11; 28:30-31' },
  { name: 'Romanos', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'Paulo apresentando o evangelho como poder de Deus para salvação de todo o que crê', closingHope: 'A doxologia final exaltando o único Deus sábio por meio de Jesus Cristo', notableVerseRef: 'Romanos 1:16; 16:25-27' },
  { name: 'Efésios', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'As bênçãos espirituais nas regiões celestiais e a redenção pelo sangue de Cristo', closingHope: 'O revestimento completo da armadura de Deus para permanecer firme no dia mau', notableVerseRef: 'Efésios 1:3-7; 6:10-18' },
  { name: 'Filipenses', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'A confiança de que Deus completará a boa obra iniciada nos crentes', closingHope: 'A paz que excede todo entendimento e o suprimento de Deus segundo Suas riquezas', notableVerseRef: 'Filipenses 1:6; 4:7, 19' },
  { name: 'Hebreus', testament: 'Novo Testamento', category: 'Epístolas', openingIdea: 'Deus falando finalmente por meio do Filho, resplendor da Sua glória', closingHope: 'O Deus da paz que ressuscitou o Grande Pastor das ovelhas equipando para toda boa obra', notableVerseRef: 'Hebreus 1:1-3; 13:20-21' },
  { name: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', openingIdea: 'A revelação de Jesus Cristo glorificado caminhando entre sete candeeiros de ouro', closingHope: 'A promessa "Certamente venho sem demora" e o clamor da igreja "Vem, Senhor Jesus!"', notableVerseRef: 'Apocalipse 1:1-13; 22:20-21' },
];

interface MiracleOrParable {
  title: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  detail: string;
  reference: string;
  difficulty: Difficulty;
}

const MIRACLES_AND_PARABLES: MiracleOrParable[] = [
  { title: 'Parábola do Semeador', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Mostra quatro tipos de solo representando as respostas do coração humano à Palavra de Deus', reference: 'Mateus 13:3-23', difficulty: 'facil' },
  { title: 'Parábola do Joio e do Trigo', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Ensina que Deus permite crescer juntos até a ceifa do fim do mundo para separar os justos dos ímpios', reference: 'Mateus 13:24-30, 36-43', difficulty: 'medio' },
  { title: 'Parábola do Tesouro Escondido e da Pérola de Grande Valor', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Ilustra que o Reino dos Céus vale abrir mão de tudo o que se possui para obtê-lo com alegria', reference: 'Mateus 13:44-46', difficulty: 'medio' },
  { title: 'Parábola da Ovelha Perdida', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'O bom pastor deixa as noventa e nove para buscar a única desgarrada até encontrá-la', reference: 'Lucas 15:4-7', difficulty: 'facil' },
  { title: 'Parábola da Dracma Perdida', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Uma mulher acende a candeia e varre a casa diligentemente até recuperar a moeda perdida', reference: 'Lucas 15:8-10', difficulty: 'medio' },
  { title: 'Parábola dos Dois Alicerces (Rocha e Areia)', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Conclui o Sermão do Monte comparando quem ouve e pratica as palavras de Jesus ao homem prudente', reference: 'Mateus 7:24-27', difficulty: 'facil' },
  { title: 'Parábola do Credor Incompassivo', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Adverte sobre a necessidade de perdoar de coração o irmão depois de ter sido perdoado por Deus', reference: 'Mateus 18:23-35', difficulty: 'medio' },
  { title: 'Parábola das Minas', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Contada perto de Jerusalém para corrigir a ideia de que o reino glorioso viria antes da partida e retorno do Rei', reference: 'Lucas 19:11-27', difficulty: 'dificil' },
  { title: 'Cura do servo do centurião romano', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus admirou a fé do oficial romano que creu bastar apenas uma palavra de ordem para curar à distância', reference: 'Mateus 8:5-13', difficulty: 'medio' },
  { title: 'Cura da mulher com fluxo de sangue', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Sofria havia doze anos e foi curada imediatamente ao tocar pela fé a orla das vestes de Jesus', reference: 'Marcos 5:25-34', difficulty: 'medio' },
  { title: 'Cura do homem da mão ressequida no sábado', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus demonstrou que é lícito fazer o bem e curar no santo dia de sábado', reference: 'Marcos 3:1-5', difficulty: 'medio' },
  { title: 'Cura da mulher encurvada havia dezoito anos', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Na sinagoga em dia de sábado, Jesus a libertou declarando ser digno soltar uma filha de Abraão', reference: 'Lucas 13:10-16', difficulty: 'dificil' },
  { title: 'Ressurreição do filho da viúva de Naim', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus compadeceu-se da mãe enlutada à porta da cidade, tocou o esquife e devolveu o jovem vivo à mãe', reference: 'Lucas 7:11-17', difficulty: 'medio' },
  { title: 'Cura do paralítico no tanque de Betesda', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Estava enfermo havia trinta e oito anos quando Jesus ordenou: "Levanta-te, toma o teu leito e anda"', reference: 'João 5:1-9', difficulty: 'medio' },
  { title: 'Jesus andando sobre as águas do mar', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Na quarta vigília da noite caminhou sobre o mar revolto e estendeu a mão a Pedro que começava a submergir', reference: 'Mateus 14:25-32', difficulty: 'facil' },
  { title: 'Cura da orelha de Malco no Getsêmani', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Último milagre físico antes da cruz quando Pedro feriu o servo do sumo sacerdote', reference: 'Lucas 22:50-51; João 18:10', difficulty: 'dificil' },
  { title: 'Ressurreição do filho da sunamita', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', detail: 'Eliseu orou ao Senhor e estendeu-se sobre o menino até ele espirrar sete vezes e abrir os olhos', reference: '2 Reis 4:32-35', difficulty: 'dificil' },
  { title: 'Multiplicação do azeite da viúva de profeta', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', detail: 'Eliseu orientou a viúva a pedir muitas vasilhas emprestadas e o azeite só cessou quando acabaram as vasilhas', reference: '2 Reis 4:1-7', difficulty: 'medio' },
  { title: 'Cura do filho da viúva de Sarepta', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', detail: 'Elias clamou ao Senhor no quarto alto para que a vida voltasse ao menino falecido', reference: '1 Reis 17:17-24', difficulty: 'medio' },
  { title: 'Travessia do Mar Vermelho a pé enxuto', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', detail: 'Moisés estendeu a mão sobre o mar e um forte vento oriental abriu caminho durante toda a noite', reference: 'Êxodo 14:21-29', difficulty: 'facil' },
  { title: 'Parábola das Bodas (Veste Nupcial)', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Um convidado entrou sem a veste nupcial oferecida pelo rei, símbolo da justiça de Cristo', reference: 'Mateus 22:1-14', difficulty: 'medio' },
  { title: 'Parábola dos Trabalhadores na Vinha', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Mostra a generosidade soberana da graça divina recompensando igualmente os chamados na última hora', reference: 'Mateus 20:1-16', difficulty: 'medio' },
  { title: 'Parábola do Grão de Mostarda', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Ilustra como o Reino de Deus começa pequeno e cresce até abrigar muitas aves nos seus ramos', reference: 'Mateus 13:31-32', difficulty: 'facil' },
  { title: 'Parábola da Rede Lançada ao Mar', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Os anjos separarão os maus dentre os justos na consumação dos séculos', reference: 'Mateus 13:47-50', difficulty: 'medio' },
  { title: 'Parábola da Figueira Estéril', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'O vinhateiro pediu mais um ano de cuidado e paciência antes de cortar a árvore sem fruto', reference: 'Lucas 13:6-9', difficulty: 'medio' },
  { title: 'Parábola do Rico Insensato', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Adverte contra ajuntar tesouros para si sem ser rico para com Deus diante da brevidade da vida', reference: 'Lucas 12:16-21', difficulty: 'medio' },
  { title: 'Cura do surdo e gago em Decápolis', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus tocou seus ouvidos e língua dizendo "Efatá!", que significa "Abre-te!"', reference: 'Marcos 7:31-37', difficulty: 'dificil' },
  { title: 'Cura do endemoninhado gadareno (Legião)', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus o libertou e o enviou para anunciar aos seus familiares quão grandes coisas o Senhor lhe fizera', reference: 'Marcos 5:1-20', difficulty: 'medio' },
  { title: 'Purificação da água com sal em Jericó', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', detail: 'Eliseu lançou sal na nascente declarando que o Senhor sarara aquelas águas para sempre', reference: '2 Reis 2:19-22', difficulty: 'dificil' },
  { title: 'Morte de Uza ao tocar na Arca da Aliança', book: '2 Samuel', testament: 'Antigo Testamento', category: 'Históricos', detail: 'Mostrou a santidade da ordem divina, pois a Arca deveria ser levada nos ombros dos levitas, não em carro de bois', reference: '2 Samuel 6:6-7; 1 Crônicas 15:13-15', difficulty: 'dificil' },
  { title: 'Cura da filha da mulher siro-fenícia', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus elogiou a grande fé e humildade da mãe gentia dizendo que sua filha já estava liberta', reference: 'Marcos 7:24-30; Mateus 15:21-28', difficulty: 'medio' },
  { title: 'Ressurreição de Tabita (Dorcas) em Jope', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Pedro ajoelhou-se, orou e disse "Tabita, levanta-te", entregando-a viva às viúvas e santos', reference: 'Atos 9:36-42', difficulty: 'medio' },
  { title: 'Multiplicação de pães para quatro mil homens', book: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Jesus partiu sete pães e alguns peixinhos em Decápolis e sobraram sete alcofas cheias', reference: 'Marcos 8:1-9; Mateus 15:32-38', difficulty: 'dificil' },
  { title: 'Cura dos dois cegos junto a Jericó', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', detail: 'Clamaram por misericórdia ao Filho de Davi, tiveram os olhos tocados por Jesus e O seguiram imediatamente', reference: 'Mateus 20:29-34', difficulty: 'medio' },
];

interface BibleTermSpec {
  term: string;
  definition: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const BIBLE_TERMS: BibleTermSpec[] = [
  { term: 'Sola Scriptura', definition: 'A Bíblia Sagrada como única regra infalível de fé, doutrina e prática cristã', book: '2 Timóteo', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Isaías 8:20; 2 Timóteo 3:16-17', difficulty: 'medio' },
  { term: 'Justificação pela Fé', definition: 'Ato gracioso de Deus declarando justo o pecador arrependido pelos méritos de Cristo', book: 'Romanos', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Romanos 3:24-28; 5:1', difficulty: 'medio' },
  { term: 'Santificação', definition: 'Processo contínuo de transformação do caráter à semelhança de Cristo pelo Espírito Santo ao longo da vida', book: '1 Tessalonicenses', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: '1 Tessalonicenses 4:3; 5:23; João 17:17', difficulty: 'medio' },
  { term: 'Glorificação', definition: 'Transformação final recebida pelos salvos na volta de Cristo com corpos incorruptíveis e imortais', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: '1 Coríntios 15:51-54; Filipenses 3:20-21', difficulty: 'dificil' },
  { term: 'Propiciatório', definition: 'Tampa de ouro maciço da Arca da Aliança com dois querubins onde o sangue era aspergido no Dia da Expiação', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 25:17-22; Romanos 3:25', difficulty: 'dificil' },
  { term: 'Urim e Tumim', definition: 'Duas pedras sagradas colocadas no peitoral do juízo do sumo sacerdote para consultar a vontade de Deus', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 28:30; Números 27:21', difficulty: 'dificil' },
  { term: 'Voto de Nazireado', definition: 'Consagração especial abstendo-se de vinho ou derivados da uva, de cortar o cabelo e de tocar em cadáveres', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Números 6:1-8; Juízes 13:5', difficulty: 'dificil' },
  { term: 'Ano do Jubileu', definition: 'Quinquagésimo ano em Israel em que terras ancestrais eram devolvidas e escravos hebreus libertados', book: 'Levítico', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Levítico 25:8-13', difficulty: 'dificil' },
  { term: 'Maranata', definition: 'Expressão aramaica registrada por Paulo que significa "O Senhor vem!" ou "Vem, Senhor!"', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', reference: '1 Coríntios 16:22; Apocalipse 22:20', difficulty: 'medio' },
  { term: 'Hosana', definition: 'Aclamação hebraica de súplica e louvor que significa "Salva-nos agora, rogamos!" cantada na entrada triunfal', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Salmos 118:25; Mateus 21:9', difficulty: 'dificil' },
  { term: 'Emanuel', definition: 'Nome profético atribuído ao Messias que significa "Deus conosco"', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Isaías 7:14; Mateus 1:23', difficulty: 'facil' },
  { term: 'Alfa e Ômega', definition: 'Primeira e última letras do alfabeto grego usadas para designar a eternidade e soberania de Deus e de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 1:8; 22:13', difficulty: 'facil' },
  { term: 'Armagedom', definition: 'Batalha espiritual final entre as forças do mal e Deus no fim do conflito cósmico antes da volta de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 16:14-16', difficulty: 'medio' },
  { term: 'Pentecostes', definition: 'Festa celebrada cinquenta dias após a Páscoa em que o Espírito Santo foi derramado sobre os discípulos em Jerusalém', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Levítico 23:15-16; Atos 2:1-4', difficulty: 'medio' },
  { term: 'Juízo Investigativo (Pré-Advento)', definition: 'Obra de juízo celestial iniciada em 1844 examinando os registros dos professos crentes antes do retorno de Jesus', book: 'Daniel', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Daniel 7:9-10; 8:14; Apocalipse 14:7', difficulty: 'dificil' },
  { term: 'Ebenezer', definition: 'Pedra memorial erguida por Samuel após a vitória sobre os filisteus significando "Até aqui nos ajudou o Senhor"', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 7:12', difficulty: 'dificil' },
  { term: 'Efrata', definition: 'Antigo nome associado à região de Belém de Judá citado na profecia messiânica de Miqueias', book: 'Miqueias', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Gênesis 35:19; Miqueias 5:2', difficulty: 'dificil' },
  { term: 'Aleluia', definition: 'Expressão hebraica de adoração que significa "Louvai ao Senhor"', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Salmos 150:1; Apocalipse 19:1-6', difficulty: 'facil' },
  { term: 'Aba, Pai', definition: 'Expressão aramaica de intimidade filial ensinada por Jesus e citada por Paulo para o crente adotado por Deus', book: 'Romanos', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Marcos 14:36; Romanos 8:15; Gálatas 4:6', difficulty: 'dificil' },
  { term: 'Festa dos Tabernáculos (Cabanas)', definition: 'Última festa anual de Israel celebrando a provisão divina no deserto e a colheita final', book: 'Levítico', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Levítico 23:33-43; João 7:2', difficulty: 'dificil' },
  { term: 'Festa das Primícias', definition: 'Oferta do primeiro molho da colheita de cevada simbolizando Cristo ressuscitado como as primícias dos que dormem', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Levítico 23:9-14; 1 Coríntios 15:20', difficulty: 'dificil' },
  { term: 'Ágape', definition: 'Termo grego usado no Novo Testamento para o amor abnegado, incondicional e sacrificial de Deus', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', reference: 'João 3:16; 1 Coríntios 13; 1 João 4:8', difficulty: 'facil' },
  { term: 'Pecado como transgressão da Lei', definition: 'Definição bíblica explícita encontrada em 1 João 3:4 ligando o pecado à violação da santa Lei de Deus', book: '1 João', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: '1 João 3:4; Romanos 7:7', difficulty: 'medio' },
  { term: 'Sacerdócio Real', definition: 'Título dado por Pedro à igreja inteira como povo escolhido para anunciar as virtudes de Cristo', book: '1 Pedro', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Êxodo 19:6; 1 Pedro 2:9', difficulty: 'dificil' },
  { term: 'Espírito de Profecia', definition: 'Testemunho de Jesus manifestado na igreja remanescente através do dom profético bíblico', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Apocalipse 12:17; 19:10', difficulty: 'medio' },
  { term: 'Chuva Serôdia', definition: 'Derramamento final e poderoso do Espírito Santo no tempo do fim para amadurecer a seara do evangelho antes da volta de Jesus', book: 'Joel', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Joel 2:23, 28; Tiago 5:7; Atos 3:19', difficulty: 'dificil' },
  { term: 'Tempo de Angústia de Jacó', definition: 'Período final de prova após o fechamento da porta da graça quando o povo fiel confia totalmente em Deus', book: 'Jeremias', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Jeremias 30:7; Daniel 12:1', difficulty: 'dificil' },
  { term: 'Marca da Besta', definition: 'Símbolo profético de submissão a um sistema religioso humano que exige adoração contrária aos mandamentos de Deus', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 13:16-17; 14:9-12', difficulty: 'medio' },
  { term: 'Novo Céu e Nova Terra', definition: 'Lar eterno recriado por Deus onde habita a justiça e não haverá mais morte nem dor', book: '2 Pedro', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Isaías 65:17; 2 Pedro 3:13; Apocalipse 21:1', difficulty: 'facil' },
  { term: 'Segunda Ressurreição', definition: 'Ressurreição de condenação ao fim dos mil anos antes do juízo executivo final no lago de fogo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'João 5:28-29; Apocalipse 20:5, 11-15', difficulty: 'dificil' },
  { term: 'Primeira Ressurreição', definition: 'Ressurreição para a vida eterna na gloriosa volta de Jesus, da qual participam os bem-aventurados e santos', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: '1 Tessalonicenses 4:16; Apocalipse 20:6', difficulty: 'medio' },
  { term: 'Cidadania Celestial', definition: 'Condição dos salvos descrita em Filipenses 3:20 que aguardam do céu o Salvador Jesus Cristo', book: 'Filipenses', testament: 'Novo Testamento', category: 'Epístolas', reference: 'Filipenses 3:20', difficulty: 'dificil' },
  { term: 'Corpo como Templo', definition: 'Ensino bíblico fundamentando o cuidado da saúde física e abstinência de substâncias nocivas para glória de Deus', book: '1 Coríntios', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: '1 Coríntios 6:19-20; 3:16-17', difficulty: 'facil' },
  { term: 'Batismo por Imersão', definition: 'Ato bíblico de mergulhar inteiramente na água simbolizando morte ao pecado e ressurreição com Cristo', book: 'Romanos', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Mateus 3:16; Romanos 6:3-5; Atos 8:38-39', difficulty: 'facil' },
  { term: 'Dízimo Sagrado', definition: 'Décima parte das rendas separada como santa ao Senhor para sustento da pregação do evangelho', book: 'Malaquias', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Levítico 27:30; Malaquias 3:8-10; Mateus 23:23', difficulty: 'facil' },
];

const EASY_OPENING_BOOKS = new Set([
  'Gênesis',
  'Êxodo',
  'Salmos',
  'Mateus',
  'João',
  'Apocalipse',
]);

const HARD_BOOKEND_BOOKS = new Set([
  'Rute',
  'Eclesiastes',
  'Malaquias',
  'Romanos',
  'Efésios',
  'Filipenses',
  'Hebreus',
]);

export function generateExtraBankQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  const openingPool = BOOK_BOOKENDS.map((b) => b.openingIdea);
  const closingPool = BOOK_BOOKENDS.map((b) => b.closingHope);
  const bookNamePool = BOOK_BOOKENDS.map((b) => b.name);

  for (const bk of BOOK_BOOKENDS) {
    const [o1, o2, o3] = pickDistractors(openingPool, bk.openingIdea, `open:${bk.name}`);
    const [c1, c2, c3] = pickDistractors(closingPool, bk.closingHope, `close:${bk.name}`);
    const [b1, b2, b3] = pickDistractors(bookNamePool, bk.name, `bname:${bk.name}`);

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
      difficulty: bk.name === 'Salmos' ? 'medio' : 'dificil',
      book: bk.name,
      testament: bk.testament,
      category: bk.category,
      reference: bk.notableVerseRef,
      explanation: `Esse encerramento pertence ao livro de ${bk.name} (${bk.notableVerseRef}).`,
    });
  }

  const mpTitles = MIRACLES_AND_PARABLES.map((m) => m.title);
  const mpDetails = MIRACLES_AND_PARABLES.map((m) => m.detail);
  const mpRefs = MIRACLES_AND_PARABLES.map((m) => m.reference);

  for (const mp of MIRACLES_AND_PARABLES) {
    const [mt1, mt2, mt3] = pickDistractors(mpTitles, mp.title, `mpt:${mp.title}`);
    const [md1, md2, md3] = pickDistractors(mpDetails, mp.detail, `mpd:${mp.title}`);
    const [mr1, mr2, mr3] = pickDistractors(mpRefs, mp.reference, `mpr:${mp.title}`);

    result.push({
      question: `Qual milagre ou parábola bíblica apresenta este ensino ou fato: "${mp.detail}"?`,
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
      question: `O que destaca especificamente "${mp.title}" nas Escrituras?`,
      options: [mp.detail, md1, md2, md3],
      correctIndex: 0,
      difficulty: mp.difficulty,
      book: mp.book,
      testament: mp.testament,
      category: mp.category,
      reference: mp.reference,
      explanation: `Em "${mp.title}" (${mp.reference}): ${mp.detail.toLowerCase()}.`,
    });

    result.push({
      question: `Em qual passagem bíblica está registrada "${mp.title}"?`,
      options: [mp.reference, mr1, mr2, mr3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: mp.book,
      testament: mp.testament,
      category: mp.category,
      reference: mp.reference,
      explanation: `"${mp.title}" encontra-se em ${mp.reference}.`,
    });
  }

  const termNames = BIBLE_TERMS.map((t) => t.term);
  const termDefs = BIBLE_TERMS.map((t) => t.definition);
  const termRefs = BIBLE_TERMS.map((t) => t.reference);

  for (const bt of BIBLE_TERMS) {
    const [tn1, tn2, tn3] = pickDistractors(termNames, bt.term, `btn:${bt.term}`);
    const [td1, td2, td3] = pickDistractors(termDefs, bt.definition, `btd:${bt.term}`);
    const [tr1, tr2, tr3] = pickDistractors(termRefs, bt.reference, `btr:${bt.term}`);

    result.push({
      question: `Na Bíblia e na teologia adventista, o que significa "${bt.term}"?`,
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
      difficulty: bt.difficulty,
      book: bt.book,
      testament: bt.testament,
      category: bt.category,
      reference: bt.reference,
      explanation: `Essa definição corresponde a "${bt.term}" (${bt.reference}).`,
    });

    result.push({
      question: `Qual referência bíblica fundamenta diretamente o termo ou conceito "${bt.term}"?`,
      options: [bt.reference, tr1, tr2, tr3],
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
