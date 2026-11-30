import type { Difficulty, QuestionCategory, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface SceneSpec {
  title: string;
  answer: string;
  detail: string;
  book: string;
  testament: Testament;
  category: QuestionCategory;
  reference: string;
  difficulty: Difficulty;
  distractorPool?: string[];
}

const SCENES: SceneSpec[] = [
  { title: 'O sinal da aliança após o Dilúvio', answer: 'O arco-íris nas nuvens', detail: 'Deus estabeleceu que jamais destruiria novamente toda a carne por meio de um dilúvio universal', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 9:12-16', difficulty: 'facil' },
  { title: 'A confusão das línguas', answer: 'Torre de Babel', detail: 'Os homens tentaram edificar uma cidade e uma torre cujo cume chegasse aos céus na terra de Sinar', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 11:1-9', difficulty: 'facil' },
  { title: 'O sonho da escada até o céu', answer: 'Em Betel (Luz)', detail: 'Jacó viu anjos de Deus subindo e descendo e chamou o lugar de Casa de Deus', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 28:12-19', difficulty: 'facil' },
  { title: 'A venda de José pelos irmãos', answer: 'Vinte moedas de prata', detail: 'Os irmãos de José o venderam a mercadores ismaelitas/midianitas que desciam para o Egito', book: 'Gênesis', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Gênesis 37:28', difficulty: 'medio' },
  { title: 'O sinal da Páscoa no Egito', answer: 'Sangue de um cordeiro sem defeito nos umbrais e na verga das portas', detail: 'O anjo destruidor passou por cima das casas marcadas, protegendo os primogênitos de Israel', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 12:5-13', difficulty: 'facil' },
  { title: 'O alimento enviado diariamente no deserto', answer: 'Maná, que caía em dobro na sexta-feira e não caía no sábado', detail: 'Deus instruiu o povo sobre o repouso do sábado antes mesmo da proclamação do Sinai', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 16:22-30', difficulty: 'facil' },
  { title: 'O móvel sagrado no Lugar Santíssimo', answer: 'A Arca da Aliança com o propiciatório e as tábuas da Lei', detail: 'Simbolizava o trono de Deus fundamentado em Sua justiça e misericórdia', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 25:10-22', difficulty: 'facil' },
  { title: 'A primeira praga do Egito', answer: 'As águas do rio Nilo transformadas em sangue', detail: 'Todas as águas do Egito ficaram inutilizáveis e os peixes morreram', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 7:19-21', difficulty: 'facil' },
  { title: 'A décima praga do Egito', answer: 'A morte dos primogênitos', detail: 'Levou Faraó a finalmente liberar o povo de Israel do Egito na noite da Páscoa', book: 'Êxodo', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Êxodo 12:29-31', difficulty: 'facil' },
  { title: 'O objeto da cura no deserto', answer: 'Uma serpente de bronze sobre uma haste', detail: 'Todo o que olhava com fé para a serpente levantada era curado da picada mortal', book: 'Números', testament: 'Antigo Testamento', category: 'Pentateuco', reference: 'Números 21:8-9; João 3:14', difficulty: 'medio' },
  { title: 'A travessia miraculosa sob Josué', answer: 'As águas do rio Jordão estancaram enquanto os sacerdotes carregavam a Arca', detail: 'Doze pedras foram erguidas em Gilgal como memorial da travessia em seco', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 3:14-17; 4:1-9', difficulty: 'medio' },
  { title: 'A conquista de Jericó', answer: 'Marcharam ao redor uma vez por seis dias e sete vezes no sétimo dia', detail: 'Ao toque das trombetas e ao clamor do povo, as muralhas ruíram', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 6:3-20', difficulty: 'facil' },
  { title: 'A oração de Josué na batalha de Gibeão', answer: 'O sol e a lua detiveram seu curso por quase um dia inteiro', detail: 'O Senhor pelejou por Israel concedendo tempo para completar a vitória', book: 'Josué', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Josué 10:12-14', difficulty: 'medio' },
  { title: 'A prova dos guerreiros de Gideão', answer: 'Beberam água levando-a à boca com a mão sem se ajoelhar', detail: 'Apenas trezentos homens permaneceram vigilantes e foram escolhidos por Deus', book: 'Juízes', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Juízes 7:5-7', difficulty: 'medio' },
  { title: 'O retorno da arca após a derrota em Afeca', answer: 'Os filisteus devolveram a arca sobre um carro novo puxado por duas vacas', detail: 'A presença da arca causara juízo sobre Dagom e tumores nas cidades filisteias', book: '1 Samuel', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Samuel 5–6', difficulty: 'dificil' },
  { title: 'O pedido do jovem rei Salomão em Gibeão', answer: 'Um coração compreensivo para discernir entre o bem e o mal', detail: 'Por não pedir riquezas nem longa vida, Deus lhe concedeu sabedoria, riquezas e glória', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 3:5-14', difficulty: 'facil' },
  { title: 'O confronto no Monte Carmelo', answer: 'Caiu fogo do céu consumindo o holocausto encharcado de água', detail: 'Todo o povo caiu com o rosto em terra clamando: "O Senhor é Deus!"', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 18:36-39', difficulty: 'facil' },
  { title: 'A revelação a Elias no Monte Horebe', answer: 'Um cicio tranquilo e suave após o vento, o terremoto e o fogo', detail: 'Deus consolou o profeta mostrando que havia sete mil fiéis que não dobraram os joelhos a Baal', book: '1 Reis', testament: 'Antigo Testamento', category: 'Históricos', reference: '1 Reis 19:11-18', difficulty: 'medio' },
  { title: 'O decreto libertador do rei persa Ciro', answer: 'Autorizou os judeus a retornarem e reconstruírem a Casa do Senhor em Jerusalém', detail: 'Cumpriu a profecia de Isaías e os setenta anos anunciados por Jeremias', book: 'Esdras', testament: 'Antigo Testamento', category: 'Históricos', reference: 'Esdras 1:1-4; Isaías 44:28', difficulty: 'medio' },
  { title: 'A interpretação da estátua de Nabucodonosor', answer: 'Cabeça de ouro (Babilônia), peito de prata (Medo-Pérsia), ventre de bronze (Grécia) e pernas de ferro (Roma)', detail: 'A pedra cortada sem auxílio de mãos representa o Reino eterno de Deus que destruirá todos os impérios', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 2:31-45', difficulty: 'facil' },
  { title: 'As palavras escritas na parede no banquete de Belsazar', answer: 'MENE, MENE, TEQUEL e PARSIM', detail: 'Anunciavam que o reino babilônico fora pesado na balança, achado em falta e entregue aos medos e persas', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 5:25-28', difficulty: 'medio' },
  { title: 'A visão dos quatro grandes animais em Daniel 7', answer: 'Leão com asas, urso com três costelas, leopardo com quatro cabeças e quarto animal terrível', detail: 'Correspondem em paralelo profético aos impérios mundiais até o juízo celestial no Anciente de Dias', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 7:1-14', difficulty: 'medio' },
  { title: 'O início do período das 70 semanas e dos 2.300 dias', answer: 'O decreto de Artaxerxes para restaurar e edificar Jerusalém em 457 a.C.', detail: 'Permitiu calcular com precisão o batismo e o sacrifício do Messias e o término em 1844', book: 'Daniel', testament: 'Antigo Testamento', category: 'Apocalipse & Profecia', reference: 'Daniel 9:24-27; Esdras 7', difficulty: 'dificil' },
  { title: 'O primeiro milagre público de Jesus', answer: 'Transformar água em vinho puro nas bodas de Caná da Galileia', detail: 'Manifestou Sua glória e Seus discípulos creram nEle', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 2:1-11', difficulty: 'facil' },
  { title: 'A multiplicação dos pães e peixes', answer: 'Alimentou cinco mil homens com cinco pães de cevada e dois peixinhos', detail: 'Ainda sobraram doze cestos cheios de pedaços recolhidos', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 6:5-14; Mateus 14:17-21', difficulty: 'facil' },
  { title: 'A tentação de Jesus no deserto', answer: 'Respondeu às três tentações citando "Está escrito" do livro de Deuteronômio', detail: 'Mostrou que o ser humano vive de toda palavra que procede da boca de Deus', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 4:1-11', difficulty: 'facil' },
  { title: 'A Transfiguração no monte', answer: 'Moisés e Elias apareceram conversando com Jesus glorificado', detail: 'Moisés representava os ressuscitados e Elias os trasladados ao céu no retorno de Cristo', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 17:1-8', difficulty: 'facil' },
  { title: 'A parábola do Bom Samaritano', answer: 'Um samaritano socorreu o homem assaltado após um sacerdote e um levita passarem de largo', detail: 'Ensinou que nosso próximo é qualquer pessoa necessitada ao nosso alcance', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 10:25-37', difficulty: 'facil' },
  { title: 'A parábola do Filho Pródigo', answer: 'O pai correu ao encontro do filho arrependido e celebrou com festa seu retorno', detail: 'Ilustra a alegria do Pai celestial quando um pecador se arrepende', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 15:11-32', difficulty: 'facil' },
  { title: 'A cura dos dez leprosos', answer: 'Apenas um deles, que era samaritano, voltou glorificando a Deus e agradecendo', detail: 'Jesus destacou a fé e a gratidão daquele estrangeiro', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 17:11-19', difficulty: 'facil' },
  { title: 'O lava-pés no Cenáculo', answer: 'Jesus lavou os pés dos discípulos deixando exemplo de serviço humilde', detail: 'Preparou os discípulos para a Santa Ceia com espírito de perdão e fraternidade', book: 'João', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'João 13:1-17', difficulty: 'facil' },
  { title: 'O véu do templo na morte de Jesus', answer: 'Rasgou-se em dois de alto a baixo', detail: 'Sinalizou o fim do sistema de sacrifícios cerimoniais e o acesso direto a Deus por Cristo', book: 'Mateus', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Mateus 27:51; Hebreus 10:19-20', difficulty: 'facil' },
  { title: 'A caminhada para Emaús', answer: 'Jesus ressuscitado explicou as Escrituras desde Moisés até os profetas aos dois discípulos', detail: 'Reconheceram o Senhor quando Ele partiu o pão diante deles', book: 'Lucas', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Lucas 24:13-35', difficulty: 'medio' },
  { title: 'O derramamento do Pentecostes', answer: 'Línguas como de fogo pousaram sobre os discípulos, que pregaram em idiomas compreensíveis aos peregrinos', detail: 'Cerca de três mil pessoas foram batizadas naquele mesmo dia após o sermão de Pedro', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 2:1-41', difficulty: 'facil' },
  { title: 'A cura do coxo na Porta Formosa', answer: 'Pedro disse: "Não tenho prata nem ouro, mas o que tenho te dou: em nome de Jesus Cristo, anda!"', detail: 'O homem entrou no templo andando, saltando e louvando a Deus', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 3:1-10', difficulty: 'facil' },
  { title: 'O Concílio de Jerusalém em Atos 15', answer: 'Decidiu não impor a circuncisão cerimonial aos convertidos gentios', detail: 'Reafirmou a salvação pela graça de Jesus Cristo para judeus e gentios igualmente', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 15:1-29', difficulty: 'medio' },
  { title: 'O discurso de Paulo no Areópago de Atenas', answer: 'Partiu do altar "Ao Deus Desconhecido" para anunciar o Criador e a ressurreição de Jesus', detail: 'Mostrou sabedoria missionária ao dialogar com filósofos estoicos e epicureus', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 17:22-31', difficulty: 'medio' },
  { title: 'A tempestade e o naufrágio rumo a Roma', answer: 'Todos os 276 ocupantes do navio chegaram salvos à ilha de Malta', detail: 'Um anjo assegurara a Paulo que nenhuma vida se perderia apesar do naufrágio', book: 'Atos dos Apóstolos', testament: 'Novo Testamento', category: 'Evangelhos & Atos', reference: 'Atos 27:22-44', difficulty: 'dificil' },
  { title: 'A tríplice mensagem angélica de Apocalipse 14', answer: 'Anuncia o evangelho eterno e a hora do juízo, a queda de Babilônia e a advertência contra a marca da besta', detail: 'Prepara um povo fiel em todo o mundo para a colheita final da volta de Cristo', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 14:6-12', difficulty: 'medio' },
  { title: 'A Nova Jerusalém descendo do céu', answer: 'Tem doze portas de pérolas com os nomes das doze tribos e doze fundamentos com os nomes dos apóstolos', detail: 'Não precisa de sol nem lua, pois a glória de Deus e o Cordeiro são a sua lâmpada', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 21:10-23', difficulty: 'medio' },
  { title: 'O rio e a árvore da vida na eternidade', answer: 'A árvore da vida dá doze frutos mensais e suas folhas são para a cura das nações', detail: 'Restaura plenamente o acesso ao Éden perdido no início de Gênesis', book: 'Apocalipse', testament: 'Novo Testamento', category: 'Apocalipse & Profecia', reference: 'Apocalipse 22:1-5', difficulty: 'medio' },
];

const SCENE_TITLES = SCENES.map((s) => s.title);
const SCENE_ANSWERS = SCENES.map((s) => s.answer);

export function generateSceneQuestions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const s of SCENES) {
    const [a1, a2, a3] = pickDistractors(SCENE_ANSWERS, s.answer, `sc_ans:${s.title}`);
    const [t1, t2, t3] = pickDistractors(SCENE_TITLES, s.title, `sc_tit:${s.title}`);

    // Q1: Event -> Answer
    result.push({
      question: `Sobre "${s.title}" nas Escrituras, o que aconteceu exatamente?`,
      options: [s.answer, a1, a2, a3],
      correctIndex: 0,
      difficulty: s.difficulty,
      book: s.book,
      testament: s.testament,
      category: s.category,
      reference: s.reference,
      explanation: `${s.detail} (${s.reference}).`,
    });

    // Q2: Detail -> Scene title
    result.push({
      question: `A qual episódio bíblico pertence este detalhe: "${s.detail}"?`,
      options: [s.title, t1, t2, t3],
      correctIndex: 0,
      difficulty: s.difficulty === 'facil' ? 'medio' : s.difficulty,
      book: s.book,
      testament: s.testament,
      category: s.category,
      reference: s.reference,
      explanation: `Esse detalhe faz parte de "${s.title}" (${s.reference}).`,
    });
  }

  return result;
}
