import type { Difficulty, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface DoctrineSpec {
  number: number;
  title: string;
  coreTeaching: string;
  contrastFalse: [string, string, string];
  reference: string;
  book: string;
  testament: Testament;
  difficulty: Difficulty;
  explanation: string;
}

const DOCTRINES_28: DoctrineSpec[] = [
  {
    number: 1,
    title: 'As Escrituras Sagradas',
    coreTeaching: 'São a infalível revelação da vontade de Deus, padrão de caráter, prova de experiência e regra definitiva de fé e prática',
    contrastFalse: [
      'São apenas registros culturais antigos que dependem da tradição eclesiástica para ter autoridade',
      'Aplicam-se somente ao Antigo Israel e não têm mais valor normativo hoje',
      'Devem ser subordinadas às revelações pós-apostólicas de concílios humanos',
    ],
    reference: '2 Timóteo 3:16-17; 2 Pedro 1:20-21; Salmos 119:105',
    book: '2 Timóteo',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A 1ª Crença Fundamental adventista reafirma o princípio Sola Scriptura: toda a Escritura é inspirada por Deus e é a autoridade suprema.',
  },
  {
    number: 2,
    title: 'A Trindade',
    coreTeaching: 'Há um só Deus: Pai, Filho e Espírito Santo, uma unidade de três Pessoas coeternas',
    contrastFalse: [
      'Há três deuses independentes com vontades e propósitos distintos',
      'Somente o Pai é eterno, enquanto o Filho e o Espírito foram criados depois',
      'Deus é uma energia impessoal sem distinção de Pessoas na Divindade',
    ],
    reference: 'Deuteronômio 6:4; Mateus 28:19; 2 Coríntios 13:13',
    book: 'Mateus',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A Bíblia revela um único Deus subsistindo eternamente em três Pessoas divinas: Pai, Filho e Espírito Santo.',
  },
  {
    number: 3,
    title: 'O Pai',
    coreTeaching: 'É o Criador, Mantenedor, Soberano de toda a criação, justo, santo, misericordioso e clemente',
    contrastFalse: [
      'É severo e vingativo, enquanto apenas Jesus ama a humanidade',
      'Criou o mundo e depois o abandonou às leis cegas do acaso',
      'Deixou de se relacionar pessoalmente com a humanidade após a queda no Éden',
    ],
    reference: 'Gênesis 1:1; João 3:16; 1 João 4:8; Apocalipse 4:11',
    book: 'João',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'As virtudes e os poderes revelados no Filho e no Espírito Santo manifestam também o caráter amoroso do Pai eterno.',
  },
  {
    number: 4,
    title: 'O Filho',
    coreTeaching: 'Deus o Filho eterno encarnou-Se em Jesus Cristo, viveu sem pecado, morreu vicariamente, ressuscitou e ministra no santuário celestial',
    contrastFalse: [
      'Tornou-Se divino apenas no batismo, antes sendo um profeta comum',
      'Assumiu apenas um corpo aparente, sem natureza humana real',
      'Encerrou todo o Seu ministério redentor ao ascender ao céu',
    ],
    reference: 'João 1:1-14; Filipenses 2:5-11; Hebreus 7:25',
    book: 'João',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'Jesus Cristo é verdadeiro Deus e verdadeiro homem, nosso único Salvador, sacrifício perfeito e Sumo Sacerdote.',
  },
  {
    number: 5,
    title: 'O Espírito Santo',
    coreTeaching: 'Pessoa divina ativa na criação, na encarnação e inspiração, que convence do pecado, regenera e concede dons espirituais à igreja',
    contrastFalse: [
      'É apenas uma força elétrica ou influência simbólica sem personalidade',
      'Atua somente no Novo Testamento, estando ausente no Antigo Testamento',
      'Opera independentemente da Palavra de Deus e do sacrifício de Cristo',
    ],
    reference: 'Gênesis 1:2; João 16:7-13; Atos 1:8; 2 Pedro 1:21',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'O Espírito Santo é a terceira Pessoa da Divindade, enviado por Cristo para guiar os crentes em toda a verdade.',
  },
  {
    number: 6,
    title: 'A Criação',
    coreTeaching: 'Deus criou o universo, a Terra, os seres vivos e a humanidade em seis dias literais e recentes, descansando no sétimo dia',
    contrastFalse: [
      'Utilizou milhões de anos de morte e evolução antes da queda de Adão',
      'O relato de Gênesis 1 é apenas uma alegoria poética sem valor histórico',
      'A matéria sempre existiu coeterna com Deus',
    ],
    reference: 'Gênesis 1–2; Êxodo 20:8-11; Salmos 33:6, 9; Hebreus 11:3',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'A doutrina adventista ensina a criação recente em seis dias literais de 24 horas e o memorial do sábado no sétimo dia.',
  },
  {
    number: 7,
    title: 'A Natureza Humana',
    coreTeaching: 'O ser humano foi criado à imagem de Deus como unidade indivisível de corpo, mente e espírito, mas caiu em pecado tornando-se mortal',
    contrastFalse: [
      'O homem possui uma alma imortal independente que sobrevive consciente após a morte do corpo',
      'A imagem de Deus significa apenas que o corpo humano nunca se cansava',
      'A humanidade nasceu naturalmente santa e isenta dos efeitos do pecado de Adão',
    ],
    reference: 'Gênesis 1:26-27; 2:7; Romanos 5:12; 1 Tessalonicenses 5:23',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'Em Gênesis 2:7, pó da terra + fôlego de vida = alma vivente (o ser inteiro), e não uma alma separada que entra no corpo.',
  },
  {
    number: 8,
    title: 'O Grande Conflito',
    coreTeaching: 'Toda a humanidade está envolvida em um conflito cósmico entre Cristo e Satanás quanto ao caráter de Deus, Sua lei e Sua soberania',
    contrastFalse: [
      'O mal teve origem em uma falha na criação original feita por Deus',
      'Satanás e Deus possuem poder igual e disputarão eternamente sem vitória final',
      'O pecado é apenas uma ilusão psicológica humana sem adversário espiritual real',
    ],
    reference: 'Isaías 14:12-14; Ezequiel 28:12-17; Apocalipse 12:7-9',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'O conflito iniciou-se no Céu com a rebelião de Lúcifer e terminará com a plena vindicação do amor e da justiça de Deus.',
  },
  {
    number: 9,
    title: 'A Vida, Morte e Ressurreição de Cristo',
    coreTeaching: 'Na vida de perfeita obediência, morte expiatória e ressurreição de Cristo, Deus proveu o único meio de expiação pelo pecado humano',
    contrastFalse: [
      'A morte de Cristo foi apenas um exemplo trágico de mártir político',
      'O sacrifício de Jesus perdoou apenas pecados passados, exigindo penitências pelos futuros',
      'A ressurreição de Jesus foi meramente espiritual ou simbólica na memória dos discípulos',
    ],
    reference: 'Romanos 3:24-26; 1 Coríntios 15:3-4, 20; 2 Coríntios 5:19-21',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'Pela morte substitutiva e ressurreição corporal de Jesus, o amor e a justiça de Deus triunfam plenamente.',
  },
  {
    number: 10,
    title: 'A Experiência da Salvação',
    coreTeaching: 'Pela graça, mediante a fé em Cristo, somos justificados gratuitamente, adotados como filhos e transformados pelo Espírito Santo',
    contrastFalse: [
      'Somos justificados combinando méritos de nossas próprias obras com a graça divina',
      'A salvação garante imunidade contra toda queda mesmo sem permanecer em Cristo',
      'O novo nascimento ocorre automaticamente no batismo infantil sem fé pessoal',
    ],
    reference: 'Efésios 2:8-10; Romanos 3:21-26; João 3:3-8',
    book: 'Efésios',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A salvação é dom gratuito da graça pela fé; as boas obras são fruto da salvação recebida, nunca moeda de compra.',
  },
  {
    number: 11,
    title: 'Crescimento em Cristo',
    coreTeaching: 'Na cruz Jesus triunfou sobre os poderes das trevas; caminhamos diariamente nEle em oração, estudo bíblico, culto e serviço amoroso',
    contrastFalse: [
      'A vida cristã termina no momento da conversão sem necessidade de crescimento contínuo',
      'A vitória sobre as tentações depende exclusivamente de força de vontade isolada',
      'O cristão deve se isolar em mosteiros para evitar todo contato com o mundo',
    ],
    reference: 'Colossenses 1:13-14; 2:6-15; 2 Pedro 3:18; Salmos 1:1-3',
    book: 'Colossenses',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Aprovada em 2005 como Crença nº 11, destaca a vitória constante em Jesus mediante comunhão diária e testemunho.',
  },
  {
    number: 12,
    title: 'A Igreja',
    coreTeaching: 'É a comunidade de crentes que confessam Jesus Cristo como Senhor e Salvador, chamada para adorar, instruir, servir e proclamar o evangelho',
    contrastFalse: [
      'É apenas um edifício físico ou uma instituição política terrena',
      'Possui autoridade para alterar os mandamentos divinos conforme a época',
      'Exclui a participação missionária dos membros leigos',
    ],
    reference: 'Mateus 16:18; Efésios 4:11-16; 1 Pedro 2:9',
    book: 'Efésios',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A igreja é o corpo de Cristo, família de Deus na Terra unida pela fé, esperança e missão evangélica.',
  },
  {
    number: 13,
    title: 'O Remanescente e Sua Missão',
    coreTeaching: 'No tempo do fim, um remanescente chamado por Deus guarda os mandamentos de Deus e a fé de Jesus, proclamando as três mensagens angélicas',
    contrastFalse: [
      'No tempo do fim não haverá nenhum povo fiel visível guardando a lei de Deus',
      'O remanescente proclama que os mandamentos foram abolidos na cruz',
      'A missão final restringe-se a uma única nação étnica',
    ],
    reference: 'Apocalipse 12:17; 14:6-12; 18:1-4',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Apocalipse 12:17 e 14:12 identificam o remanescente pela fidelidade aos mandamentos de Deus e à fé de Jesus, anunciando a hora do juízo.',
  },
  {
    number: 14,
    title: 'Unidade no Corpo de Cristo',
    coreTeaching: 'A igreja é um corpo com muitos membros chamados de toda nação, tribo, língua e povo, iguais em Cristo sem preconceitos',
    contrastFalse: [
      'A unidade exige suprimir dons individuais ou privilegiar certas culturas sobre outras',
      'Diferenças sociais e étnicas permanecem como hierarquias espirituais na igreja',
      'Somente líderes ordenados formam o corpo espiritual de Cristo',
    ],
    reference: 'João 17:20-23; Gálatas 3:28; Efésios 4:3-6',
    book: 'Gálatas',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Em Cristo somos todos um; a unidade verdadeira brota do mesmo Espírito e da mesma Palavra.',
  },
  {
    number: 15,
    title: 'O Batismo',
    coreTeaching: 'É por imersão na água após instrução, arrependimento e fé pessoal em Jesus, simbolizando morte para o pecado e ressurreição para nova vida',
    contrastFalse: [
      'Deve ser ministrado por aspersão em recém-nascidos antes da consciência moral',
      'É apenas um rito opcional sem significado espiritual bíblico',
      'Salva automaticamente o indivíduo mesmo sem arrependimento',
    ],
    reference: 'Mateus 28:19-20; Romanos 6:1-6; Atos 2:38; 8:36-38',
    book: 'Romanos',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A palavra grega baptizo significa mergulhar/imergir, simbolizando sepultamento com Cristo e novo nascimento.',
  },
  {
    number: 16,
    title: 'A Ceia do Senhor',
    coreTeaching: 'Participação nos emblemas do corpo e sangue de Jesus (pão ázimo e suco de uva não fermentado), precedida pelo rito do lava-pés',
    contrastFalse: [
      'O pão e o vinho alcoólico transformam-se literalmente na carne e sangue físicos de Cristo',
      'O lava-pés foi um costume cultural sem relevância espiritual para a igreja hoje',
      'Somente o clero pode participar do cálice durante a comunhão',
    ],
    reference: 'João 13:1-17; Mateus 26:26-29; 1 Coríntios 11:23-30',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Os adventistas praticam a comunhão aberta a crentes batizados e consagrados, com lava-pés (humildade), pão sem fermento e suco puro de uva.',
  },
  {
    number: 17,
    title: 'Dons e Ministérios Espirituais',
    coreTeaching: 'Deus concede dons espirituais a cada membro para o serviço amoroso, edificação da igreja e cumprimento da missão até a volta de Cristo',
    contrastFalse: [
      'Os dons espirituais cessaram totalmente no século I após a morte dos apóstolos',
      'Apenas o dom de falar línguas estrangeiras prova a presença do Espírito Santo',
      'Dons espirituais destinam-se ao prestígio pessoal de quem os recebe',
    ],
    reference: 'Romanos 12:4-8; 1 Coríntios 12:7-11; Efésios 4:11-16',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Todos os dons são concedidos pelo Espírito segundo Sua vontade visando o serviço ao próximo e a maturidade da igreja.',
  },
  {
    number: 18,
    title: 'O Dom de Profecia',
    coreTeaching: 'É um dos dons do Espírito Santo e sinal identificador da igreja remanescente, manifestado no ministério de Ellen G. White sempre submetido à Bíblia',
    contrastFalse: [
      'Substitui ou coloca escritos proféticos posteriores acima das Escrituras Sagradas',
      'Desapareceu definitivamente após o livro de Apocalipse',
      'Dispensa o exame bíblico previsto em 1 Tessalonicenses 5:20-21 e Isaías 8:20',
    ],
    reference: 'Joel 2:28-29; Atos 2:17-18; Apocalipse 12:17; 19:10',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Os escritos de Ellen G. White são uma "luz menor para guiar à luz maior" (a Bíblia), jamais um acréscimo ao cânon bíblico.',
  },
  {
    number: 19,
    title: 'A Lei de Deus',
    coreTeaching: 'Os grandes princípios da lei moral de Deus estão incorporados nos Dez Mandamentos, são eternos, imutáveis e expressam o amor divino',
    contrastFalse: [
      'Os Dez Mandamentos foram cravados na cruz juntamente com as leis cerimoniais',
      'A graça cristã dispensa a obediência moral aos mandamentos de Deus',
      'Nove mandamentos continuam válidos, mas o quarto foi abolido ou transferido',
    ],
    reference: 'Êxodo 20:1-17; Mateus 5:17-19; Romanos 3:31; 7:12; Tiago 2:10-12',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'Obedecemos à Lei não para merecer a salvação, mas porque fomos salvos em Cristo e O amamos (João 14:15).',
  },
  {
    number: 20,
    title: 'O Sábado',
    coreTeaching: 'Após seis dias de criação, Deus descansou no sétimo dia e o santificou como memorial perpétuo da criação e sinal de santificação, de pôr do sol a pôr do sol',
    contrastFalse: [
      'Foi instituído apenas para os judeus no monte Sinai e abolido na ressurreição',
      'Pode ser substituído livremente pelo primeiro dia da semana (domingo)',
      'É observado apenas espiritualmente sem distinção de um dia específico de 24 horas',
    ],
    reference: 'Gênesis 2:1-3; Êxodo 20:8-11; Isaías 58:13-14; Marcos 2:27-28; Lucas 4:16',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'O sábado bíblico (sexta-feira ao pôr do sol até sábado ao pôr do sol) celebra Deus como Criador e Redentor.',
  },
  {
    number: 21,
    title: 'Mordomia Cristã',
    coreTeaching: 'Somos administradores de Deus em tempo, talentos, corpo e recursos, devolvendo fielmente os dízimos (10%) e ofertas voluntárias',
    contrastFalse: [
      'O dízimo era apenas um imposto civil do Israel antigo sem aplicação cristã',
      'Nossos bens materiais nos pertencem absolutamente sem responsabilidade diante de Deus',
      'Dar ofertas substitui a necessidade de fidelidade no dízimo santo',
    ],
    reference: 'Levítico 27:30; Malaquias 3:8-12; Mateus 23:23; 2 Coríntios 9:7',
    book: 'Malaquias',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'A devolução do dízimo reconhece Deus como Criador e Provedor e sustenta o ministério de pregação do evangelho.',
  },
  {
    number: 22,
    title: 'Conduta Cristã',
    coreTeaching: 'Como filhos de Deus, cultivamos mente pura, modéstia, abstinência de álcool, tabaco e alimentos imundos, e escolhas que honrem o corpo como templo do Espírito',
    contrastFalse: [
      'Os hábitos de saúde e lazer não têm relação alguma com a vida espiritual',
      'A proibição de carnes imundas em Levítico 11 existia antes somente como símbolo cerimonial temporário',
      'A liberdade cristã permite qualquer hábito prejudicial desde que com moderação',
    ],
    reference: 'Levítico 11; 1 Coríntios 6:19-20; 10:31; Filipenses 4:8; Romanos 12:1-2',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'A reforma de saúde adventista promove bem-estar integral (físico, mental e espiritual) para honra de Deus e serviço ao próximo.',
  },
  {
    number: 23,
    title: 'O Matrimônio e a Família',
    coreTeaching: 'Instituído por Deus no Éden como união vitalícia de amor entre um homem e uma mulher, refletindo a aliança de Cristo com Sua igreja',
    contrastFalse: [
      'É apenas um contrato civil recente criado por convenção social',
      'Não tem caráter sagrado nem exige fidelidade mútua',
      'Os filhos não devem ser instruídos espiritualmente no lar',
    ],
    reference: 'Gênesis 2:18-24; Mateus 19:4-6; Efésios 5:22-33',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'O lar cristão é o primeiro núcleo de discipulado, fundamentado no respeito mútuo, fidelidade e amor abnegado.',
  },
  {
    number: 24,
    title: 'O Ministério de Cristo no Santuário Celestial',
    coreTeaching: 'Há um santuário no Céu onde Cristo intercede por nós; em 1844, ao fim dos 2.300 dias proféticos, Ele iniciou o juízo investigativo no Lugar Santíssimo',
    contrastFalse: [
      'Não existe santuário celestial real, sendo apenas uma metáfora sem ministério contínuo de Cristo',
      'O juízo investigativo só ocorre depois da segunda vinda de Jesus',
      'Os 2.300 dias de Daniel 8:14 representam apenas 2.300 dias literais da antiguidade',
    ],
    reference: 'Daniel 8:14; Hebreus 8:1-5; 9:23-24; Apocalipse 11:19; 14:7',
    book: 'Hebreus',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Esta é uma doutrina distintiva adventista: pelo princípio dia-ano (Nm 14:34; Ez 4:6), os 2.300 anos (457 a.C. a 1844 d.C.) culminaram no Dia da Expiação antitípico.',
  },
  {
    number: 25,
    title: 'A Segunda Vinda de Cristo',
    coreTeaching: 'É a bendita esperança da igreja: será literal, pessoal, visível a todo olho e audível, quando os justos mortos ressuscitarão e os justos vivos serão transformados',
    contrastFalse: [
      'Ocorrerá de modo secreto e invisível em um arrebatamento silencioso antes da tribulação',
      'Acontece apenas espiritualmente no coração de cada crente na conversão',
      'Já ocorreu historicamente no ano 70 d.C.',
    ],
    reference: 'Mateus 24:27, 30; Atos 1:11; 1 Tessalonicenses 4:16-17; Apocalipse 1:7',
    book: '1 Tessalonicenses',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'Ninguém sabe o dia nem a hora exatos, mas os sinais proféticos mostram que a volta gloriosa e visível de Jesus está próxima.',
  },
  {
    number: 26,
    title: 'Morte e Ressurreição',
    coreTeaching: 'O salário do pecado é a morte; até a ressurreição, os mortos permanecem em estado inconsciente semelhante ao sono, aguardando o chamado de Cristo',
    contrastFalse: [
      'As almas dos justos vão imediatamente ao céu e os ímpios queimam no inferno no instante da morte',
      'Os mortos podem se comunicar com os vivos para orientar decisões humanas',
      'Não haverá ressurreição corporal literal, apenas sobrevivência espiritual',
    ],
    reference: 'Eclesiastes 9:5-6; Salmos 146:4; João 11:11-14; 1 Tessalonicenses 4:13-17',
    book: 'Eclesiastes',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'Somente Deus possui imortalidade inerente (1 Tm 6:16); os salvos receberão a imortalidade na ressurreição por ocasião da volta de Jesus.',
  },
  {
    number: 27,
    title: 'O Milênio e o Fim do Pecado',
    coreTeaching: 'Durante mil anos após a segunda vinda, os santos reinarão com Cristo no Céu enquanto a Terra ficará desolada; ao fim, os ímpios ressuscitarão e serão destruídos eternamente',
    contrastFalse: [
      'Haverá mil anos de paz terrena com oportunidades de segunda conversão na Terra',
      'Os ímpios serão atormentados conscientemente em fogo que nunca se apaga por toda a eternidade',
      'O milênio já está acontecendo hoje através de governos cristãos terrenos',
    ],
    reference: 'Apocalipse 20; Jeremias 4:23-26; Malaquias 4:1-3; 2 Pedro 3:10',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Na teologia bíblica adventista, o milênio ocorre no Céu após a 1ª ressurreição, e a 2ª morte ao final aniquila completamente o pecado, Satanás e os impenitentes.',
  },
  {
    number: 28,
    title: 'A Nova Terra',
    coreTeaching: 'Deus recriará a Terra livre do pecado, dor e morte para ser o lar eterno dos redimidos, onde viveremos face a face com Ele para sempre',
    contrastFalse: [
      'Os salvos viverão eternamente como espíritos etéreos em nuvens fora de qualquer mundo físico',
      'O planeta Terra será destruído para sempre sem restauração futura',
      'A vida na eternidade será apenas contemplação estática sem atividades reais',
    ],
    reference: 'Isaías 65:17-25; 2 Pedro 3:13; Apocalipse 21:1-5; 22:1-5',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'A promessa final das Escrituras culmina na restauração perfeita do Éden nesta Terra renovada, habitada pela justiça.',
  },
];

const DOCTRINE_TITLES = DOCTRINES_28.map((d) => d.title);

export function generateAdventist28Questions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const d of DOCTRINES_28) {
    // Q1: Core teaching comprehension
    result.push({
      question: `Na compreensão adventista das Escrituras sobre "${d.title}", qual afirmação é biblicamente correta?`,
      options: [d.coreTeaching, d.contrastFalse[0], d.contrastFalse[1], d.contrastFalse[2]],
      correctIndex: 0,
      difficulty: d.difficulty,
      book: d.book,
      testament: d.testament,
      category: 'Doutrina Adventista',
      reference: d.reference,
      explanation: d.explanation,
    });

    // Q2: Identify the doctrine title from its core summary
    const [dt1, dt2, dt3] = pickDistractors(DOCTRINE_TITLES, d.title, `doc:${d.number}`);
    result.push({
      question: `Qual das 28 Crenças Fundamentais adventistas ensina diretamente que: "${d.coreTeaching}"?`,
      options: [d.title, dt1, dt2, dt3],
      correctIndex: 0,
      difficulty: d.difficulty === 'facil' ? 'medio' : 'dificil',
      book: d.book,
      testament: d.testament,
      category: 'Doutrina Adventista',
      reference: d.reference,
      explanation: `Trata-se da crença sobre ${d.title} (Crença Fundamental nº ${d.number}), fundamentada em ${d.reference}.`,
    });

    // Q3: Doctrine number or biblical foundation
    const [r1, r2, r3] = pickDistractors(
      DOCTRINES_28.map((x) => x.reference),
      d.reference,
      `docref:${d.number}`
    );
    result.push({
      question: `Qual conjunto de referências bíblicas sustenta diretamente a doutrina adventista sobre "${d.title}"?`,
      options: [d.reference, r1, r2, r3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: d.book,
      testament: d.testament,
      category: 'Doutrina Adventista',
      reference: d.reference,
      explanation: `${d.explanation} Referências principais: ${d.reference}.`,
    });
  }

  return result;
}
