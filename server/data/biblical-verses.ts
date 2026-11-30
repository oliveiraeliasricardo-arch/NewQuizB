import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface VerseSpec {
  quote: string;
  book: string;
  reference: string;
  testament: Testament;
  category: QuestionCategory;
  theme: string;
  difficulty: Difficulty;
  speakerOrWriter: string;
}

const VERSES: VerseSpec[] = [
  { quote: 'No princípio, criou Deus os céus e a terra.', book: 'Gênesis', reference: 'Gênesis 1:1', testament: 'Antigo Testamento', category: 'Pentateuco', theme: 'Soberania absoluta de Deus como Criador de todas as coisas', difficulty: 'facil', speakerOrWriter: 'Moisés' },
  { quote: 'Lembra-te do dia de sábado, para o santificar.', book: 'Êxodo', reference: 'Êxodo 20:8', testament: 'Antigo Testamento', category: 'Pentateuco', theme: 'Guarda sagrada do quarto mandamento como memorial da Criação', difficulty: 'facil', speakerOrWriter: 'Deus no Sinai' },
  { quote: 'O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti.', book: 'Números', reference: 'Números 6:24-25', testament: 'Antigo Testamento', category: 'Pentateuco', theme: 'A bênção sacerdotal proferida por Arão e seus filhos sobre Israel', difficulty: 'medio', speakerOrWriter: 'Arão (orientado por Deus)' },
  { quote: 'Ouve, Israel, o Senhor nosso Deus é o único Senhor.', book: 'Deuteronômio', reference: 'Deuteronômio 6:4', testament: 'Antigo Testamento', category: 'Pentateuco', theme: 'Unicidade do Deus verdadeiro e amor indiviso a Ele', difficulty: 'medio', speakerOrWriter: 'Moisés' },
  { quote: 'Esforça-te e tem bom ânimo; não temas, nem te espantes, porque o Senhor teu Deus é contigo por onde quer que andares.', book: 'Josué', reference: 'Josué 1:9', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Coragem fundamentada na presença constante de Deus', difficulty: 'facil', speakerOrWriter: 'Deus a Josué' },
  { quote: 'Porém, se vos parece mal servir ao Senhor, escolhei hoje a quem sirvais... eu e a minha casa serviremos ao Senhor.', book: 'Josué', reference: 'Josué 24:15', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Decisão pessoal e familiar pela fidelidade a Deus', difficulty: 'facil', speakerOrWriter: 'Josué' },
  { quote: 'Eis que o obedecer é melhor do que o sacrificar.', book: '1 Samuel', reference: '1 Samuel 15:22', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Obediência sincera vale mais do que rituais externos', difficulty: 'medio', speakerOrWriter: 'Samuel a Saul' },
  { quote: 'O homem vê a aparência, porém o Senhor vê o coração.', book: '1 Samuel', reference: '1 Samuel 16:7', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Critério divino na escolha do jovem Davi como rei', difficulty: 'facil', speakerOrWriter: 'Deus a Samuel' },
  { quote: 'Se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face... então eu ouvirei dos céus.', book: '2 Crônicas', reference: '2 Crônicas 7:14', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Arrependimento, oração e restauração prometida por Deus', difficulty: 'medio', speakerOrWriter: 'Deus a Salomão' },
  { quote: 'A alegria do Senhor é a vossa força.', book: 'Neemias', reference: 'Neemias 8:10', testament: 'Antigo Testamento', category: 'Históricos', theme: 'Fortalecimento espiritual ao compreender a Palavra de Deus', difficulty: 'medio', speakerOrWriter: 'Neemias e Esdras' },
  { quote: 'Porque eu sei que o meu Redentor vive, e que por fim se levantará sobre a terra.', book: 'Jó', reference: 'Jó 19:25', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Esperança firme na ressurreição e no Redentor vivo', difficulty: 'medio', speakerOrWriter: 'Jó' },
  { quote: 'O Senhor é o meu pastor; nada me faltará.', book: 'Salmos', reference: 'Salmos 23:1', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Cuidado pastoral, proteção e provisão divina', difficulty: 'facil', speakerOrWriter: 'Davi' },
  { quote: 'Os céus manifestam a glória de Deus e o firmamento anuncia a obra das suas mãos.', book: 'Salmos', reference: 'Salmos 19:1', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Revelação do Criador na natureza e na Sua perfeita lei', difficulty: 'medio', speakerOrWriter: 'Davi' },
  { quote: 'Lâmpada para os meus pés é a tua palavra, e luz para o meu caminho.', book: 'Salmos', reference: 'Salmos 119:105', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'As Escrituras como guia seguro em cada passo da vida', difficulty: 'facil', speakerOrWriter: 'Salmista' },
  { quote: 'Deleita-te também no Senhor, e ele te concederá o que deseja o teu coração.', book: 'Salmos', reference: 'Salmos 37:4', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Confiança alegre na direção divina', difficulty: 'medio', speakerOrWriter: 'Davi' },
  { quote: 'Cria em mim, ó Deus, um coração puro, e renova em mim um espírito reto.', book: 'Salmos', reference: 'Salmos 51:10', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Oração de arrependimento genuíno e renovação interior', difficulty: 'medio', speakerOrWriter: 'Davi' },
  { quote: 'O temor do Senhor é o princípio da sabedoria.', book: 'Provérbios', reference: 'Provérbios 9:10', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Reverência a Deus como base de todo conhecimento verdadeiro', difficulty: 'facil', speakerOrWriter: 'Salomão' },
  { quote: 'Confia no Senhor de todo o teu coração, e não te estribes no teu próprio entendimento.', book: 'Provérbios', reference: 'Provérbios 3:5', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Dependência humilde da sabedoria divina nas decisões', difficulty: 'facil', speakerOrWriter: 'Salomão' },
  { quote: 'Os vivos sabem que hão de morrer, mas os mortos não sabem coisa nenhuma.', book: 'Eclesiastes', reference: 'Eclesiastes 9:5', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Inconsciência na morte até a ressurreição prometida', difficulty: 'medio', speakerOrWriter: 'Salomão' },
  { quote: 'Teme a Deus e guarda os seus mandamentos; porque isto é o dever de todo o homem.', book: 'Eclesiastes', reference: 'Eclesiastes 12:13', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', theme: 'Conclusão suprema da sabedoria bíblica diante do juízo', difficulty: 'medio', speakerOrWriter: 'Salomão' },
  { quote: 'À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva.', book: 'Isaías', reference: 'Isaías 8:20', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Critério bíblico para testar qualquer ensino espiritual ou profético', difficulty: 'dificil', speakerOrWriter: 'Isaías' },
  { quote: 'Mas os que esperam no Senhor renovarão as suas forças, subirão com asas como águias.', book: 'Isaías', reference: 'Isaías 40:31', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Vigor espiritual renovado pela confiança paciente em Deus', difficulty: 'facil', speakerOrWriter: 'Isaías' },
  { quote: 'Ele foi ferido pelas nossas transgressões e moído pelas nossas iniquidades.', book: 'Isaías', reference: 'Isaías 53:5', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Profecia messiânica do sacrifício vicário de Jesus Cristo', difficulty: 'medio', speakerOrWriter: 'Isaías' },
  { quote: 'Se desviares o teu pé do sábado... e chamares ao sábado deleitoso, santo dia do Senhor...', book: 'Isaías', reference: 'Isaías 58:13', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Observância alegre e reverente do sábado como deleite espiritual', difficulty: 'dificil', speakerOrWriter: 'Isaías' },
  { quote: 'Porque eu bem sei os pensamentos que penso de vós, diz o Senhor; pensamentos de paz, e não de mal.', book: 'Jeremias', reference: 'Jeremias 29:11', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Planos de esperança e futuro prometidos por Deus ao Seu povo', difficulty: 'facil', speakerOrWriter: 'Jeremias' },
  { quote: 'As misericórdias do Senhor são a causa de não sermos consumidos; porque as suas misericórdias não têm fim.', book: 'Lamentações', reference: 'Lamentações 3:22', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Fidelidade e compaixão renovadas a cada manhã', difficulty: 'dificil', speakerOrWriter: 'Jeremias' },
  { quote: 'Até duas mil e trezentas tardes e manhãs; e o santuário será purificado.', book: 'Daniel', reference: 'Daniel 8:14', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', theme: 'Maior profecia de tempo da Bíblia apontando para a purificação do santuário celestial', difficulty: 'dificil', speakerOrWriter: 'Mensageiro celestial a Daniel' },
  { quote: 'Não por força nem por violência, mas pelo meu Espírito, diz o Senhor dos Exércitos.', book: 'Zacarias', reference: 'Zacarias 4:6', testament: 'Antigo Testamento', category: 'Profetas', theme: 'A obra de Deus avança pelo poder do Espírito Santo, não por força humana', difficulty: 'dificil', speakerOrWriter: 'Deus por Zacarias' },
  { quote: 'Trazei todos os dízimos à casa do tesouro... e provai-me nisto, diz o Senhor dos Exércitos.', book: 'Malaquias', reference: 'Malaquias 3:10', testament: 'Antigo Testamento', category: 'Profetas', theme: 'Fidelidade nos dízimos e promessa de bênçãos sem medida', difficulty: 'medio', speakerOrWriter: 'Deus por Malaquias' },
  { quote: 'Nem só de pão viverá o homem, mas de toda palavra que sai da boca de Deus.', book: 'Mateus', reference: 'Mateus 4:4', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Primazia da Palavra de Deus como alimento espiritual', difficulty: 'facil', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'Buscai primeiro o reino de Deus, e a sua justiça, e todas estas coisas vos serão acrescentadas.', book: 'Mateus', reference: 'Mateus 6:33', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Prioridades do discípulo no Sermão do Monte', difficulty: 'facil', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'Não cuideis que vim destruir a lei ou os profetas: não vim ab-rogar, mas cumprir.', book: 'Mateus', reference: 'Mateus 5:17', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Jesus confirma a perpetuidade moral da Lei de Deus', difficulty: 'medio', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'Vinde a mim, todos os que estais cansados e oprimidos, e eu vos aliviarei.', book: 'Mateus', reference: 'Mateus 11:28', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Convite gracioso de Jesus ao descanso espiritual', difficulty: 'facil', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'O sábado foi feito por causa do homem, e não o homem por causa do sábado. Assim, o Filho do Homem até do sábado é Senhor.', book: 'Marcos', reference: 'Marcos 2:27-28', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Universalidade do sábado instituído para toda a humanidade sob o senhorio de Cristo', difficulty: 'medio', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'Porque Deus amou o mundo de tal maneira que deu o seu Filho unigênito, para que todo aquele que nele crê não pereça, mas tenha a vida eterna.', book: 'João', reference: 'João 3:16', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Síntese do evangelho da salvação pelo amor abnegado de Deus', difficulty: 'facil', speakerOrWriter: 'Jesus a Nicodemos' },
  { quote: 'Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai, senão por mim.', book: 'João', reference: 'João 14:6', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Cristo como único Mediador e caminho para o Pai', difficulty: 'facil', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'Se me amais, guardai os meus mandamentos.', book: 'João', reference: 'João 14:15', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Obediência amorosa como resposta natural ao amor de Jesus', difficulty: 'facil', speakerOrWriter: 'Jesus Cristo' },
  { quote: 'E recebereis a virtude do Espírito Santo, que há de vir sobre vós; e ser-me-eis testemunhas.', book: 'Atos dos Apóstolos', reference: 'Atos 1:8', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Capacitação missionária pelo Espírito para alcançar todo o mundo', difficulty: 'medio', speakerOrWriter: 'Jesus aos apóstolos' },
  { quote: 'Mais importa obedecer a Deus do que aos homens.', book: 'Atos dos Apóstolos', reference: 'Atos 5:29', testament: 'Novo Testamento', category: 'Evangelhos & Atos', theme: 'Consciência fiel acima de proibições humanas contrárias a Deus', difficulty: 'medio', speakerOrWriter: 'Pedro e os apóstolos' },
  { quote: 'Porque o salário do pecado é a morte, mas o dom gratuito de Deus é a vida eterna, por Cristo Jesus nosso Senhor.', book: 'Romanos', reference: 'Romanos 6:23', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Contraste entre a consequência fatal do pecado e a dádiva da salvação', difficulty: 'facil', speakerOrWriter: 'Paulo' },
  { quote: 'Portanto, agora nenhuma condenação há para os que estão em Cristo Jesus.', book: 'Romanos', reference: 'Romanos 8:1', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Segurança e liberdade da culpa para quem anda segundo o Espírito', difficulty: 'medio', speakerOrWriter: 'Paulo' },
  { quote: 'Quer comais quer bebais, ou façais outra qualquer coisa, fazei tudo para glória de Deus.', book: '1 Coríntios', reference: '1 Coríntios 10:31', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Princípio cristão de temperança, saúde e consagração integral', difficulty: 'medio', speakerOrWriter: 'Paulo' },
  { quote: 'Porque pela graça sois salvos, por meio da fé; e isto não vem de vós, é dom de Deus.', book: 'Efésios', reference: 'Efésios 2:8', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Salvação exclusiva pela graça mediante a fé, não por obras meritórias', difficulty: 'facil', speakerOrWriter: 'Paulo' },
  { quote: 'Posso todas as coisas naquele que me fortalece.', book: 'Filipenses', reference: 'Filipenses 4:13', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Suficiência e contentamento espiritual em Cristo em qualquer circunstância', difficulty: 'facil', speakerOrWriter: 'Paulo' },
  { quote: 'Porque o mesmo Senhor descerá do céu com alarido, e com voz de arcanjo, e com a trombeta de Deus; e os que morreram em Cristo ressuscitarão primeiro.', book: '1 Tessalonicenses', reference: '1 Tessalonicenses 4:16', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Segunda vinda literal e audível de Jesus com a ressurreição dos justos', difficulty: 'medio', speakerOrWriter: 'Paulo' },
  { quote: 'Toda a Escritura é divinamente inspirada, e proveitosa para ensinar, para redarguir, para corrigir, para instruir em justiça.', book: '2 Timóteo', reference: '2 Timóteo 3:16', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Inspiração plenária e suficiência das Escrituras Sagradas', difficulty: 'medio', speakerOrWriter: 'Paulo' },
  { quote: 'Portanto, resta ainda um repouso sabático para o povo de Deus.', book: 'Hebreus', reference: 'Hebreus 4:9', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Permanência do repouso sabático (sabbatismos) para os crentes na Nova Aliança', difficulty: 'dificil', speakerOrWriter: 'Epístola aos Hebreus' },
  { quote: 'Qualquer que guardar toda a lei, e tropeçar em um só ponto, tornou-se culpado de todos.', book: 'Tiago', reference: 'Tiago 2:10', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Integridade indivisível dos Dez Mandamentos como código moral único', difficulty: 'dificil', speakerOrWriter: 'Tiago' },
  { quote: 'Aquele que diz: Eu conheço-o, e não guarda os seus mandamentos, é mentiroso.', book: '1 João', reference: '1 João 2:4', testament: 'Novo Testamento', category: 'Epístolas', theme: 'Coerência entre conhecer a Deus e obedecer à Sua vontade', difficulty: 'dificil', speakerOrWriter: 'João' },
  { quote: 'Temei a Deus e dai-lhe glória, porque é vinda a hora do seu juízo; e adorai aquele que fez o céu, e a terra, e o mar.', book: 'Apocalipse', reference: 'Apocalipse 14:7', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', theme: 'Primeira mensagem angélica convocando à adoração ao Criador (ecoando Êxodo 20:11)', difficulty: 'dificil', speakerOrWriter: 'Primeiro anjo em visão' },
  { quote: 'Aqui está a paciência dos santos; aqui estão os que guardam os mandamentos de Deus e a fé de Jesus.', book: 'Apocalipse', reference: 'Apocalipse 14:12', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', theme: 'Identidade fiel do remanescente no tempo do fim', difficulty: 'medio', speakerOrWriter: 'João em Apocalipse' },
  { quote: 'E Deus limpará de seus olhos toda a lágrima; e não haverá mais morte, nem pranto, nem clamor, nem dor.', book: 'Apocalipse', reference: 'Apocalipse 21:4', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', theme: 'Consolação eterna na Nova Terra livre de sofrimento e morte', difficulty: 'facil', speakerOrWriter: 'Voz do trono em Apocalipse' },
];

const VERSE_REFS = VERSES.map((v) => v.reference);
const VERSE_THEMES = VERSES.map((v) => v.theme);

const ULTRA_FAMOUS_REFS = new Set([
  'Gênesis 1:1',
  'Êxodo 20:8',
  'Salmos 23:1',
  'Salmos 119:105',
  'João 3:16',
  'João 14:6',
  'Efésios 2:8',
  'Filipenses 4:13',
  'Apocalipse 21:4',
]);

const FAMOUS_MEDIO_REFS = new Set([
  'Josué 1:9',
  'Josué 24:15',
  'Provérbios 3:5',
  'Provérbios 9:10',
  'Isaías 40:31',
  'Isaías 53:5',
  'Jeremias 29:11',
  'Malaquias 3:10',
  'Mateus 4:4',
  'Mateus 6:33',
  'Mateus 11:28',
  'João 14:15',
  'Romanos 6:23',
  'Romanos 8:1',
  'Apocalipse 14:12',
]);

export function generateVerseQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const v of VERSES) {
    const [r1, r2, r3] = pickDistractors(VERSE_REFS, v.reference, `vref:${v.reference}`);
    const [th1, th2, th3] = pickDistractors(VERSE_THEMES, v.theme, `vthm:${v.reference}`);

    const refDifficulty = ULTRA_FAMOUS_REFS.has(v.reference)
      ? 'facil'
      : FAMOUS_MEDIO_REFS.has(v.reference)
      ? 'medio'
      : 'dificil';

    // Q1: Quote -> Reference (pinpointing chapter:verse is harder than knowing the theme)
    result.push({
      question: `Onde está registrada esta passagem bíblica: "${v.quote}"?`,
      options: [v.reference, r1, r2, r3],
      correctIndex: 0,
      difficulty: refDifficulty,
      book: v.book,
      testament: v.testament,
      category: v.category,
      reference: v.reference,
      explanation: `Essa declaração está em ${v.reference} (${v.speakerOrWriter}). ${v.theme}.`,
    });

    // Q2: Quote -> Theme/Meaning
    result.push({
      question: `Qual é o ensino principal da passagem "${v.quote}" (${v.reference})?`,
      options: [v.theme, th1, th2, th3],
      correctIndex: 0,
      difficulty: v.difficulty,
      book: v.book,
      testament: v.testament,
      category: v.category,
      reference: v.reference,
      explanation: `${v.reference} destaca: ${v.theme.toLowerCase()}.`,
    });
  }

  return result;
}
