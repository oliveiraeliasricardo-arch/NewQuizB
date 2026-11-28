import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import type { RawQuestionInput } from './question-helper.ts';

interface BookMeta {
  name: string;
  order: number;
  testament: Testament;
  category: QuestionCategory;
  author: string;
  chapters: number;
  theme: string;
  keyVerse: string;
  keyEvent: string;
  difficulty: Difficulty;
}

export const BIBLE_BOOKS_66: BookMeta[] = [
  { name: 'Gênesis', order: 1, testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 50, theme: 'A criação do mundo, a queda humana, o dilúvio e a aliança com os patriarcas', keyVerse: 'Gênesis 1:1; 3:15', keyEvent: 'A Criação em seis dias literais e o descanso no sétimo dia (sábado)', difficulty: 'facil' },
  { name: 'Êxodo', order: 2, testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 40, theme: 'A libertação de Israel do Egito, a entrega dos Dez Mandamentos no Sinai e o tabernáculo', keyVerse: 'Êxodo 20:1-17', keyEvent: 'A travessia do Mar Vermelho e a promulgação do Decálogo', difficulty: 'facil' },
  { name: 'Levítico', order: 3, testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 27, theme: 'A santidade de Deus, o sistema sacrificial do santuário e o Dia da Expiação', keyVerse: 'Levítico 16:30; 19:2', keyEvent: 'O ritual anual da purificação do santuário no décimo dia do sétimo mês', difficulty: 'medio' },
  { name: 'Números', order: 4, testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 36, theme: 'Os censos do povo e a peregrinação de quarenta anos de Israel pelo deserto', keyVerse: 'Números 14:34', keyEvent: 'O envio dos doze espias a Canaã e a serpente de bronze levantada no deserto', difficulty: 'medio' },
  { name: 'Deuteronômio', order: 5, testament: 'Antigo Testamento', category: 'Pentateuco', author: 'Moisés', chapters: 34, theme: 'A recapitulação da Lei e da aliança antes da entrada em Canaã', keyVerse: 'Deuteronômio 6:4-5', keyEvent: 'Os discursos finais de Moisés nas campinas de Moabe e sua morte no Monte Nebo', difficulty: 'medio' },
  { name: 'Josué', order: 6, testament: 'Antigo Testamento', category: 'Históricos', author: 'Josué', chapters: 24, theme: 'A conquista e repartição da Terra Prometida sob a liderança de Josué', keyVerse: 'Josué 1:8-9; 24:15', keyEvent: 'A travessia do Jordão a seco e a queda dos muros de Jericó', difficulty: 'facil' },
  { name: 'Juízes', order: 7, testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel (tradição judaica)', chapters: 21, theme: 'Os ciclos de apostasia, opressão, clamor e livramento através de juízes levantados por Deus', keyVerse: 'Juízes 21:25', keyEvent: 'Os feitos de Débora, Gideão, Jefté e Sansão', difficulty: 'facil' },
  { name: 'Rute', order: 8, testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel (tradição judaica)', chapters: 4, theme: 'Fidelidade, redenção familiar e inclusão dos gentios na linhagem messiânica de Davi', keyVerse: 'Rute 1:16', keyEvent: 'O resgate de Rute e Noemi por Boaz em Belém de Judá', difficulty: 'facil' },
  { name: '1 Samuel', order: 9, testament: 'Antigo Testamento', category: 'Históricos', author: 'Samuel, Natã e Gade', chapters: 31, theme: 'A transição da teocracia dos juízes para a monarquia com Saul e a unção de Davi', keyVerse: '1 Samuel 15:22; 16:7', keyEvent: 'A vitória do jovem Davi sobre o gigante filisteu Golias', difficulty: 'facil' },
  { name: '2 Samuel', order: 10, testament: 'Antigo Testamento', category: 'Históricos', author: 'Natã e Gade', chapters: 24, theme: 'O reinado de Davi sobre todo o Israel, a aliança davídica e as consequências do pecado', keyVerse: '2 Samuel 7:12-16', keyEvent: 'A conquista de Jerusalém e a promessa do trono eterno ao descendente de Davi', difficulty: 'medio' },
  { name: '1 Reis', order: 11, testament: 'Antigo Testamento', category: 'Históricos', author: 'Jeremias (tradição)', chapters: 22, theme: 'A glória de Salomão, a divisão do reino em Israel e Judá e o ministério de Elias', keyVerse: '1 Reis 18:21', keyEvent: 'A dedicação do templo de Salomão e o desafio de Elias no Monte Carmelo', difficulty: 'medio' },
  { name: '2 Reis', order: 12, testament: 'Antigo Testamento', category: 'Históricos', author: 'Jeremias (tradição)', chapters: 25, theme: 'O ministério de Eliseu e a queda de Israel (Assíria) e Judá (Babilônia) por idolatria', keyVerse: '2 Reis 2:9-11', keyEvent: 'A trasladação de Elias em carro de fogo e as reformas de Ezequias e Josias', difficulty: 'medio' },
  { name: '1 Crônicas', order: 13, testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 29, theme: 'Genealogias desde Adão e o foco espiritual e litúrgico do reinado de Davi', keyVerse: '1 Crônicas 29:11-12', keyEvent: 'O transporte da arca para Jerusalém e os preparativos para a construção do templo', difficulty: 'dificil' },
  { name: '2 Crônicas', order: 14, testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 36, theme: 'A história dos reis de Judá com destaque para o templo, reavivamentos e fidelidade a Deus', keyVerse: '2 Crônicas 7:14', keyEvent: 'A oração de Josafá e o decreto final de Ciro autorizando o retorno do exílio', difficulty: 'dificil' },
  { name: 'Esdras', order: 15, testament: 'Antigo Testamento', category: 'Históricos', author: 'Esdras', chapters: 10, theme: 'O retorno dos exilados da Babilônia, reconstrução do templo e reforma na Lei', keyVerse: 'Esdras 7:10', keyEvent: 'A expedição de Esdras com o decreto de Artaxerxes em 457 a.C.', difficulty: 'medio' },
  { name: 'Neemias', order: 16, testament: 'Antigo Testamento', category: 'Históricos', author: 'Neemias', chapters: 13, theme: 'A reconstrução dos muros de Jerusalém e a restauração da guarda do sábado', keyVerse: 'Neemias 8:10; 13:15-22', keyEvent: 'A edificação das muralhas em 52 dias e a leitura pública da Lei por Esdras', difficulty: 'facil' },
  { name: 'Ester', order: 17, testament: 'Antigo Testamento', category: 'Históricos', author: 'Mardoqueu (tradição)', chapters: 10, theme: 'A providência oculta de Deus livrando o povo judeu no Império Persa', keyVerse: 'Ester 4:14', keyEvent: 'O livramento da conspiração de Hamã e a instituição da festa de Purim', difficulty: 'facil' },
  { name: 'Jó', order: 18, testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Moisés (tradição)', chapters: 42, theme: 'O grande conflito cósmico por trás do sofrimento humano e a confiança no Redentor vivo', keyVerse: 'Jó 19:25', keyEvent: 'O diálogo celestial entre Deus e Satanás e a restauração em dobro de Jó', difficulty: 'facil' },
  { name: 'Salmos', order: 19, testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Davi, Asafe, filhos de Corá e outros', chapters: 150, theme: 'O hinário e livro de orações de Israel celebrando o Criador, o Messias e a Lei', keyVerse: 'Salmos 23:1; 119:105', keyEvent: 'Cânticos de louvor, lamento, arrependimento e profecias messiânicas', difficulty: 'facil' },
  { name: 'Provérbios', order: 20, testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão, Agur e Lemuel', chapters: 31, theme: 'Sabedoria prática baseada no temor do Senhor para a vida cotidiana', keyVerse: 'Provérbios 1:7; 3:5-6', keyEvent: 'O contraste entre o caminho dos sábios e dos insensatos e o elogio da mulher virtuosa', difficulty: 'facil' },
  { name: 'Eclesiastes', order: 21, testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão', chapters: 12, theme: 'A vaidade da vida sem Deus e o dever supremo de temer a Deus e guardar Seus mandamentos', keyVerse: 'Eclesiastes 9:5; 12:13', keyEvent: 'A reflexão sobre a brevidade da vida, o estado inconsciente dos mortos e o juízo final', difficulty: 'medio' },
  { name: 'Cantares de Salomão', order: 22, testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', author: 'Salomão', chapters: 8, theme: 'A beleza pura do amor conjugal instituído por Deus e símbolo do amor de Cristo pela igreja', keyVerse: 'Cantares 8:6-7', keyEvent: 'O diálogo poético entre o amado e a sulamita', difficulty: 'dificil' },
  { name: 'Isaías', order: 23, testament: 'Antigo Testamento', category: 'Profetas', author: 'Isaías', chapters: 66, theme: 'Juízo, consolo messiânico, o Servo Sofredor, a guarda do sábado e os novos céus e nova terra', keyVerse: 'Isaías 53:5; 58:13; 66:22-23', keyEvent: 'A visão do trono santo e a profecia explícita da cruz e da restauração final', difficulty: 'facil' },
  { name: 'Jeremias', order: 24, testament: 'Antigo Testamento', category: 'Profetas', author: 'Jeremias', chapters: 52, theme: 'O chamado ao arrependimento antes da queda de Jerusalém e a promessa da Nova Aliança', keyVerse: 'Jeremias 29:11; 31:31-33', keyEvent: 'A profecia dos 70 anos de cativeiro babilônico e a Lei escrita no coração', difficulty: 'medio' },
  { name: 'Lamentações', order: 25, testament: 'Antigo Testamento', category: 'Profetas', author: 'Jeremias', chapters: 5, theme: 'Cânticos fúnebres pela destruição de Jerusalém combinados com esperança nas misericórdias do Senhor', keyVerse: 'Lamentações 3:22-23', keyEvent: 'Cinco poemas acrósticos proclamando que as misericórdias de Deus se renovam cada manhã', difficulty: 'dificil' },
  { name: 'Ezequiel', order: 26, testament: 'Antigo Testamento', category: 'Profetas', author: 'Ezequiel', chapters: 48, theme: 'A glória do Senhor entre os exilados, responsabilidade individual, o sábado como sinal e o vale de ossos secos', keyVerse: 'Ezequiel 20:12; 37:4-5', keyEvent: 'A visão dos querubins e rodas e a ressurreição simbólica do vale de ossos secos', difficulty: 'medio' },
  { name: 'Daniel', order: 27, testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', author: 'Daniel', chapters: 12, theme: 'A soberania de Deus sobre os impérios mundiais e as profecias apocalípticas até o tempo do fim', keyVerse: 'Daniel 2:44; 8:14', keyEvent: 'A estátua de metais, a cova dos leões, as 70 semanas e as 2.300 tardes e manhãs', difficulty: 'facil' },
  { name: 'Oséias', order: 28, testament: 'Antigo Testamento', category: 'Profetas', author: 'Oséias', chapters: 14, theme: 'O amor fiel e redentor de Deus diante da infidelidade espiritual de Israel', keyVerse: 'Oséias 6:6', keyEvent: 'O casamento simbólico do profeta com Gômer ilustrando a graça perseverante de Deus', difficulty: 'medio' },
  { name: 'Joel', order: 29, testament: 'Antigo Testamento', category: 'Profetas', author: 'Joel', chapters: 3, theme: 'A praga de gafanhotos como chamado ao arrependimento e o derramamento do Espírito Santo', keyVerse: 'Joel 2:28-29', keyEvent: 'A promessa da chuva temporã e da chuva serôdia sobre toda a carne', difficulty: 'medio' },
  { name: 'Amós', order: 30, testament: 'Antigo Testamento', category: 'Profetas', author: 'Amós', chapters: 9, theme: 'Justiça social, retidão moral e denúncia da religiosidade vazia no Reino do Norte', keyVerse: 'Amós 3:7; 5:24', keyEvent: 'A declaração de que o Senhor nada faz sem revelar Seu segredo aos Seus servos os profetas', difficulty: 'medio' },
  { name: 'Obadias', order: 31, testament: 'Antigo Testamento', category: 'Profetas', author: 'Obadias', chapters: 1, theme: 'O juízo divino contra o orgulho de Edom e a vitória final do reino do Senhor', keyVerse: 'Obadias 1:15-16', keyEvent: 'O livro mais curto do Antigo Testamento anunciando o Dia do Senhor sobre as nações', difficulty: 'dificil' },
  { name: 'Jonas', order: 32, testament: 'Antigo Testamento', category: 'Profetas', author: 'Jonas', chapters: 4, theme: 'A compaixão missionária de Deus alcançando até mesmo a cidade gentia de Nínive', keyVerse: 'Jonas 2:9; 4:11', keyEvent: 'Três dias no ventre do grande peixe e o arrependimento completo de Nínive', difficulty: 'facil' },
  { name: 'Miqueias', order: 33, testament: 'Antigo Testamento', category: 'Profetas', author: 'Miqueias', chapters: 7, theme: 'Denúncia da opressão, o nascimento do Messias em Belém e o perdão que lança os pecados no mar', keyVerse: 'Miqueias 5:2; 6:8', keyEvent: 'A definição do que o Senhor requer: praticar a justiça, amar a misericórdia e andar humildemente', difficulty: 'medio' },
  { name: 'Naum', order: 34, testament: 'Antigo Testamento', category: 'Profetas', author: 'Naum', chapters: 3, theme: 'A queda definitiva de Nínive e a garantia de que a aflição não se levantará duas vezes', keyVerse: 'Naum 1:7, 9', keyEvent: 'O anúncio do fim do império assírio após o retorno à crueldade e idolatria', difficulty: 'dificil' },
  { name: 'Habacuque', order: 35, testament: 'Antigo Testamento', category: 'Profetas', author: 'Habacuque', chapters: 3, theme: 'A fé inabalável em Deus mesmo quando os maus parecem prosperar temporariamente', keyVerse: 'Habacuque 2:4; 3:17-18', keyEvent: 'A proclamação "o justo viverá pela sua fé" e o hino de alegria ainda que a figueira não floresça', difficulty: 'medio' },
  { name: 'Sofonias', order: 36, testament: 'Antigo Testamento', category: 'Profetas', author: 'Sofonias', chapters: 3, theme: 'O grande Dia do Senhor e a promessa de um remanescente humilde e purificado', keyVerse: 'Sofonias 2:3; 3:17', keyEvent: 'O retrato do Senhor regozijando-se com cânticos sobre o Seu povo redimido', difficulty: 'dificil' },
  { name: 'Ageu', order: 37, testament: 'Antigo Testamento', category: 'Profetas', author: 'Ageu', chapters: 2, theme: 'O estímulo para priorizar a reconstrução do templo pós-exílio em Jerusalém', keyVerse: 'Ageu 2:7-9', keyEvent: 'A promessa de que a glória da segunda casa seria maior pelo ingresso do Desejado de todas as nações', difficulty: 'dificil' },
  { name: 'Zacarias', order: 38, testament: 'Antigo Testamento', category: 'Profetas', author: 'Zacarias', chapters: 14, theme: 'Visões de encorajamento, o Renovo sumo-sacerdote e profecias sobre a primeira e segunda vindas de Cristo', keyVerse: 'Zacarias 4:6; 9:9', keyEvent: 'A declaração "Não por força nem por violência, mas pelo meu Espírito" e a entrada humilde sobre um jumentinho', difficulty: 'medio' },
  { name: 'Malaquias', order: 39, testament: 'Antigo Testamento', category: 'Profetas', author: 'Malaquias', chapters: 4, theme: 'Fidelidade no culto e nos dízimos, o dia ardente para os ímpios e a vinda do mensageiro Elias', keyVerse: 'Malaquias 3:10; 4:1-5', keyEvent: 'O desafio de provar a Deus nos dízimos e a promessa do Sol da Justiça trazendo salvação', difficulty: 'facil' },
  // Novo Testamento
  { name: 'Mateus', order: 40, testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Mateus (Levi)', chapters: 28, theme: 'Jesus como o Messias prometido e Rei da linhagem de Davi que cumpre as Escrituras', keyVerse: 'Mateus 5:17; 28:18-20', keyEvent: 'O Sermão do Monte, as parábolas do reino e a Grande Comissão batismal', difficulty: 'facil' },
  { name: 'Marcos', order: 41, testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'João Marcos', chapters: 16, theme: 'Jesus como o Servo ativo e poderoso do Senhor que veio servir e dar a vida em resgate', keyVerse: 'Marcos 2:27-28; 10:45', keyEvent: 'Narrativa dinâmica de milagres e a afirmação de Jesus como Senhor até do sábado', difficulty: 'facil' },
  { name: 'Lucas', order: 42, testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Lucas, o médico amado', chapters: 24, theme: 'Jesus como o Salvador compassivo de toda a humanidade, incluindo pobres, mulheres e gentios', keyVerse: 'Lucas 4:16; 19:10', keyEvent: 'As parábolas do Filho Pródigo e do Bom Samaritano e a ascensão em Betânia', difficulty: 'facil' },
  { name: 'João', order: 43, testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'João, o discípulo amado', chapters: 21, theme: 'A divindade eterna de Jesus como o Verbo encarnado e a vida eterna mediante a fé nele', keyVerse: 'João 1:1, 14; 3:16; 14:1-3', keyEvent: 'Os sete sinais de Cristo, os discursos "Eu Sou", o lava-pés e a promessa da Volta', difficulty: 'facil' },
  { name: 'Atos dos Apóstolos', order: 44, testament: 'Novo Testamento', category: 'Evangelhos & Atos', author: 'Lucas', chapters: 28, theme: 'A ação do Espírito Santo expandindo a igreja de Jerusalém até Roma', keyVerse: 'Atos 1:8; 17:11', keyEvent: 'O Pentecostes, a conversão de Saulo, o concílio de Jerusalém e as viagens missionárias de Paulo', difficulty: 'facil' },
  { name: 'Romanos', order: 45, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 16, theme: 'A justificação pela fé em Cristo, a santificação pelo Espírito e a confirmação da Lei de Deus', keyVerse: 'Romanos 1:16-17; 3:31; 6:23', keyEvent: 'Exposição sistemática do evangelho da graça, do batismo e da liberdade em Cristo', difficulty: 'facil' },
  { name: '1 Coríntios', order: 46, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 16, theme: 'Unidade cristã, santidade do corpo como templo do Espírito, dons espirituais e a ressurreição', keyVerse: '1 Coríntios 6:19; 13:13; 15:51-54', keyEvent: 'O capítulo do amor (13) e a explicação da transformação dos salvos na última trombeta', difficulty: 'facil' },
  { name: '2 Coríntios', order: 47, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 13, theme: 'O ministério da reconciliação, consolo na aflição e generosidade nas ofertas', keyVerse: '2 Coríntios 5:17, 21', keyEvent: 'A declaração de que "se alguém está em Cristo, é nova criação" e a graça que basta na fraqueza', difficulty: 'medio' },
  { name: 'Gálatas', order: 48, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'Salvação exclusivamente pela fé em Cristo sem legalismo cerimonial e o fruto do Espírito', keyVerse: 'Gálatas 2:20; 5:22-23', keyEvent: 'A defesa da liberdade evangélica contra a exigência da circuncisão para a salvação', difficulty: 'medio' },
  { name: 'Efésios', order: 49, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'A igreja como corpo unido de Cristo, salvação pela graça e a armadura espiritual do crente', keyVerse: 'Efésios 2:8-10; 6:11-17', keyEvent: 'A descrição completa da armadura de Deus contra as potestades das trevas', difficulty: 'facil' },
  { name: 'Filipenses', order: 50, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'A alegria inabalável em Cristo, a humildade da encarnação e o contentamento na prisão', keyVerse: 'Filipenses 2:5-11; 4:13', keyEvent: 'O hino cristológico da humilhação e exaltação de Jesus e a afirmação "Tudo posso naquele que me fortalece"', difficulty: 'facil' },
  { name: 'Colossenses', order: 51, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'A supremacia absoluta de Cristo como Criador e Cabeça da igreja acima de ordenanças cerimoniais', keyVerse: 'Colossenses 1:15-17; 2:16-17', keyEvent: 'A refutação de filosofias humanas e ritos cerimoniais que eram apenas sombra de Cristo', difficulty: 'medio' },
  { name: '1 Tessalonicenses', order: 52, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 5, theme: 'Santificação diária e consolo sobre os mortos em Cristo diante da Segunda Vinda', keyVerse: '1 Tessalonicenses 4:16-17', keyEvent: 'A descrição clara da ressurreição dos justos e do arrebatamento conjunto nos ares', difficulty: 'facil' },
  { name: '2 Tessalonicenses', order: 53, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 3, theme: 'Esclarecimento sobre o tempo do fim, o mistério da iniquidade e a perseverança no trabalho', keyVerse: '2 Tessalonicenses 2:3-4', keyEvent: 'A advertência de que a apostasia e o homem da iniquidade precederiam a manifestação visível de Cristo', difficulty: 'dificil' },
  { name: '1 Timóteo', order: 54, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 6, theme: 'Orientações pastorais sobre liderança, sã doutrina e reverência na casa de Deus', keyVerse: '1 Timóteo 2:5; 4:12; 6:16', keyEvent: 'A afirmação de um só Mediador entre Deus e os homens e de que só Deus possui imortalidade', difficulty: 'medio' },
  { name: '2 Timóteo', order: 55, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 4, theme: 'O testamento final de Paulo exortando à fidelidade às Escrituras inspiradas diante dos tempos difíceis', keyVerse: '2 Timóteo 3:16-17; 4:7-8', keyEvent: 'A declaração "Combati o bom combate, completei a carreira, guardei a fé"', difficulty: 'facil' },
  { name: 'Tito', order: 56, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 3, theme: 'Organização da igreja em Creta, piedade prática e a bendita esperança da volta de Cristo', keyVerse: 'Tito 2:11-13', keyEvent: 'A graça de Deus manifesta para ensinar a renúncia à impiedade enquanto aguardamos a bendita esperança', difficulty: 'dificil' },
  { name: 'Filemom', order: 57, testament: 'Novo Testamento', category: 'Epístolas', author: 'Paulo', chapters: 1, theme: 'Reconciliação e fraternidade cristã no pedido de perdão em favor do servo Onésimo', keyVerse: 'Filemom 1:15-16', keyEvent: 'Paulo intercede por Onésimo pedindo que Filemom o receba não mais como escravo, mas como irmão amado', difficulty: 'medio' },
  { name: 'Hebreus', order: 58, testament: 'Novo Testamento', category: 'Doutrina Adventista', author: 'Paulo (tradição cristã primitiva)', chapters: 13, theme: 'A superioridade de Cristo e do Seu ministério sumo-sacerdotal no santuário celestial', keyVerse: 'Hebreus 4:9; 8:1-2; 11:1', keyEvent: 'O paralelo entre o tabernáculo terrestre e o verdadeiro santuário no céu e a galeria dos heróis da fé', difficulty: 'medio' },
  { name: 'Tiago', order: 59, testament: 'Novo Testamento', category: 'Epístolas', author: 'Tiago (irmão do Senhor)', chapters: 5, theme: 'Fé prática que se comprova em obras, domínio da língua e obediência à lei da liberdade', keyVerse: 'Tiago 1:22; 2:10-12, 17', keyEvent: 'A exortação a sermos praticantes da Palavra e não apenas ouvintes', difficulty: 'facil' },
  { name: '1 Pedro', order: 60, testament: 'Novo Testamento', category: 'Epístolas', author: 'Pedro', chapters: 5, theme: 'Esperança viva na provação e a identidade da igreja como sacerdócio real e nação santa', keyVerse: '1 Pedro 1:18-19; 2:9', keyEvent: 'O chamado a anunciar as grandezas daquele que nos chamou das trevas para Sua maravilhosa luz', difficulty: 'medio' },
  { name: '2 Pedro', order: 61, testament: 'Novo Testamento', category: 'Epístolas', author: 'Pedro', chapters: 3, theme: 'Crescimento na graça, firmeza na palavra profética, combate a falsos mestres e a vinda do dia de Deus', keyVerse: '2 Pedro 1:19-21; 3:9-13', keyEvent: 'A certeza de que nenhuma profecia da Escritura provém de interpretação particular ou vontade humana', difficulty: 'medio' },
  { name: '1 João', order: 62, testament: 'Novo Testamento', category: 'Epístolas', author: 'João', chapters: 5, theme: 'Comunhão com Deus na luz, amor fraternal, obediência aos mandamentos e segurança da vida eterna', keyVerse: '1 João 1:9; 3:4; 4:8', keyEvent: 'A declaração "Deus é amor" e a definição do pecado como transgressão da Lei', difficulty: 'facil' },
  { name: '2 João', order: 63, testament: 'Novo Testamento', category: 'Epístolas', author: 'João', chapters: 1, theme: 'Andar na verdade e no amor mantendo vigilância contra ensinadores que negam a encarnação de Cristo', keyVerse: '2 João 1:6', keyEvent: 'Breve epístola dirigida à "senhora eleita e seus filhos" sobre fidelidade doutrinária', difficulty: 'dificil' },
  { name: '3 João', order: 64, testament: 'Novo Testamento', category: 'Epístolas', author: 'João', chapters: 1, theme: 'Hospitalidade cristã elogiada em Gaio e advertência contra a ambição de Diótrefes', keyVerse: '3 João 1:2', keyEvent: 'A bênção de Gaio: "Desejo que te vá bem em todas as coisas e tenhas saúde, assim como vai bem a tua alma"', difficulty: 'dificil' },
  { name: 'Judas', order: 65, testament: 'Novo Testamento', category: 'Epístolas', author: 'Judas (irmão de Tiago)', chapters: 1, theme: 'Batalhar diligentemente pela fé entregue de uma vez aos santos e preservar-se do erro', keyVerse: 'Judas 1:9, 24', keyEvent: 'A menção da disputa do arcanjo Miguel com o diabo pelo corpo de Moisés e a doxologia final', difficulty: 'dificil' },
  { name: 'Apocalipse', order: 66, testament: 'Novo Testamento', category: 'Apocalipse & Profecia', author: 'João (na ilha de Patmos)', chapters: 22, theme: 'A revelação de Jesus Cristo, as sete igrejas, o santuário celestial, as três mensagens angélicas e a Nova Terra', keyVerse: 'Apocalipse 1:7; 12:17; 14:6-12; 22:20', keyEvent: 'O desfecho do grande conflito com o retorno glorioso de Cristo e a restauração eterna do universo', difficulty: 'facil' },
];

export function generateBookQuestions(): RawQuestionInput[] {
  const out: RawQuestionInput[] = [];

  for (let i = 0; i < BIBLE_BOOKS_66.length; i++) {
    const b = BIBLE_BOOKS_66[i];
    const sameTestament = BIBLE_BOOKS_66.filter((x) => x.testament === b.testament && x.name !== b.name);
    const pick = (offset: number) => sameTestament[(i + offset) % sameTestament.length];

    // Q1: Tema central do livro
    out.push({
      question: `Qual é o tema central do livro bíblico de ${b.name}?`,
      correct: b.theme,
      distractors: [pick(1).theme, pick(5).theme, pick(11).theme],
      difficulty: b.difficulty,
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyVerse,
      explanation: `O livro de ${b.name} (${b.testament}) tem como propósito central: ${b.theme.toLowerCase()}.`,
    });

    // Q2: Autor humano inspirado
    const authorsPool = Array.from(
      new Set(BIBLE_BOOKS_66.map((x) => x.author).filter((a) => a !== b.author))
    );
    out.push({
      question: `Quem é reconhecido tradicionalmente nas Escrituras como o escritor humano do livro de ${b.name}?`,
      correct: b.author,
      distractors: [
        authorsPool[(i * 3 + 1) % authorsPool.length],
        authorsPool[(i * 3 + 4) % authorsPool.length],
        authorsPool[(i * 3 + 7) % authorsPool.length],
      ],
      difficulty: b.author === 'Moisés' || b.author === 'Paulo' || b.author === 'João' ? 'facil' : 'medio',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyVerse,
      explanation: `Sob inspiração do Espírito Santo (2 Pedro 1:21), ${b.author} registrou a mensagem do livro de ${b.name}.`,
    });

    // Q3: Evento / destaque marcante
    out.push({
      question: `Qual acontecimento ou ensino marcante está registrado especificamente no livro de ${b.name}?`,
      correct: b.keyEvent,
      distractors: [pick(2).keyEvent, pick(7).keyEvent, pick(13).keyEvent],
      difficulty: b.difficulty === 'facil' ? 'medio' : 'dificil',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: b.keyVerse,
      explanation: `No livro de ${b.name} (${b.keyVerse}) encontramos em destaque: ${b.keyEvent.toLowerCase()}.`,
    });

    // Q4: Estrutura canônica / ordem e capítulos
    const chapterCandidates = [
      b.chapters + 4,
      Math.max(1, b.chapters - 3 === b.chapters ? b.chapters + 7 : b.chapters - 3),
      b.chapters + 11,
    ].map((n) => `${n} ${n === 1 ? 'capítulo' : 'capítulos'}`);
    out.push({
      question: `Quantos capítulos possui o livro de ${b.name} na Bíblia Sagrada e a qual Testamento pertence?`,
      correct: `${b.chapters} ${b.chapters === 1 ? 'capítulo' : 'capítulos'} · ${b.testament}`,
      distractors: [
        `${chapterCandidates[0]} · ${b.testament}`,
        `${chapterCandidates[1]} · ${b.testament === 'Antigo Testamento' ? 'Novo Testamento' : 'Antigo Testamento'}`,
        `${chapterCandidates[2]} · ${b.testament}`,
      ],
      difficulty: 'dificil',
      book: b.name,
      testament: b.testament,
      category: b.category,
      reference: `${b.name} 1:1`,
      explanation: `${b.name} é o ${b.order}º livro da Bíblia Sagrada, situado no ${b.testament} (${b.category}), com exatamente ${b.chapters} ${b.chapters === 1 ? 'capítulo' : 'capítulos'}.`,
    });
  }

  return out;
}
