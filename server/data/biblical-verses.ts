import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import type { RawQuestionInput } from './question-helper.ts';

interface VerseFact {
  quote: string;
  teaching: string;
  book: string;
  reference: string;
  testament: Testament;
  category: QuestionCategory;
  difficulty: Difficulty;
}

const VERSES: VerseFact[] = [
  { quote: '"No princípio, criou Deus os céus e a terra."', teaching: 'A existência eterna de Deus como Criador soberano de todo o universo', book: 'Gênesis', reference: 'Gênesis 1:1', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'facil' },
  { quote: '"Porei inimizade entre ti e a mulher, entre a tua descendência e o seu descendente. Este te ferirá a cabeça..."', teaching: 'O protoevangelho prometendo a vitória final de Cristo sobre Satanás', book: 'Gênesis', reference: 'Gênesis 3:15', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { quote: '"E abençoou Deus o dia sétimo e o santificou; porque nele descansou de toda a obra que, como Criador, fizera."', teaching: 'A instituição do sábado no Éden como memorial da Criação', book: 'Gênesis', reference: 'Gênesis 2:3', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"Por isso deixa o homem pai e mãe e se une à sua mulher, tornando-se os dois uma só carne."', teaching: 'O plano original do Criador para o casamento monogâmico e permanente', book: 'Gênesis', reference: 'Gênesis 2:24', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'facil' },
  { quote: '"E far-me-ão um santuário, para que eu possa habitar no meio deles."', teaching: 'O desejo de Deus de habitar com Seu povo e revelar o plano da redenção pelo santuário', book: 'Êxodo', reference: 'Êxodo 25:8', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Lembra-te do dia de sábado, para o santificar. Seis dias trabalharás e farás toda a tua obra."', teaching: 'O quarto mandamento do Decálogo preservado no coração da Lei de Deus', book: 'Êxodo', reference: 'Êxodo 20:8-9', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"O Senhor te abençoe e te guarde; o Senhor faça resplandecer o seu rosto sobre ti..."', teaching: 'A bênção sacerdotal proferida por Arão e seus filhos sobre Israel', book: 'Números', reference: 'Números 6:24-26', testament: 'Antigo Testamento', category: 'Pentateuco', difficulty: 'medio' },
  { quote: '"Não se aparte da tua boca o livro desta Lei; antes, medita nele dia e noite..."', teaching: 'A meditação constante nas Escrituras como segredo da fidelidade de Josué', book: 'Josué', reference: 'Josué 1:8', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'facil' },
  { quote: '"Porém, se vos parece mal servir ao Senhor, escolhei hoje a quem sirvais... eu e a minha casa serviremos ao Senhor."', teaching: 'A escolha consciente e familiar de servir exclusivamente ao Deus vivo', book: 'Josué', reference: 'Josué 24:15', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'facil' },
  { quote: '"O homem vê a aparência, porém o Senhor vê o coração."', teaching: 'O critério divino na escolha de Davi por intermédio de Samuel', book: '1 Samuel', reference: '1 Samuel 16:7', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'facil' },
  { quote: '"Eis que o obedecer é melhor do que o sacrificar, e o atender, melhor do que a gordura de carneiros."', teaching: 'A repreensão profética de Samuel a Saul mostrando que Deus valoriza obediência acima de ritos', book: '1 Samuel', reference: '1 Samuel 15:22', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'medio' },
  { quote: '"Se o meu povo, que se chama pelo meu nome, se humilhar, e orar, e buscar a minha face..."', teaching: 'A promessa de perdão e restauração nacional mediante arrependimento sincero', book: '2 Crônicas', reference: '2 Crônicas 7:14', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'facil' },
  { quote: '"Porque a alegria do Senhor é a vossa força."', teaching: 'O encorajamento dado por Neemias e Esdras ao povo reunido para ouvir a Lei', book: 'Neemias', reference: 'Neemias 8:10', testament: 'Antigo Testamento', category: 'Históricos', difficulty: 'facil' },
  { quote: '"O Senhor é o meu pastor; nada me faltará."', teaching: 'A confiança serena no cuidado e direção pessoal do Bom Pastor', book: 'Salmos', reference: 'Salmos 23:1', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Os céus proclamam a glória de Deus, e o firmamento anuncia as obras das suas mãos."', teaching: 'A revelação geral do Criador contemplada na natureza e nos astros', book: 'Salmos', reference: 'Salmos 19:1', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Escondi a tua palavra no meu coração, para não pecar contra ti."', teaching: 'A memorização e prática das Escrituras como escudo contra o pecado', book: 'Salmos', reference: 'Salmos 119:11', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Lâmpada para os meus pés é a tua palavra e, luz para o meu caminho."', teaching: 'A Bíblia como guia claro para cada passo diário e para o futuro', book: 'Salmos', reference: 'Salmos 119:105', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Aquele que habita no esconderijo do Altíssimo, à sombra do Onipotente descansará."', teaching: 'A segurança espiritual de quem permanece em comunhão com Deus', book: 'Salmos', reference: 'Salmos 91:1', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Deleita-te também no Senhor, e ele te concederá o que deseja o teu coração."', teaching: 'Alinhar os desejos do coração à vontade do Senhor em plena confiança', book: 'Salmos', reference: 'Salmos 37:4', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'medio' },
  { quote: '"Do Senhor é a terra e a sua plenitude, o mundo e os que nele habitam."', teaching: 'O fundamento da mordomia cristã reconhecendo Deus como legítimo proprietário de tudo', book: 'Salmos', reference: 'Salmos 24:1', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Porque ele falou, e tudo se fez; ele ordenou, e tudo passou a existir."', teaching: 'O poder criador imediato da Palavra de Deus na origem do mundo', book: 'Salmos', reference: 'Salmos 33:9', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"O temor do Senhor é o princípio da sabedoria, e os loucos desprezam a sabedoria e o ensino."', teaching: 'A reverência a Deus como ponto de partida de todo conhecimento verdadeiro', book: 'Provérbios', reference: 'Provérbios 1:7', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Ensina a criança no caminho em que deve andar, e, ainda quando for velho, não se desviará dele."', teaching: 'A importância da educação cristã no lar desde a infância', book: 'Provérbios', reference: 'Provérbios 22:6', testament: 'Antigo Testamento', category: 'Poéticos & Sabedoria', difficulty: 'facil' },
  { quote: '"Porque os vivos sabem que hão de morrer, mas os mortos não sabem coisa nenhuma..."', teaching: 'A ausência total de consciência na morte até o dia da ressurreição', book: 'Eclesiastes', reference: 'Eclesiastes 9:5', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"Vinde, pois, e arrazoemos, diz o Senhor; ainda que os vossos pecados sejam como a escarlata, eles se tornarão brancos como a neve."', teaching: 'O convite misericordioso de Deus ao perdão e purificação completa', book: 'Isaías', reference: 'Isaías 1:18', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"À lei e ao testemunho! Se eles não falarem segundo esta palavra, nunca verão a alva."', teaching: 'O critério bíblico para testar todo ensino religioso ou pretensa profecia', book: 'Isaías', reference: 'Isaías 8:20', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'dificil' },
  { quote: '"Porque um menino nos nasceu, um filho se nos deu... e o seu nome será: Maravilhoso Conselheiro, Deus Forte, Pai da Eternidade, Príncipe da Paz."', teaching: 'A natureza divina e messiânica do Salvador anunciado por Isaías', book: 'Isaías', reference: 'Isaías 9:6', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"Mas os que esperam no Senhor renovam as suas forças, sobem com asas como águias..."', teaching: 'A renovação espiritual diária prometida aos que confiam no Senhor', book: 'Isaías', reference: 'Isaías 40:31', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"Mas ele foi traspassado pelas nossas transgressões e moído pelas nossas iniquidades; o castigo que nos traz a paz estava sobre ele..."', teaching: 'O sacrifício substitutivo do Messias profetizado com precisão séculos antes da cruz', book: 'Isaías', reference: 'Isaías 53:5', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"Porque nos novos céus e na nova terra que hei de fazer... de um sábado a outro sábado, virá toda a carne adorar perante mim."', teaching: 'A perpetuidade do sábado na eternidade da Nova Terra', book: 'Isaías', reference: 'Isaías 66:22-23', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Eu é que sei que pensamentos tenho a vosso respeito, diz o Senhor; pensamentos de paz e não de mal, para vos dar o fim que desejais."', teaching: 'O cuidado soberano de Deus durante os setenta anos do exílio babilônico', book: 'Jeremias', reference: 'Jeremias 29:11', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"As misericórdias do Senhor são a causa de não sermos consumidos, porque as suas misericórdias não têm fim; renovam-se cada manhã."', teaching: 'A fidelidade consoladora de Deus em meio às ruínas de Jerusalém', book: 'Lamentações', reference: 'Lamentações 3:22-23', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'medio' },
  { quote: '"Também lhes dei os meus sábados, para servirem de sinal entre mim e eles, para que soubessem que eu sou o Senhor que os santifico."', teaching: 'O sábado como sinal de santificação e aliança entre Deus e Seu povo', book: 'Ezequiel', reference: 'Ezequiel 20:12', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"A alma que pecar, essa morrerá."', teaching: 'A responsabilidade moral pessoal e o caráter mortal da alma sujeita ao pecado', book: 'Ezequiel', reference: 'Ezequiel 18:4, 20', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'dificil' },
  { quote: '"Mas, nos dias destes reis, o Deus do céu suscitará um reino que não será jamais destruído..."', teaching: 'A substituição definitiva dos reinos humanos pelo Reino eterno de Deus representado pela Pedra', book: 'Daniel', reference: 'Daniel 2:44', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', difficulty: 'medio' },
  { quote: '"Tu, porém, Daniel, encerra as palavras e sela o livro, até ao tempo do fim; muitos o esquadrinharão, e o saber se multiplicará."', teaching: 'A abertura e compreensão especial das profecias de Daniel no tempo do fim', book: 'Daniel', reference: 'Daniel 12:4', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'dificil' },
  { quote: '"Certamente, o Senhor Deus não fará coisa alguma, sem primeiro revelar o seu segredo aos seus servos, os profetas."', teaching: 'O método divino de orientar Seu povo mediante o dom de profecia antes dos grandes eventos', book: 'Amós', reference: 'Amós 3:7', testament: 'Antigo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Não por força nem por poder, mas pelo meu Espírito, diz o Senhor dos Exércitos."', teaching: 'A dependência exclusiva do Espírito Santo para concluir a obra de Deus', book: 'Zacarias', reference: 'Zacarias 4:6', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'facil' },
  { quote: '"Eu, o Senhor, não mudo; por isso, vós, ó filhos de Jacó, não sois consumidos."', teaching: 'A imutabilidade do caráter, das promessas e da lei moral de Deus', book: 'Malaquias', reference: 'Malaquias 3:6', testament: 'Antigo Testamento', category: 'Profetas', difficulty: 'medio' },
  { quote: '"Nem só de pão viverá o homem, mas de toda palavra que procede da boca de Deus."', teaching: 'A primazia do alimento espiritual das Escrituras sobre as necessidades materiais', book: 'Mateus', reference: 'Mateus 4:4', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Buscai, pois, em primeiro lugar, o seu reino e a sua justiça, e todas estas coisas vos serão acrescentadas."', teaching: 'As prioridades do discípulo quanto ao reino de Deus acima da ansiedade material', book: 'Mateus', reference: 'Mateus 6:33', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Vinde a mim, todos os que estais cansados e sobrecarregados, e eu vos aliviarei."', teaching: 'O convite acolhedor de Jesus para descanso espiritual sob o Seu jugo suave', book: 'Mateus', reference: 'Mateus 11:28', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"E será pregado este evangelho do reino por todo o mundo, para testemunho a todas as nações. Então, virá o fim."', teaching: 'A missão evangelística global que antecede o retorno de Cristo', book: 'Mateus', reference: 'Mateus 24:14', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'facil' },
  { quote: '"Ide, portanto, fazei discípulos de todas as nações, batizando-os em nome do Pai, e do Filho, e do Espírito Santo..."', teaching: 'A Grande Comissão missionária confiada por Cristo à igreja até a consumação dos séculos', book: 'Mateus', reference: 'Mateus 28:19-20', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Porque o Filho do Homem veio buscar e salvar o perdido."', teaching: 'A declaração de propósito salvífico de Jesus na casa de Zaqueu', book: 'Lucas', reference: 'Lucas 19:10', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Porque Deus amou ao mundo de tal maneira que deu o seu Filho unigênito, para que todo o que nele crê não pereça, mas tenha a vida eterna."', teaching: 'O resumo central do evangelho: amor do Pai, sacrifício do Filho e salvação pela fé', book: 'João', reference: 'João 3:16', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"E conhecereis a verdade, e a verdade vos libertará."', teaching: 'A verdadeira liberdade espiritual obtida ao permanecer na Palavra de Cristo', book: 'João', reference: 'João 8:32', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Eu sou o caminho, e a verdade, e a vida; ninguém vem ao Pai senão por mim."', teaching: 'A exclusividade de Jesus Cristo como único caminho de acesso a Deus', book: 'João', reference: 'João 14:6', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Se me amais, guardareis os meus mandamentos."', teaching: 'A obediência amorosa como fruto genuíno do amor a Cristo', book: 'João', reference: 'João 14:15', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"Santifica-os na verdade; a tua palavra é a verdade."', teaching: 'A oração sacerdotal de Jesus ligando a santificação do crente às Escrituras', book: 'João', reference: 'João 17:17', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { quote: '"Mas recebereis poder, ao descer sobre vós o Espírito Santo, e sereis minhas testemunhas..."', teaching: 'A capacitação pentecostal do Espírito Santo para o testemunho mundial', book: 'Atos dos Apóstolos', reference: 'Atos 1:8', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'facil' },
  { quote: '"Antes, importa obedecer a Deus do que aos homens."', teaching: 'O princípio da liberdade de consciência quando leis humanas contrariam a ordem divina', book: 'Atos dos Apóstolos', reference: 'Atos 5:29', testament: 'Novo Testamento', category: 'Evangelhos & Atos', difficulty: 'medio' },
  { quote: '"Pois não me envergonho do evangelho, porque é o poder de Deus para a salvação de todo aquele que crê..."', teaching: 'A suficiência salvífica do evangelho tanto para judeus como para gentios', book: 'Romanos', reference: 'Romanos 1:16', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Pois todos pecaram e carecem da glória de Deus, sendo justificados gratuitamente, por sua graça..."', teaching: 'A universalidade do pecado e a justificação gratuita em Cristo Jesus', book: 'Romanos', reference: 'Romanos 3:23-24', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Sabemos que todas as coisas cooperam para o bem daqueles que amam a Deus..."', teaching: 'A providência soberana de Deus em favor dos chamados segundo o Seu propósito', book: 'Romanos', reference: 'Romanos 8:28', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Portanto, quer comais, quer bebais ou façais outra coisa qualquer, fazei tudo para a glória de Deus."', teaching: 'A integração de todo estilo de vida, alimentação e hábitos ao culto cristão', book: '1 Coríntios', reference: '1 Coríntios 10:31', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"Agora, pois, permanecem a fé, a esperança e o amor, estes três; porém o maior destes é o amor."', teaching: 'A supremacia eterna do amor ágape acima dos dons temporários', book: '1 Coríntios', reference: '1 Coríntios 13:13', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Logo, já não sou eu quem vive, mas Cristo vive em mim..."', teaching: 'A identificação espiritual do crente crucificado com Cristo pela fé', book: 'Gálatas', reference: 'Gálatas 2:20', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'medio' },
  { quote: '"Tudo posso naquele que me fortalece."', teaching: 'O contentamento cristão tanto na fartura quanto na escassez pela força de Cristo', book: 'Filipenses', reference: 'Filipenses 4:13', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Porquanto há um só Deus e um só Mediador entre Deus e os homens, Cristo Jesus, homem."', teaching: 'A mediação exclusiva e suficiente de Jesus entre Deus e a humanidade', book: '1 Timóteo', reference: '1 Timóteo 2:5', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Toda a Escritura é inspirada por Deus e útil para o ensino, para a repreensão, para a correção, para a educação na justiça."', teaching: 'A inspiração plenária e utilidade prática integral da Bíblia Sagrada', book: '2 Timóteo', reference: '2 Timóteo 3:16', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Portanto, resta um repouso sabático para o povo de Deus."', teaching: 'A permanência do descanso sabático (sabbatismos) para os crentes na nova aliança', book: 'Hebreus', reference: 'Hebreus 4:9', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'dificil' },
  { quote: '"Se confessarmos os nossos pecados, ele é fiel e justo para nos perdoar os pecados e nos purificar de toda injustiça."', teaching: 'A promessa segura de perdão imediato e purificação ao pecador arrependido', book: '1 João', reference: '1 João 1:9', testament: 'Novo Testamento', category: 'Epístolas', difficulty: 'facil' },
  { quote: '"Eis que vem com as nuvens, e todo olho o verá, até quantos o traspassaram."', teaching: 'A visibilidade universal e literal da Segunda Vinda de Cristo', book: 'Apocalipse', reference: 'Apocalipse 1:7', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'facil' },
  { quote: '"Eis que estou à porta e bato; se alguém ouvir a minha voz e abrir a porta, entrarei em sua casa..."', teaching: 'O apelo pessoal e amoroso de Cristo à igreja de Laodiceia para comunhão íntima', book: 'Apocalipse', reference: 'Apocalipse 3:20', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'facil' },
  { quote: '"Aqui está a perseverança dos santos, os que guardam os mandamentos de Deus e a fé em Jesus."', teaching: 'A fidelidade equilibrada do povo do fim: obediência aos mandamentos e fé salvadora em Jesus', book: 'Apocalipse', reference: 'Apocalipse 14:12', testament: 'Novo Testamento', category: 'Doutrina Adventista', difficulty: 'medio' },
  { quote: '"Eis que venho sem demora, e comigo está o galardão que tenho para retribuir a cada um segundo as suas obras."', teaching: 'A proclamação final de Jesus anunciando Sua vinda iminente com a recompensa eterna', book: 'Apocalipse', reference: 'Apocalipse 22:12', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', difficulty: 'medio' },
];

export function generateVerseQuestions(): RawQuestionInput[] {
  const out: RawQuestionInput[] = [];

  for (let i = 0; i < VERSES.length; i++) {
    const v = VERSES[i];
    const others = VERSES.filter((x) => x.reference !== v.reference);
    const sameTest = others.filter((x) => x.testament === v.testament);
    const pool = sameTest.length >= 4 ? sameTest : others;
    const pick = (offset: number) => pool[(i * 5 + offset) % pool.length];

    // Q1: Referência do versículo
    const refPool = Array.from(new Set(others.map((x) => x.reference)));
    out.push({
      question: `Em qual passagem bíblica está registrada a declaração: ${v.quote}?`,
      correct: v.reference,
      distractors: [
        refPool[(i * 3 + 1) % refPool.length],
        refPool[(i * 3 + 7) % refPool.length],
        refPool[(i * 3 + 13) % refPool.length],
      ],
      difficulty: v.difficulty === 'facil' ? 'medio' : 'dificil',
      book: v.book,
      testament: v.testament,
      category: v.category,
      reference: v.reference,
      explanation: `Esse texto encontra-se em ${v.reference} (${v.book}) e ensina: ${v.teaching.toLowerCase()}.`,
    });

    // Q2: Ensino / sentido teológico
    out.push({
      question: `Qual é o ensino principal comunicado pelo texto bíblico de ${v.reference} (${v.quote})?`,
      correct: v.teaching,
      distractors: [pick(2).teaching, pick(6).teaching, pick(10).teaching],
      difficulty: v.difficulty,
      book: v.book,
      testament: v.testament,
      category: v.category,
      reference: v.reference,
      explanation: `Na mensagem de ${v.reference}, Deus destaca: ${v.teaching.toLowerCase()}.`,
    });
  }

  return out;
}
