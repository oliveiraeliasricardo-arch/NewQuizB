import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface PlaceSpec {
  place: string;
  event: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const PLACES: PlaceSpec[] = [
  { place: 'Jardim do Éden', event: 'Lar original da humanidade perfeita antes da queda no pecado', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 2:8-15', difficulty: 'facil' },
  { place: 'Monte Ararate', event: 'Cordilheira onde repousou a arca de Noé após o recuo das águas do dilúvio', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 8:4', difficulty: 'facil' },
  { place: 'Ur dos Caldeus', event: 'Cidade natal de onde Abraão saiu em obediência ao chamado de Deus', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 11:31; 15:7', difficulty: 'medio' },
  { place: 'Monte Moriá', event: 'Monte onde Abraão foi provado ao oferecer Isaque e onde depois foi erguido o templo de Salomão', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 22:2; 2 Crônicas 3:1', difficulty: 'medio' },
  { place: 'Peniel', event: 'Lugar junto ao ribeiro de Jaboque onde Jacó lutou com o Anjo e recebeu o nome de Israel', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 32:24-30', difficulty: 'dificil' },
  { place: 'Gósen', event: 'Região fértil do Egito onde Jacó e seus descendentes habitaram protegidos das sete últimas pragas anteriores à saída', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 47:6; Êxodo 8:22', difficulty: 'medio' },
  { place: 'Monte Sinai (Horebe)', event: 'Monte onde Deus entregou os Dez Mandamentos escritos em tábuas de pedra', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 19:20; 20:1-17', difficulty: 'facil' },
  { place: 'Cades-Barneia', event: 'Local do deserto de onde Moisés enviou os doze espias para reconhecer Canaã', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Números 13:26; 32:8', difficulty: 'dificil' },
  { place: 'Monte Nebo (Pisga)', event: 'Pico nas campinas de Moabe de onde Moisés contemplou toda a Terra Prometida antes de morrer', book: 'Deuteronômio', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Deuteronômio 34:1-5', difficulty: 'medio' },
  { place: 'Gilgal', event: 'Primeiro acampamento de Israel após cruzar o Jordão onde ergueram doze pedras memoriais', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 4:19-20', difficulty: 'dificil' },
  { place: 'Siló', event: 'Local onde o tabernáculo da congregação permaneceu armado durante o período dos juízes e de Samuel', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 18:1; 1 Samuel 1:3', difficulty: 'dificil' },
  { place: 'Vale de Elá', event: 'Vale onde o jovem Davi enfrentou e derrotou o gigante filisteu Golias', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 17:2, 49', difficulty: 'dificil' },
  { place: 'Belém de Judá', event: 'Cidade de Davi onde Rute encontrou Boaz e onde nasceu Jesus Cristo conforme Miqueias 5:2', book: 'Miqueias', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Miqueias 5:2; Mateus 2:1-6', difficulty: 'facil' },
  { place: 'Monte Carmelo', event: 'Monte onde Elias desafiou os profetas de Baal e fogo do céu consumiu o altar do Senhor', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 18:19-39', difficulty: 'facil' },
  { place: 'Samaria', event: 'Capital do reino do Norte (Israel) edificada pelo rei Onri', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 16:24', difficulty: 'dificil' },
  { place: 'Nínive', event: 'Capital da Assíria para onde o profeta Jonas foi enviado a pregar arrependimento', book: 'Jonas', testament: 'Antigo Testamento', category: 'Profetas', reference: 'Jonas 1:2; 3:3-5', difficulty: 'facil' },
  { place: 'Babilônia', event: 'Império às margens do rio Eufrates para onde Judá foi levado cativo por setenta anos e onde Daniel serviu', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 1:1-6; Jeremias 25:11', difficulty: 'facil' },
  { place: 'Nazaré', event: 'Aldeia da Galileia onde Jesus cresceu após retornar do Egito com José e Maria', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 2:23; Lucas 2:39-51', difficulty: 'facil' },
  { place: 'Rio Jordão', event: 'Rio onde João Batista batizou Jesus e os céus se abriram com o Espírito Santo em forma de pomba', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 3:13-17', difficulty: 'facil' },
  { place: 'Cafarnaum', event: 'Cidade às margens do mar da Galileia que serviu de base para o ministério de Jesus', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 4:13; 9:1', difficulty: 'medio' },
  { place: 'Caná da Galileia', event: 'Localidade onde Jesus realizou Seu primeiro milagre transformando água em vinho e curou o filho de um oficial real', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 2:1-11; 4:46-54', difficulty: 'medio' },
  { place: 'Betânia', event: 'Aldeia próxima a Jerusalém onde moravam Lázaro, Marta e Maria e perto de onde Jesus ascendeu ao céu', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 11:1; Lucas 24:50-51', difficulty: 'medio' },
  { place: 'Getsêmani', event: 'Jardim no monte das Oliveiras onde Jesus orou em agonia antes de ser preso', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 26:36-46', difficulty: 'facil' },
  { place: 'Gólgota (Calvário)', event: 'Lugar da Caveira fora dos muros de Jerusalém onde Jesus foi crucificado por nossos pecados', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 19:17-18; Lucas 23:33', difficulty: 'facil' },
  { place: 'Antioquia da Síria', event: 'Cidade onde os discípulos de Jesus foram chamados cristãos pela primeira vez', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 11:26', difficulty: 'medio' },
  { place: 'Damasco', event: 'Cidade síria em cuja estrada Saulo de Tarso teve o encontro transformador com Jesus glorificado', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 9:1-9', difficulty: 'medio' },
  { place: 'Filipos', event: 'Colônia romana na Macedônia onde Paulo e Silas louvaram a Deus na prisão e o carcereiro se converteu', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 16:12-34', difficulty: 'medio' },
  { place: 'Bereia', event: 'Cidade cujos judeus foram elogiados como mais nobres por examinarem diariamente as Escrituras', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 17:10-11', difficulty: 'dificil' },
  { place: 'Ilha de Patmos', event: 'Ilha no mar Egeu para onde o apóstolo João foi exilado e onde recebeu as visões do Apocalipse', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 1:9', difficulty: 'medio' },
];

interface SymbolSpec {
  symbol: string;
  meaning: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const SYMBOLS: SymbolSpec[] = [
  { symbol: 'Altar dos Holocausto no átrio', meaning: 'O sacrifício expiatório de Cristo na cruz do Calvário', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 27:1-8; Hebreus 13:10-12', difficulty: 'medio' },
  { symbol: 'Pia (Bacia) de Bronze no átrio', meaning: 'A purificação do pecado e o novo nascimento no batismo', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 30:17-21; Tito 3:5', difficulty: 'medio' },
  { symbol: 'Candelabro de Sete Lâmpadas (Menorá)', meaning: 'Jesus como a Luz do Mundo e o testemunho iluminado pelo Espírito Santo', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 25:31-40; João 8:12; Apocalipse 4:5', difficulty: 'medio' },
  { symbol: 'Mesa dos Pães da Proposição', meaning: 'Cristo como o Pão da Vida e a Palavra de Deus que sustenta o crente', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Êxodo 25:23-30; João 6:35', difficulty: 'medio' },
  { symbol: 'Altar de Incenso diante do véu', meaning: 'As orações dos santos subindo a Deus unidas aos méritos da intercessão de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Êxodo 30:1-8; Apocalipse 8:3-4', difficulty: 'medio' },
  { symbol: 'Dia da Expiação (Yom Kippur)', meaning: 'A purificação final do santuário e o juízo pré-advento iniciado no fim dos 2.300 dias', book: 'Levítico', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Levítico 16; Daniel 8:14; Hebreus 9:23', difficulty: 'dificil' },
  { symbol: 'Bode para o Senhor no Dia da Expiação', meaning: 'O sacrifício perfeito de Jesus que efetua a expiação e perdoa o pecado', book: 'Levítico', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Levítico 16:8-15; Hebreus 9:12', difficulty: 'dificil' },
  { symbol: 'Bode emissário (Azazel) levado ao deserto', meaning: 'Satanás recebendo a responsabilidade final pelos pecados já perdoados dos remidos antes de sua destruição', book: 'Levítico', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Levítico 16:20-22; Apocalipse 20:1-3', difficulty: 'dificil' },
  { symbol: 'Mulher pura vestida de sol em Apocalipse 12', meaning: 'A igreja verdadeira e fiel de Deus ao longo das eras', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 12:1, 17', difficulty: 'medio' },
  { symbol: 'Grande dragão vermelho em Apocalipse 12', meaning: 'Satanás (a antiga serpente) atuando contra Cristo e Seu povo remanescente', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 12:3-9', difficulty: 'medio' },
  { symbol: 'Águas, multidões, nações e línguas em Apocalipse 17', meaning: 'Povos e multidões densamente povoadas da Terra em profecia simbólica', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 17:15', difficulty: 'medio' },
  { symbol: 'Chifre em profecias de Daniel e Apocalipse', meaning: 'Um rei ou reino político-religioso surgido após outros poderes', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 7:24; 8:20-22', difficulty: 'medio' },
  { symbol: 'Princípio profético dia-ano', meaning: 'Um dia simbólico em profecia apocalíptica equivale a um ano literal', book: 'Ezequiel', testament: 'Antigo Testamento', category: 'Doutrina Adventista', reference: 'Números 14:34; Ezequiel 4:6', difficulty: 'medio' },
  { symbol: 'Selo de Deus na fronte dos fiéis', meaning: 'A marca de propriedade divina ligada ao caráter de Cristo e à guarda fiel do sábado do quarto mandamento', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Doutrina Adventista', reference: 'Ezequiel 20:12, 20; Apocalipse 7:2-3; 14:1', difficulty: 'dificil' },
];

interface KingOrChurchSpec {
  name: string;
  fact: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
}

const KINGS_AND_CHURCHES: KingOrChurchSpec[] = [
  { name: 'Igreja de Éfeso', fact: 'Primeira carta de Apocalipse: louvada pelo trabalho perseverante, mas exortada por ter deixado o primeiro amor', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:1-7', difficulty: 'medio' },
  { name: 'Igreja de Esmirna', fact: 'Segunda carta de Apocalipse: igreja perseguida por dez dias simbólicos exortada a ser fiel até a morte', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:8-11', difficulty: 'medio' },
  { name: 'Igreja de Pérgamo', fact: 'Terceira carta de Apocalipse: habitava onde estava o trono de Satanás e recebeu a promessa do maná escondido', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:12-17', difficulty: 'dificil' },
  { name: 'Igreja de Tiatira', fact: 'Quarta carta de Apocalipse: advertida contra a falsa profetisa Jezabel e instruída a reter o que tem até Cristo vir', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 2:18-29', difficulty: 'dificil' },
  { name: 'Igreja de Sardes', fact: 'Quinta carta de Apocalipse: tinha nome de que vivia, mas estava espiritualmente morta, exceto uns poucos nomes', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:1-6', difficulty: 'medio' },
  { name: 'Igreja de Filadélfia', fact: 'Sexta carta de Apocalipse: recebeu uma porta aberta que ninguém pode fechar por ter guardado a palavra da paciência', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:7-13', difficulty: 'medio' },
  { name: 'Igreja de Laodiceia', fact: 'Sétima carta de Apocalipse: repreendida pela mornidão espiritual e convidada a comprar ouro refinado e colírio de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 3:14-22', difficulty: 'medio' },
  { name: 'Rei Roboão', fact: 'Filho de Salomão cujo conselho imprudente dos jovens provocou a divisão das dez tribos do norte', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 12:1-19', difficulty: 'medio' },
  { name: 'Rei Jeroboão I', fact: 'Primeiro rei do Reino do Norte (Israel) que ergueu bezerros de ouro em Betel e Dã', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 12:26-30', difficulty: 'dificil' },
  { name: 'Rei Asa', fact: 'Rei reformador de Judá que removeu os altares idólatras e confiou no Senhor contra o exército etíope de Zerá', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 14:2-12', difficulty: 'dificil' },
  { name: 'Rei Josafá', fact: 'Rei de Judá que enviou levitas para ensinar a Lei e enfrentou os invasores com um coro louvando ao Senhor', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 17:7-9; 20:20-22', difficulty: 'medio' },
  { name: 'Rei Uzias (Azarias)', fact: 'Rei próspero de Judá que ficou leproso ao tentar queimar incenso no templo usurpando o ofício sacerdotal', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 26:16-21', difficulty: 'dificil' },
  { name: 'Rei Manassés', fact: 'Rei de Judá de reinado mais longo (55 anos) que caiu em grave idolatria, mas se arrependeu profundamente no cativeiro', book: '2 Crônicas', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Crônicas 33:1-16', difficulty: 'dificil' },
  { name: 'Rei Zedequias', fact: 'Último rei de Judá antes da destruição de Jerusalém por Nabucodonosor em 586 a.C.', book: '2 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '2 Reis 24:17–25:7', difficulty: 'dificil' },
];

export function generateGeographyAndKingsQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  const placeNames = PLACES.map((p) => p.place);
  const placeEvents = PLACES.map((p) => p.event);
  for (const p of PLACES) {
    const [p1, p2, p3] = pickDistractors(placeNames, p.place, `pl:${p.place}`);
    const [e1, e2, e3] = pickDistractors(placeEvents, p.event, `plev:${p.place}`);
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
      difficulty: p.difficulty === 'facil' ? 'facil' : 'dificil',
      book: p.book,
      testament: p.testament,
      category: p.category,
      reference: p.reference,
      explanation: `Em ${p.place} (${p.reference}): ${p.event.toLowerCase()}.`,
    });
  }

  const symNames = SYMBOLS.map((s) => s.symbol);
  const symMeanings = SYMBOLS.map((s) => s.meaning);
  for (const s of SYMBOLS) {
    const [m1, m2, m3] = pickDistractors(symMeanings, s.meaning, `symm:${s.symbol}`);
    const [s1, s2, s3] = pickDistractors(symNames, s.symbol, `symn:${s.symbol}`);
    result.push({
      question: `Na teologia bíblica e profética adventista, o que representa "${s.symbol}"?`,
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

  const kcNames = KINGS_AND_CHURCHES.map((k) => k.name);
  const kcFacts = KINGS_AND_CHURCHES.map((k) => k.fact);
  for (const k of KINGS_AND_CHURCHES) {
    const [kn1, kn2, kn3] = pickDistractors(kcNames, k.name, `kcn:${k.name}`);
    const [kf1, kf2, kf3] = pickDistractors(kcFacts, k.fact, `kcf:${k.name}`);
    result.push({
      question: `A qual igreja do Apocalipse ou monarca de Israel/Judá refere-se este registro: "${k.fact}"?`,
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
      question: `Qual característica identifica biblicamente "${k.name}"?`,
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
