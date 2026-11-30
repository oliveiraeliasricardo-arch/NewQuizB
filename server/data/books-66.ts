import type { QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface BookSpec {
  order: number;
  name: string;
  testament: Testament;
  category: QuestionCategory;
  author: string;
  chapters: number;
  theme: string;
  keyFact: string;
  keyRef: string;
  difficultyAuthor: 'facil' | 'medio' | 'dificil';
}

const ALL_66_BOOKS: BookSpec[] = [
  { order: 1, name: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 50, theme: 'A criação do mundo, a queda, o dilúvio e os patriarcas Abraão, Isaque, Jacó e José', keyFact: 'Registra a criação em seis dias literais e a instituição do sábado no sétimo dia', keyRef: 'Gênesis 1–2', difficultyAuthor: 'facil' },
  { order: 2, name: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 40, theme: 'A libertação de Israel do Egito, os Dez Mandamentos no Sinai e o tabernáculo', keyFact: 'Contém o Decálogo escrito pelo dedo de Deus em tábuas de pedra', keyRef: 'Êxodo 20:1-17', difficultyAuthor: 'facil' },
  { order: 3, name: 'Levítico', testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 27, theme: 'Leis cerimoniais, o sacerdócio levítico, santidade e o Dia da Expiação', keyFact: 'Descreve em detalhes o ritual anual do Dia da Expiação no santuário', keyRef: 'Levítico 16', difficultyAuthor: 'medio' },
  { order: 4, name: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 36, theme: 'Os censos de Israel e os quarenta anos de peregrinação pelo deserto', keyFact: 'Relata o episódio da serpente de bronze levantada no deserto', keyRef: 'Números 21:8-9', difficultyAuthor: 'medio' },
  { order: 5, name: 'Deuteronômio', testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 34, theme: 'Os discursos finais de Moisés recapitulando a aliança e a Lei antes de Canaã', keyFact: 'Traz a oração conhecida como Shemá: "Ouve, Israel, o Senhor nosso Deus é o único Senhor"', keyRef: 'Deuteronômio 6:4-5', difficultyAuthor: 'medio' },
  { order: 6, name: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', author: 'Josué', chapters: 24, theme: 'A travessia do Jordão, a conquista de Jericó e a divisão da Terra Prometida', keyFact: 'Descreve a queda das muralhas de Jericó após sete dias de marcha', keyRef: 'Josué 6:20', difficultyAuthor: 'facil' },
  { order: 7, name: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel (tradição)', chapters: 21, theme: 'Ciclos de apostasia, opressão e libertação por juízes como Débora, Gideão e Sansão', keyFact: 'Relata a vitória de Gideão sobre os midianitas com apenas trezentos homens', keyRef: 'Juízes 7:7', difficultyAuthor: 'dificil' },
  { order: 8, name: 'Rute', testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel (tradição)', chapters: 4, theme: 'Fidelidade da moabita Rute a Noemi e seu resgate por Boaz na linhagem de Davi', keyFact: 'Apresenta Boaz como parente resgatador e bisavô do rei Davi', keyRef: 'Rute 4:13-22', difficultyAuthor: 'dificil' },
  { order: 9, name: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel, Natã e Gade', chapters: 31, theme: 'O ministério de Samuel, o reinado de Saul e a unção e juventude de Davi', keyFact: 'Narra o confronto entre o jovem Davi e o gigante filisteu Golias', keyRef: '1 Samuel 17', difficultyAuthor: 'dificil' },
  { order: 10, name: '2 Samuel', testament: 'Antigo Testamento', category: 'Históricos', author: 'Natã e Gade', chapters: 24, theme: 'O reinado completo de Davi em Hebrom e Jerusalém e a aliança davídica', keyFact: 'Registra a promessa divina de um trono eterno à descendência de Davi', keyRef: '2 Samuel 7:12-16', difficultyAuthor: 'dificil' },
  { order: 11, name: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', author: 'Jeremias (tradição)', chapters: 22, theme: 'A glória e sabedoria de Salomão, a divisão do reino e o profeta Elias', keyFact: 'Relata o desafio do profeta Elias contra os profetas de Baal no monte Carmelo', keyRef: '1 Reis 18', difficultyAuthor: 'dificil' },
  { order: 12, name: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', author: 'Jeremias (tradição)', chapters: 25, theme: 'O ministério de Eliseu, a queda de Samaria e o exílio babilônico de Judá', keyFact: 'Narra a ascensão de Elias ao céu em um redemoinho com carro de fogo', keyRef: '2 Reis 2:11', difficultyAuthor: 'dificil' },
  { order: 13, name: '1 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 29, theme: 'Genealogias desde Adão e os preparativos espirituais e litúrgicos de Davi para o templo', keyFact: 'Destaca o retorno da arca da aliança a Jerusalém e o serviço dos levitas', keyRef: '1 Crônicas 15–16', difficultyAuthor: 'dificil' },
  { order: 14, name: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 36, theme: 'A construção do templo por Salomão e a história dos reis de Judá até o decreto de Ciro', keyFact: 'Contém a promessa: "Se o meu povo, que se chama pelo meu nome, se humilhar e orar..."', keyRef: '2 Crônicas 7:14', difficultyAuthor: 'dificil' },
  { order: 15, name: 'Esdras', testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 10, theme: 'O retorno dos exilados da Babilônia, a reconstrução do templo e o reavivamento pela Lei', keyFact: 'Registra o decreto do rei persa Ciro permitindo a reconstrução do templo em Jerusalém', keyRef: 'Esdras 1:1-4', difficultyAuthor: 'facil' },
  { order: 16, name: 'Neemias', testament: 'Antigo Testamento', category: 'Históricos', author: 'Neemias', chapters: 13, theme: 'A reconstrução dos muros de Jerusalém em 52 dias e a reforma da guarda do sábado', keyFact: 'Descreve o fechamento das portas de Jerusalém antes do sábado para preservar o dia santo', keyRef: 'Neemias 13:15-22', difficultyAuthor: 'facil' },
  { order: 17, name: 'Ester', testament: 'Antigo Testamento', category: 'Históricos', author: 'Mardoqueu (tradição)', chapters: 10, theme: 'A providência divina salvando o povo judeu na Pérsia por meio da rainha Ester', keyFact: 'Livro do Antigo Testamento que não menciona explicitamente o nome de Deus, mas revela Sua providência', keyRef: 'Ester 4:14', difficultyAuthor: 'dificil' },
  { order: 18, name: 'Jó', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Moisés (tradição adventista)', chapters: 42, theme: 'O grande conflito, o sofrimento do justo e a soberania e justiça de Deus', keyFact: 'Apresenta a declaração de fé na ressurreição: "Eu sei que o meu Redentor vive"', keyRef: 'Jó 19:25', difficultyAuthor: 'dificil' },
  { order: 19, name: 'Salmos', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Davi e outros salmistas', chapters: 150, theme: 'O hinário inspirado de Israel com cânticos de louvor, súplica e profecias messiânicas', keyFact: 'É o livro com maior número de capítulos de toda a Bíblia Sagrada', keyRef: 'Salmos 23; 119', difficultyAuthor: 'facil' },
  { order: 20, name: 'Provérbios', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão (principalmente)', chapters: 31, theme: 'Sabedoria prática, ética diária e o temor do Senhor como princípio do conhecimento', keyFact: 'Ensina que "o temor do Senhor é o princípio da sabedoria"', keyRef: 'Provérbios 1:7; 9:10', difficultyAuthor: 'facil' },
  { order: 21, name: 'Eclesiastes', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão', chapters: 12, theme: 'A busca de sentido na vida e a conclusão de temer a Deus e guardar os Seus mandamentos', keyFact: 'Ensina que os mortos não têm consciência e que "tudo tem o seu tempo determinado"', keyRef: 'Eclesiastes 9:5; 12:13', difficultyAuthor: 'medio' },
  { order: 22, name: 'Cântico dos Cânticos', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão', chapters: 8, theme: 'Poema celebrando o amor conjugal puro e símbolo do amor de Cristo pela Sua igreja', keyFact: 'Cântico poético de oito capítulos conhecido também como Cantares de Salomão', keyRef: 'Cantares 8:6-7', difficultyAuthor: 'medio' },
  { order: 23, name: 'Isaías', testament: 'Antigo Testamento', category: 'Profetas', author: 'Isaías', chapters: 66, theme: 'Juízo, consolo messiânico, o Servo Sofredor, novos céus e nova terra', keyFact: 'Contém a profecia detalhada do Servo Sofredor ferido pelas nossas transgressões', keyRef: 'Isaías 53', difficultyAuthor: 'facil' },
  { order: 24, name: 'Jeremias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Jeremias', chapters: 52, theme: 'Chamados ao arrependimento antes da queda de Jerusalém e a promessa da Nova Aliança', keyFact: 'Profetizou os 70 anos de cativeiro babilônico e a Nova Aliança gravada no coração', keyRef: 'Jeremias 29:10; 31:31-33', difficultyAuthor: 'facil' },
  { order: 25, name: 'Lamentações', testament: 'Antigo Testamento', category: 'Profetas', author: 'Jeremias', chapters: 5, theme: 'Poemas acrósticos de pranto pela destruição de Jerusalém e esperança na misericórdia divina', keyFact: 'Declara que as misericórdias do Senhor se renovam a cada manhã', keyRef: 'Lamentações 3:22-23', difficultyAuthor: 'dificil' },
  { order: 26, name: 'Ezequiel', testament: 'Antigo Testamento', category: 'Profetas', author: 'Ezequiel', chapters: 48, theme: 'Visões da glória de Deus na Babilônia, o vale de ossos secos e a restauração espiritual', keyFact: 'Registra a visão do vale de ossos secos simbolizando a restauração de Israel', keyRef: 'Ezequiel 37', difficultyAuthor: 'facil' },
  { order: 27, name: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', author: 'Daniel', chapters: 12, theme: 'Fidelidade no exílio, impérios mundiais e profecias de tempo até o fim e o juízo', keyFact: 'Apresenta as profecias dos quatro reinos, das 70 semanas e das 2.300 tardes e manhãs', keyRef: 'Daniel 2; 7; 8:14; 9:24-27', difficultyAuthor: 'facil' },
  { order: 28, name: 'Oseias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Oseias', chapters: 14, theme: 'O amor fiel e redentor de Deus ilustrado pelo casamento do profeta com Gômer', keyFact: 'Contém a exortação divina: "Misericórdia quero, e não sacrifício"', keyRef: 'Oseias 6:6', difficultyAuthor: 'facil' },
  { order: 29, name: 'Joel', testament: 'Antigo Testamento', category: 'Profetas', author: 'Joel', chapters: 3, theme: 'A praga de gafanhotos, o Dia do Senhor e a promessa do derramamento do Espírito Santo', keyFact: 'Profecia citada por Pedro no Pentecostes sobre o derramamento do Espírito sobre toda carne', keyRef: 'Joel 2:28-32', difficultyAuthor: 'facil' },
  { order: 30, name: 'Amós', testament: 'Antigo Testamento', category: 'Profetas', author: 'Amós', chapters: 9, theme: 'Justiça social, retidão diante de Deus e denúncia da hipocrisia religiosa em Israel', keyFact: 'Proclama: "Antes, corra o juízo como as águas, e a justiça como ribeiro impetuoso"', keyRef: 'Amós 5:24', difficultyAuthor: 'facil' },
  { order: 31, name: 'Obadias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Obadias', chapters: 1, theme: 'Juízo sobre o orgulho de Edom e o triunfo final do reino do Senhor', keyFact: 'É o livro mais curto do Antigo Testamento, composto por apenas 1 capítulo', keyRef: 'Obadias 1', difficultyAuthor: 'facil' },
  { order: 32, name: 'Jonas', testament: 'Antigo Testamento', category: 'Profetas', author: 'Jonas', chapters: 4, theme: 'A fuga e restauração do profeta e o arrependimento surpreendente de Nínive', keyFact: 'Mostra a compaixão universal de Deus até por uma metrópole gentia arrependida', keyRef: 'Jonas 3–4', difficultyAuthor: 'facil' },
  { order: 33, name: 'Miqueias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Miqueias', chapters: 7, theme: 'Juízo contra a injustiça e a profecia do nascimento do Messias em Belém', keyFact: 'Prediz que de Belém Efrata sairia aquele que governaria Israel desde a eternidade', keyRef: 'Miqueias 5:2; 6:8', difficultyAuthor: 'facil' },
  { order: 34, name: 'Naum', testament: 'Antigo Testamento', category: 'Profetas', author: 'Naum', chapters: 3, theme: 'A sentença justa e queda definitiva de Nínive, capital da Assíria', keyFact: 'Anuncia a queda de Nínive cerca de um século após o reavivamento nos dias de Jonas', keyRef: 'Naum 1–3', difficultyAuthor: 'facil' },
  { order: 35, name: 'Habacuque', testament: 'Antigo Testamento', category: 'Profetas', author: 'Habacuque', chapters: 3, theme: 'O diálogo do profeta sobre o mal e a declaração de fé: "O justo viverá pela sua fé"', keyFact: 'Contém o texto-chave citado no Novo Testamento: "O justo pela sua fé viverá"', keyRef: 'Habacuque 2:4', difficultyAuthor: 'facil' },
  { order: 36, name: 'Sofonias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Sofonias', chapters: 3, theme: 'O grande Dia do Senhor e a promessa de um remanescente humilde e fiel', keyFact: 'Descreve um remanescente que não cometerá iniquidade nem falará mentira', keyRef: 'Sofonias 3:12-17', difficultyAuthor: 'facil' },
  { order: 37, name: 'Ageu', testament: 'Antigo Testamento', category: 'Profetas', author: 'Ageu', chapters: 2, theme: 'Chamado urgente para retomar a reconstrução do templo após o exílio', keyFact: 'Profetiza que a glória da segunda casa seria maior do que a da primeira', keyRef: 'Ageu 2:9', difficultyAuthor: 'facil' },
  { order: 38, name: 'Zacarias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Zacarias', chapters: 14, theme: 'Visões simbólicas de encorajamento e profecias sobre o Rei humilde e o Renovo', keyFact: 'Contém a célebre palavra: "Não por força nem por violência, mas pelo meu Espírito"', keyRef: 'Zacarias 4:6; 9:9', difficultyAuthor: 'facil' },
  { order: 39, name: 'Malaquias', testament: 'Antigo Testamento', category: 'Profetas', author: 'Malaquias', chapters: 4, theme: 'Fidelidade nos dízimos e ofertas, pureza da adoração e a vinda de Elias antes do Dia do Senhor', keyFact: 'Último livro do Antigo Testamento, exortando à fidelidade nos dízimos e na aliança', keyRef: 'Malaquias 3:8-10; 4:5', difficultyAuthor: 'facil' },
  { order: 40, name: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Mateus (Levi)', chapters: 28, theme: 'Jesus como o Messias prometido, o Sermão do Monte e a Grande Comissão', keyFact: 'Registra as Bem-Aventuranças, o Pai Nosso e a ordenança do batismo por imersão e missão mundial', keyRef: 'Mateus 5–7; 28:18-20', difficultyAuthor: 'facil' },
  { order: 41, name: 'Marcos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'João Marcos', chapters: 16, theme: 'Jesus como o Servo dinâmico de Deus em ação contínua e sacrifício redentor', keyFact: 'Evangelho mais breve e conciso, declarando Jesus como Senhor do sábado', keyRef: 'Marcos 2:27-28; 10:45', difficultyAuthor: 'facil' },
  { order: 42, name: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Lucas', chapters: 24, theme: 'Jesus como o Filho do Homem e Salvador compassivo de judeus e gentios', keyFact: 'Único evangelho com as parábolas do Bom Samaritano e do Filho Pródigo', keyRef: 'Lucas 10; 15', difficultyAuthor: 'facil' },
  { order: 43, name: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'João (apóstolo)', chapters: 21, theme: 'A divindade eterna de Cristo, os sete sinais e os discursos "Eu Sou"', keyFact: 'Inicia com "No princípio era o Verbo" e registra João 3:16 e a promessa da volta de Cristo em João 14', keyRef: 'João 1:1; 3:16; 14:1-3', difficultyAuthor: 'facil' },
  { order: 44, name: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Lucas', chapters: 28, theme: 'O derramamento do Espírito no Pentecostes e a expansão da igreja até Roma', keyFact: 'Continuação do Evangelho de Lucas narrando o ministério de Pedro e as viagens de Paulo', keyRef: 'Atos 1:8; 2:1-4', difficultyAuthor: 'medio' },
  { order: 45, name: 'Romanos', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 16, theme: 'A justificação pela fé, o poder do evangelho e a vitória sobre o pecado em Cristo', keyFact: 'Exposição sistemática da salvação pela graça mediante a fé que confirma a santa Lei de Deus', keyRef: 'Romanos 1:16-17; 3:28-31', difficultyAuthor: 'medio' },
  { order: 46, name: '1 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 16, theme: 'Unidade da igreja, pureza moral, dons espirituais, amor ágape e ressurreição', keyFact: 'Ensina que o corpo é templo do Espírito Santo e dedica o capítulo 13 ao amor cristão', keyRef: '1 Coríntios 6:19; 13; 15', difficultyAuthor: 'medio' },
  { order: 47, name: '2 Coríntios', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 13, theme: 'O ministério da reconciliação, o poder de Cristo na fraqueza e a generosidade cristã', keyFact: 'Declara: "Se alguém está em Cristo, nova criatura é" e "A minha graça te basta"', keyRef: '2 Coríntios 5:17; 12:9', difficultyAuthor: 'medio' },
  { order: 48, name: 'Gálatas', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'Liberdade em Cristo pela fé, não por obras meritórias da lei, e o fruto do Espírito', keyFact: 'Enumera as nove virtudes que compõem o fruto do Espírito', keyRef: 'Gálatas 5:22-23', difficultyAuthor: 'medio' },
  { order: 49, name: 'Efésios', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'A unidade da igreja como corpo de Cristo, salvação pela graça e armadura de Deus', keyFact: 'Apresenta a descrição completa da armadura espiritual do cristão', keyRef: 'Efésios 2:8-10; 6:10-18', difficultyAuthor: 'medio' },
  { order: 50, name: 'Filipenses', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'Alegria inabalável em Cristo mesmo na prisão e o hino da humilhação de Jesus', keyFact: 'Contém a declaração: "Tudo posso naquele que me fortalece"', keyRef: 'Filipenses 2:5-11; 4:13', difficultyAuthor: 'medio' },
  { order: 51, name: 'Colossenses', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'A supremacia absoluta de Cristo como Criador, Cabeça da igreja e plenitude de Deus', keyFact: 'Adverte contra tradições humanas e afirma que em Cristo habita corporalmente toda a plenitude da divindade', keyRef: 'Colossenses 1:15-18; 2:9', difficultyAuthor: 'dificil' },
  { order: 52, name: '1 Tessalonicenses', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 5, theme: 'Santidade, vigilância e esperança consoladora na segunda vinda visível de Cristo', keyFact: 'Descreve o retorno literal e audível de Jesus com a ressurreição dos justos mortos', keyRef: '1 Tessalonicenses 4:16-17', difficultyAuthor: 'dificil' },
  { order: 53, name: '2 Tessalonicenses', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 3, theme: 'Esclarecimentos proféticos sobre o homem do pecado antes da vinda de Cristo', keyFact: 'Adverte sobre a grande apostasia e o mistério da iniquidade antes do retorno do Senhor', keyRef: '2 Tessalonicenses 2:3-8', difficultyAuthor: 'dificil' },
  { order: 54, name: '1 Timóteo', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'Organização da igreja, requisitos para anciãos e diáconos e sã doutrina', keyFact: 'Afirma que "há um só Deus e um só Mediador entre Deus e os homens, Jesus Cristo homem"', keyRef: '1 Timóteo 2:5; 3:1-13', difficultyAuthor: 'dificil' },
  { order: 55, name: '2 Timóteo', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'Última carta de Paulo exaltando a inspiração das Escrituras e a perseverança na fé', keyFact: 'Declara: "Toda a Escritura é divinamente inspirada" e "Combati o bom combate"', keyRef: '2 Timóteo 3:16; 4:7', difficultyAuthor: 'dificil' },
  { order: 56, name: 'Tito', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 3, theme: 'Ordem congregacional em Creta, piedade prática e a bendita esperança', keyFact: 'Chama a gloriosa vinda de nosso grande Deus e Salvador Jesus Cristo de "bendita esperança"', keyRef: 'Tito 2:11-14', difficultyAuthor: 'dificil' },
  { order: 57, name: 'Filemom', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 1, theme: 'Apelo fraterno pela reconciliação e acolhida cristã do escravo fugitivo Onésimo', keyFact: 'Menor epístola de Paulo, com apenas 1 capítulo, intercedendo por Onésimo como irmão amado', keyRef: 'Filemom 1:10-16', difficultyAuthor: 'dificil' },
  { order: 58, name: 'Hebreus', testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo (tradição adventista)', chapters: 13, theme: 'A superioridade de Cristo como Sumo Sacerdote no santuário celestial e os heróis da fé', keyFact: 'Ensina que Cristo ministra no verdadeiro santuário celestial erguido pelo Senhor e que resta um repouso sabático', keyRef: 'Hebreus 4:9; 8:1-2; 11', difficultyAuthor: 'dificil' },
  { order: 59, name: 'Tiago', testament: 'Novo Testamento', category: 'Epístolas', author: 'Tiago (irmão do Senhor)', chapters: 5, theme: 'Fé viva demonstrada por obras de obediência, domínio da língua e oração fervorosa', keyFact: 'Ensina que "a fé sem obras é morta" e enfatiza a guarda integral da lei da liberdade', keyRef: 'Tiago 2:10-26', difficultyAuthor: 'facil' },
  { order: 60, name: '1 Pedro', testament: 'Novo Testamento', category: 'Epístolas', author: 'Pedro', chapters: 5, theme: 'Esperança viva na provação e a igreja como sacerdócio real e nação santa', keyFact: 'Chama os salvos de "geração eleita, sacerdócio real, nação santa, povo adquirido"', keyRef: '1 Pedro 2:9', difficultyAuthor: 'facil' },
  { order: 61, name: '2 Pedro', testament: 'Novo Testamento', category: 'Epístolas', author: 'Pedro', chapters: 3, theme: 'Crescimento na graça, firmeza da palavra profética e os novos céus e nova terra', keyFact: 'Explica que para o Senhor um dia é como mil anos e que Ele não retarda Sua promessa', keyRef: '2 Pedro 1:19-21; 3:8-13', difficultyAuthor: 'facil' },
  { order: 62, name: '1 João', testament: 'Novo Testamento', category: 'Epístolas', author: 'João (apóstolo)', chapters: 5, theme: 'Deus é luz e amor, confissão dos pecados e obediência aos Seus mandamentos', keyFact: 'Define que "pecado é a transgressão da lei" e que "Deus é amor"', keyRef: '1 João 1:9; 3:4; 4:8', difficultyAuthor: 'facil' },
  { order: 63, name: '2 João', testament: 'Novo Testamento', category: 'Epístolas', author: 'João (apóstolo)', chapters: 1, theme: 'Andar na verdade e no amor e vigilância contra mestres que negam a encarnação de Cristo', keyFact: 'Segunda menor carta do Novo Testamento, com apenas 1 capítulo dirigido à senhora eleita', keyRef: '2 João 1:4-9', difficultyAuthor: 'facil' },
  { order: 64, name: '3 João', testament: 'Novo Testamento', category: 'Epístolas', author: 'João (apóstolo)', chapters: 1, theme: 'Hospitalidade cristã elogiada em Gaio e advertência contra a soberba de Diótrefes', keyFact: 'Carta pessoal de 1 capítulo endereçada ao fiel cooperador Gaio', keyRef: '3 João 1:5-11', difficultyAuthor: 'facil' },
  { order: 65, name: 'Judas', testament: 'Novo Testamento', category: 'Epístolas', author: 'Judas (irmão de Tiago)', chapters: 1, theme: 'Batalhar pela fé entregue aos santos uma vez por todas e resistência à apostasia', keyFact: 'Menciona a disputa do arcanjo Miguel com o diabo pelo corpo de Moisés', keyRef: 'Judas 1:3, 9, 24', difficultyAuthor: 'facil' },
  { order: 66, name: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', author: 'João (apóstolo)', chapters: 22, theme: 'A revelação de Jesus Cristo, as sete igrejas, o remanescente, as três mensagens angélicas e a Nova Jerusalém', keyFact: 'Retrata o povo remanescente que guarda os mandamentos de Deus e tem a fé de Jesus', keyRef: 'Apocalipse 12:17; 14:6-12; 21–22', difficultyAuthor: 'medio' },
];

const ALL_NAMES = ALL_66_BOOKS.map((b) => b.name);
const ALL_THEMES = ALL_66_BOOKS.map((b) => b.theme);
const ALL_AUTHORS = Array.from(new Set(ALL_66_BOOKS.map((b) => b.author)));
const ALL_CATEGORIES: QuestionCategory[] = [
  'Pentateuco',
  'Históricos',
  'Poéticos & Sabedoria',
  'Profetas',
  'Evangelhos & Atos',
  'Epístolas',
  'Apocalipse & Profecia',
];

const MAJOR_EASY_BOOKS = new Set([
  'Gênesis',
  'Êxodo',
  'Salmos',
  'Provérbios',
  'Daniel',
  'Jonas',
  'Mateus',
  'Marcos',
  'Lucas',
  'João',
  'Apocalipse',
]);

const HARD_MINOR_BOOKS = new Set([
  'Levítico',
  'Números',
  '1 Crônicas',
  '2 Crônicas',
  'Cântico dos Cânticos',
  'Lamentações',
  'Oseias',
  'Joel',
  'Amós',
  'Obadias',
  'Miqueias',
  'Naum',
  'Habacuque',
  'Sofonias',
  'Ageu',
  'Zacarias',
  'Colossenses',
  '2 Tessalonicenses',
  'Tito',
  'Filemom',
  '2 Pedro',
  '2 João',
  '3 João',
  'Judas',
]);

const HARD_DIVISION_BOOKS = new Set([
  '1 Reis',
  '2 Reis',
  '1 Crônicas',
  '2 Crônicas',
  'Esdras',
  'Neemias',
  'Eclesiastes',
  'Cântico dos Cânticos',
  'Lamentações',
  'Ezequiel',
  'Oseias',
  'Joel',
  'Amós',
  'Obadias',
  'Miqueias',
  'Naum',
  'Habacuque',
  'Sofonias',
  'Ageu',
  'Zacarias',
  'Malaquias',
  'Colossenses',
  '1 Tessalonicenses',
  '2 Tessalonicenses',
  '1 Timóteo',
  '2 Timóteo',
  'Tito',
  'Filemom',
  '2 Pedro',
  '2 João',
  '3 João',
  'Judas',
]);

const WELL_KNOWN_CHAPTER_COUNTS = new Set([
  'Gênesis',
  'Salmos',
  'Obadias',
  'Filemom',
  '2 João',
  '3 João',
  'Judas',
  'Apocalipse',
]);

export function generate66BooksQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (let idx = 0; idx < ALL_66_BOOKS.length; idx++) {
    const b = ALL_66_BOOKS[idx];
    const [d1, d2, d3] = pickDistractors(ALL_NAMES, b.name, `book:${b.name}`);
    const [t1, t2, t3] = pickDistractors(ALL_THEMES, b.theme, `theme:${b.name}`);
    const [a1, a2, a3] = pickDistractors(ALL_AUTHORS, b.author, `author:${b.name}`);
    const [c1, c2, c3] = pickDistractors(ALL_CATEGORIES, b.category, `cat:${b.name}`);

    const themeDiff = MAJOR_EASY_BOOKS.has(b.name)
      ? 'facil'
      : HARD_MINOR_BOOKS.has(b.name)
      ? 'dificil'
      : 'medio';

    // Q1: Tema central do livro -> identifica o livro
    result.push({
      question: `Qual livro bíblico trata centralmente de: "${b.theme}"?`,
      options: [b.name, d1, d2, d3],
      correctIndex: 0,
      difficulty: themeDiff,
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyRef,
      explanation: `O livro de ${b.name} (${b.testament}) tem como foco central: ${b.theme.toLowerCase()}.`,
    });

    // Q2: Fato marcante -> identifica o livro
    result.push({
      question: `Em qual livro da Bíblia Sagrada encontramos este destaque: "${b.keyFact}"?`,
      options: [b.name, d2, d3, d1],
      correctIndex: 0,
      difficulty: MAJOR_EASY_BOOKS.has(b.name)
        ? 'facil'
        : HARD_MINOR_BOOKS.has(b.name)
        ? 'dificil'
        : 'medio',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyRef,
      explanation: `Esse registro aparece em ${b.name} (${b.keyRef}).`,
    });

    // Q3: Autor / escritor humano tradicionalmente reconhecido
    result.push({
      question: `Quem foi o escritor humano tradicionalmente associado ao livro de ${b.name}?`,
      options: [b.author, a1, a2, a3],
      correctIndex: 0,
      difficulty: b.difficultyAuthor,
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: `${b.name} 1`,
      explanation: `Segundo a tradição bíblica e a compreensão adventista histórica, o livro de ${b.name} é associado a ${b.author}.`,
    });

    // Q4: Quantidade de capítulos
    const chDistractors = pickDistractors(
      [
        String(Math.max(1, b.chapters + 2)),
        String(Math.max(1, b.chapters + 5)),
        String(Math.max(1, b.chapters - 2 === b.chapters ? b.chapters + 3 : Math.max(1, b.chapters - 2))),
        String(b.chapters + 8),
        String(Math.max(1, b.chapters - 4)),
      ],
      String(b.chapters),
      `ch:${b.name}`
    );
    result.push({
      question: `Quantos capítulos compõem o livro bíblico de ${b.name}?`,
      options: [
        `${b.chapters} ${b.chapters === 1 ? 'capítulo' : 'capítulos'}`,
        `${chDistractors[0]} ${Number(chDistractors[0]) === 1 ? 'capítulo' : 'capítulos'}`,
        `${chDistractors[1]} ${Number(chDistractors[1]) === 1 ? 'capítulo' : 'capítulos'}`,
        `${chDistractors[2]} ${Number(chDistractors[2]) === 1 ? 'capítulo' : 'capítulos'}`,
      ],
      correctIndex: 0,
      difficulty: WELL_KNOWN_CHAPTER_COUNTS.has(b.name) ? 'medio' : 'dificil',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: `${b.name} 1–${b.chapters}`,
      explanation: `O livro de ${b.name} possui exatamente ${b.chapters} ${
        b.chapters === 1 ? 'capítulo' : 'capítulos'
      } no cânon bíblico.`,
    });

    // Q5: Categoria canônica
    result.push({
      question: `Em qual divisão literária do cânon bíblico o livro de ${b.name} está classificado?`,
      options: [b.category, c1, c2, c3],
      correctIndex: 0,
      difficulty:
        b.order <= 2 || (b.order >= 40 && b.order <= 43) || b.order === 19 || b.order === 66
          ? 'facil'
          : HARD_DIVISION_BOOKS.has(b.name)
          ? 'dificil'
          : 'medio',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyRef,
      explanation: `${b.name} pertence à divisão "${b.category}" do ${b.testament} e aborda: ${b.theme.toLowerCase()}.`,
    });

    // Q6: Ordem canônica na Bíblia Sagrada
    const isEasyOrder =
      b.order <= 3 || (b.order >= 40 && b.order <= 43) || b.order >= 65;
    const isHardOrder =
      (b.order >= 7 && b.order <= 17) || (b.order >= 21 && b.order <= 38) || (b.order >= 48 && b.order <= 64);

    if (idx < ALL_66_BOOKS.length - 1) {
      const nextBook = ALL_66_BOOKS[idx + 1];
      const [nd1, nd2, nd3] = pickDistractors(
        ALL_NAMES.filter((n) => n !== b.name && n !== nextBook.name),
        nextBook.name,
        `next:${b.name}`
      );
      result.push({
        question: `Na ordem canônica da Bíblia, qual livro vem imediatamente após ${b.name}?`,
        options: [nextBook.name, nd1, nd2, nd3],
        correctIndex: 0,
        difficulty: isEasyOrder ? 'facil' : isHardOrder ? 'dificil' : 'medio',
        book: b.name,
        testament: nextBook.testament,
        category: nextBook.category,
        reference: `${b.name} → ${nextBook.name}`,
        explanation: `Na sequência dos 66 livros bíblicos, ${b.name} (livro ${b.order}) é seguido por ${nextBook.name} (livro ${nextBook.order}).`,
      });
    } else {
      result.push({
        question: `Qual é o livro que precede imediatamente ${b.name} na ordem canônica da Bíblia?`,
        options: [ALL_66_BOOKS[idx - 1].name, d1, d2, d3],
        correctIndex: 0,
        difficulty: 'medio',
        book: b.name,
        testament: b.testament,
        category: b.category,
        reference: `${ALL_66_BOOKS[idx - 1].name} → ${b.name}`,
        explanation: `Antes de ${b.name} (66º livro) encontra-se a epístola de ${ALL_66_BOOKS[idx - 1].name} (65º livro).`,
      });
    }

    // Extra thematic identification for select books
    if (b.order % 3 === 0) {
      result.push({
        question: `Qual das descrições resume melhor a mensagem do livro de ${b.name}?`,
        options: [b.theme, t1, t2, t3],
        correctIndex: 0,
        difficulty: themeDiff,
        book: b.name,
        testament: b.testament,
        category: b.category,
        reference: b.keyRef,
        explanation: `A mensagem central de ${b.name} é: ${b.theme.toLowerCase()}.`,
      });
    }
  }

  return result;
}
