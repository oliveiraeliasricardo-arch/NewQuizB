import type { Difficulty, Testament } from '../../shared/types.ts';
import { pickDistractors, type RawQuestionInput } from './question-helper.ts';

interface BiblicalTeachingSpec {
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

const BIBLICAL_TEACHINGS: BiblicalTeachingSpec[] = [
  {
    number: 1,
    title: 'Autoridade e Suficiência das Escrituras Sagradas',
    coreTeaching: 'Toda a Escritura é inspirada por Deus e constitui a revelação infalível da Sua vontade, padrão de caráter e regra suprema de fé e prática',
    contrastFalse: [
      'A Escritura requer a interpretação oficial de concílios pós-apostólicos para definir dogmas obrigatórios além do texto bíblico',
      'Somente o Novo Testamento tem valor normativo hoje, pois o Antigo Testamento cumpriu seu papel apenas com Israel',
      'A revelação escrita deve ser equilibrada igualmente pela tradição oral acumulada ao longo dos séculos',
    ],
    reference: '2 Timóteo 3:16-17; 2 Pedro 1:20-21; Isaías 8:20',
    book: '2 Timóteo',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'Em 2 Timóteo 3:16-17 e Isaías 8:20, a Bíblia Sagrada estabelece a si mesma como única norma infalível de fé ("À lei e ao testemunho!").',
  },
  {
    number: 2,
    title: 'A Unidade da Divindade (Pai, Filho e Espírito Santo)',
    coreTeaching: 'Há um só Deus: Pai, Filho e Espírito Santo, uma unidade eterna de três Pessoas coeternas e iguais em natureza, poder e sabedoria',
    contrastFalse: [
      'Somente o Pai possui eternidade sem princípio, tendo o Filho sido gerado no tempo antes da fundação do mundo',
      'Deus é uma única Pessoa que apenas assume três papéis ou modos distintos sem coexistência pessoal simultânea',
      'O Espírito Santo é apenas a influência impessoal emitida pelo Pai, não uma Pessoa divina distinta',
    ],
    reference: 'Deuteronômio 6:4; Mateus 28:19; 2 Coríntios 13:13',
    book: 'Mateus',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'As Escrituras revelam um único Deus em Deuteronômio 6:4 subsistindo eternamente em três Pessoas distintas (Mateus 3:16-17; 28:19).',
  },
  {
    number: 3,
    title: 'Deus o Pai Eterno',
    coreTeaching: 'O Pai eterno é o Criador, Mantenedor e Soberano de toda a criação, justo, santo, misericordioso, paciente e abundante em amor',
    contrastFalse: [
      'No Antigo Testamento o Pai agiu exclusivamente com rigor punitivo, cabendo apenas ao Filho revelar misericórdia no Evangelho',
      'Após concluir os seis dias da criação, o Pai retirou-Se da história deixando o universo sob leis autônomas',
      'A justiça do Pai exigiu que o Filho convencesse um Deus irado a amar a humanidade caída',
    ],
    reference: 'Êxodo 34:6-7; João 3:16; 14:9; Apocalipse 4:11',
    book: 'João',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Jesus declarou: "Quem Me vê a Mim vê o Pai" (João 14:9), revelando que o amor de João 3:16 procede do próprio coração do Pai.',
  },
  {
    number: 4,
    title: 'Deus o Filho Encarnado e Sumo Sacerdote',
    coreTeaching: 'O Filho eterno encarnou-Se em Jesus Cristo, viveu sem pecado, morreu vicariamente na cruz, ressuscitou corporalmente e intercede no santuário celestial',
    contrastFalse: [
      'A natureza divina de Cristo só passou a existir após Sua ressurreição e exaltação à destra do Pai',
      'Na encarnação, Cristo assumiu apenas aparência humana externa sem partilhar realmente das tentações e fraquezas humanas',
      'Ao ascender ao céu, Cristo encerrou toda obra mediadora e expiatória em favor dos pecadores',
    ],
    reference: 'João 1:1-14; Filipenses 2:5-11; Hebreus 4:15; 7:25',
    book: 'Hebreus',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Cristo é plenamente Deus desde a eternidade (João 1:1; Miqueias 5:2) e verdadeiro homem, vivendo e intercedendo por nós no céu (Hebreus 7:25).',
  },
  {
    number: 5,
    title: 'Deus o Espírito Santo',
    coreTeaching: 'O Espírito Santo é uma Pessoa divina que atuou na criação e na inspiração bíblica, convence do pecado, regenera o coração e distribui dons à igreja',
    contrastFalse: [
      'O Espírito Santo iniciou Sua atuação somente no dia de Pentecostes, estando ausente da experiência dos profetas antigos',
      'A obra do Espírito Santo dispensa o estudo e a obediência às Escrituras para conduzir diretamente o crente',
      'As Escrituras descrevem o Espírito Santo apenas como símbolo literário da sabedoria do Pai sem vontade própria',
    ],
    reference: 'Gênesis 1:2; João 16:7-13; Atos 5:3-4; 2 Pedro 1:21',
    book: 'Atos dos Apóstolos',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Em Atos 5:3-4 mentir ao Espírito Santo equivale a mentir a Deus; Ele já atuava na criação (Gênesis 1:2) e na inspiração dos profetas (2 Pedro 1:21).',
  },
  {
    number: 6,
    title: 'A Criação em Seis Dias Literais',
    coreTeaching: 'Em seis dias literais e consecutivos, o Senhor criou os céus, a terra e toda a vida nela existente, descansando no sétimo dia como memorial perpétuo',
    contrastFalse: [
      'Os dias de Gênesis 1 simbolizam eras geológicas de milhões de anos marcadas por morte e evolução antes do pecado de Adão',
      'O relato da criação em Gênesis 1–2 é um poema mitológico sem relação com a semana literal do quarto mandamento',
      'A morte biológica já operava naturalmente sobre a terra antes da desobediência humana no Éden',
    ],
    reference: 'Gênesis 1–2; Êxodo 20:8-11; Salmos 33:6, 9; Romanos 5:12',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'Êxodo 20:11 liga diretamente os seis dias literais da Criação ("houve tarde e manhã") à semana de sete dias cujo memorial é o sábado.',
  },
  {
    number: 7,
    title: 'A Natureza Integral e Mortal do Ser Humano',
    coreTeaching: 'O ser humano foi formado à imagem de Deus como unidade indivisível de corpo, mente e fôlego de vida, não possuindo alma imortal separada que sobreviva consciente à morte',
    contrastFalse: [
      'Em Gênesis 2:7, Deus introduziu no corpo de barro uma alma imortal preexistente que se liberta consciente na morte',
      'O espírito que volta a Deus em Eclesiastes 12:7 mantém memória pessoal e consciência independente fora do corpo',
      'A imagem de Deus no ser humano foi totalmente extinta na queda sem possibilidade de restauração pelo evangelho',
    ],
    reference: 'Gênesis 2:7; Eclesiastes 12:7; 1 Tessalonicenses 5:23; 1 Timóteo 6:16',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'dificil',
    explanation: 'Pó da terra + fôlego de vida = alma vivente (o ser inteiro em Gênesis 2:7). Somente Deus possui imortalidade inerente (1 Timóteo 6:16).',
  },
  {
    number: 8,
    title: 'O Grande Conflito Cósmico',
    coreTeaching: 'Toda a criação observa o conflito cósmico entre Cristo e Satanás acerca do caráter de Deus, da justiça da Sua Lei e da Sua soberania sobre o universo',
    contrastFalse: [
      'A rebelião de Satanás decorreu de uma imperfeição original inevitável na criação angelical de Deus',
      'O bem e o mal são princípios eternos e coiguais que coexistirão em tensão perpétua mesmo na eternidade',
      'Após a cruz do Calvário, Satanás perdeu imediatamente toda influência e acesso para tentar os habitantes da Terra',
    ],
    reference: 'Isaías 14:12-14; Ezequiel 28:12-17; Jó 1–2; Apocalipse 12:7-12',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Ezequiel 28:15 revela que Lúcifer foi criado perfeito até se achar iniquidade nele; a cruz desmascarou Satanás diante do universo (Apocalipse 12:10-12).',
  },
  {
    number: 9,
    title: 'Vida, Morte Vicária e Ressurreição de Cristo',
    coreTeaching: 'Na vida sem pecado, morte substitutiva e ressurreição corporal de Jesus Cristo, Deus proveu o único sacrifício suficiente para expiar o pecado humano',
    contrastFalse: [
      'A morte de Jesus teve valor apenas como exemplo moral de coragem, não como sacrifício substitutivo pelo pecado',
      'A ressurreição de Cristo foi meramente espiritual, permanecendo Seu corpo físico na sepultura',
      'O sacrifício de Cristo apenas cancelou a culpa original de Adão, exigindo sacrifícios humanos ou penitências pelos demais pecados',
    ],
    reference: 'Isaías 53:4-6; Romanos 3:24-26; 1 Coríntios 15:3-4, 20',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Cristo morreu "pelos nossos pecados, segundo as Escrituras" e ressuscitou corporalmente ao terceiro dia como primícias dos salvos (1 Coríntios 15:3-20).',
  },
  {
    number: 10,
    title: 'Justificação e Novo Nascimento pela Graça',
    coreTeaching: 'Pela graça, mediante a fé somente em Cristo, o pecador arrependido é justificado gratuitamente, adotado como filho e regenerado pelo Espírito para boas obras',
    contrastFalse: [
      'A justificação resulta de uma parceria em que méritos das obras humanas completam a graça insuficiente de Cristo',
      'Uma vez aceita a graça pela fé, o crente jamais pode perder a salvação mesmo que abandone deliberadamente a Cristo',
      'As boas obras precedem o novo nascimento como requisito para que Deus aceite conceder o perdão',
    ],
    reference: 'Efésios 2:8-10; Romanos 3:21-28; Tito 3:5; Hebreus 6:4-6',
    book: 'Efésios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Efésios 2:8-10 ensina que somos salvos pela graça mediante a fé — não por obras — e criados em Cristo Jesus para praticar as boas obras preparadas por Deus.',
  },
  {
    number: 11,
    title: 'Vitória e Crescimento Contínuo em Cristo',
    coreTeaching: 'Na cruz Jesus despojou os principados e potestades; permanecendo nEle pela oração, Palavra, adoração e serviço, crescemos diariamente em caráter cristão',
    contrastFalse: [
      'Após a conversão inicial, a santificação ocorre de modo instantâneo e completo sem necessidade de vigilância diária',
      'A libertação do poder de Satanás depende de rituais de exorcismo repetidos, não da comunhão constante com Cristo',
      'A obediência prática não integra o crescimento espiritual, pois o Espírito atua sem participação da vontade humana',
    ],
    reference: 'Colossenses 1:13-14; 2:14-15; 2 Pedro 3:18; Salmos 1:1-3',
    book: 'Colossenses',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Colossenses 2:6-15 mostra que, tendo triunfado na cruz sobre as trevas, Cristo nos chama a crescer arraigados e edificados nEle cada dia.',
  },
  {
    number: 12,
    title: 'A Igreja como Corpo e Família de Cristo',
    coreTeaching: 'A igreja é a assembleia dos crentes que confessam Jesus como Senhor e Salvador, chamada para adorar, instruir na Palavra, viver em comunhão e proclamar o evangelho',
    contrastFalse: [
      'A autoridade eclesiástica recebeu poderes para modificar mandamentos bíblicos segundo a conveniência de cada época',
      'A missão de proclamar o evangelho compete exclusivamente ao ministério ordenado, sem participação dos membros',
      'A igreja limita-se a uma organização social ou edifício físico, sem vínculo espiritual com o Israel bíblico',
    ],
    reference: 'Mateus 16:18; Efésios 2:19-22; 4:11-16; 1 Pedro 2:9',
    book: 'Efésios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Em Efésios 4:11-16 e 1 Pedro 2:9, cada membro do corpo de Cristo — sacerdócio real — participa da edificação mútua e da missão mundial.',
  },
  {
    number: 13,
    title: 'O Remanescente Fiel do Tempo do Fim',
    coreTeaching: 'Nos últimos dias, Deus suscita um remanescente fiel caracterizado por guardar os mandamentos de Deus, manter a fé de Jesus e proclamar as três mensagens angélicas',
    contrastFalse: [
      'Antes da volta de Cristo, a igreja verdadeira desaparecerá secretamente da Terra antes que surja qualquer crise profética final',
      'O remanescente do tempo do fim substitui a guarda da lei moral por um evangelho isento dos Dez Mandamentos',
      'As três mensagens angélicas de Apocalipse 14 restringem-se a uma única etnia ou região geográfica específica',
    ],
    reference: 'Apocalipse 12:17; 14:6-12; 18:1-4',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Apocalipse 12:17 e 14:12 definem duas marcas bíblicas inseparáveis do remanescente: guardar os mandamentos de Deus e ter a fé de Jesus.',
  },
  {
    number: 14,
    title: 'Unidade da Igreja em Cristo sem Acepção de Pessoas',
    coreTeaching: 'A igreja é um só corpo formado por pessoas de toda nação, tribo, língua e povo, iguais em dignidade e privilégio espiritual em Cristo Jesus',
    contrastFalse: [
      'A unidade bíblica requer uniformidade cultural absoluta, anulando a diversidade de dons e línguas na igreja',
      'Diferenças étnicas ou sociais do antigo mundo mantêm hierarquia espiritual legítima dentro do corpo de Cristo',
      'A unidade cristã deve ser buscada por acordos institucionais mesmo sacrificando doutrinas claras da Palavra',
    ],
    reference: 'João 17:20-23; Gálatas 3:28; Efésios 4:3-6; Apocalipse 14:6',
    book: 'Gálatas',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Em Gálatas 3:28 e João 17:21, a unidade nasce da verdade do evangelho, derrubando barreiras humanas sem apagar a diversidade de dons.',
  },
  {
    number: 15,
    title: 'O Batismo Bíblico por Imersão',
    coreTeaching: 'O batismo bíblico realiza-se por imersão na água após instrução, arrependimento e fé pessoal, simbolizando morte ao pecado e ressurreição para nova vida',
    contrastFalse: [
      'Deve ser ministrado por aspersão em recém-nascidos para apagar a culpa herdada antes do uso da razão',
      'Confere salvação automática pelo próprio rito aquático, independentemente da fé pessoal do batizando',
      'É uma cerimônia dispensável da época apostólica substituída apenas pela confissão privada de fé',
    ],
    reference: 'Mateus 28:19-20; Romanos 6:1-6; Atos 2:38; 8:36-39',
    book: 'Romanos',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'O termo grego baptizo significa mergulhar/imergir; em Romanos 6:3-5 representa sepultamento com Cristo e ressurreição espiritual.',
  },
  {
    number: 16,
    title: 'A Ceia do Senhor e o Rito da Humildade',
    coreTeaching: 'Na Ceia do Senhor participamos do pão sem fermento e do fruto da videira não fermentado como memoriais do corpo e sangue de Cristo, precedidos pelo lava-pés',
    contrastFalse: [
      'Na oração litúrgica, os elementos da Ceia transformam-se literalmente na carne e no sangue físicos de Cristo',
      'O ato de Jesus lavar os pés em João 13 foi apenas hospitalidade cultural sem ordem para ser praticado pelos discípulos',
      'O fermento no pão e no vinho alcoólico são exigências indispensáveis para retratar o sacrifício pascoal',
    ],
    reference: 'João 13:1-17; Mateus 26:26-29; 1 Coríntios 5:7-8; 11:23-30',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Jesus instituiu o lava-pés ("como Eu vos fiz, façais vós também", João 13:15) e usou pão ázimo e fruto da videira puro na Páscoa.',
  },
  {
    number: 17,
    title: 'Dons e Ministérios do Espírito na Igreja',
    coreTeaching: 'O Espírito Santo concede dons espirituais diversos a cada crente conforme Sua vontade, visando o serviço amoroso, o preparo dos santos e a edificação do corpo',
    contrastFalse: [
      'Todos os dons espirituais extraordinários cessaram definitivamente com o encerramento do cânon bíblico no século I',
      'Falar línguas extáticas incompreensíveis é a única evidência indispensável de que alguém possui o Espírito Santo',
      'Os dons são distribuídos segundo o mérito acadêmico ou para exaltação pessoal do portador',
    ],
    reference: 'Romanos 12:4-8; 1 Coríntios 12:7-11, 28-31; Efésios 4:11-16',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: '1 Coríntios 12 mostra que nem todos têm o mesmo dom, mas cada membro recebe dons do mesmo Espírito para o proveito comum da igreja.',
  },
  {
    number: 18,
    title: 'O Dom Bíblico de Profecia no Tempo do Fim',
    coreTeaching: 'A profecia permanece entre os dons do Espírito até o fim, identifica o povo remanescente em Apocalipse 12:17 e 19:10 e deve sempre ser provada pelas Escrituras',
    contrastFalse: [
      'Qualquer manifestação profética pós-bíblica acrescenta novos livros inspirados em pé de igualdade ao cânon das Escrituras',
      'O dom profético encerrou-se após o livro de Apocalipse, não havendo mais testemunho profético nos últimos dias',
      'Mensagens proféticas atuais dispensam o exame de Isaías 8:20 e 1 Tessalonicenses 5:20-21',
    ],
    reference: 'Joel 2:28-29; Atos 2:17-18; 1 Tessalonicenses 5:20-21; Apocalipse 12:17; 19:10',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Apocalipse 19:10 identifica o "testemunho de Jesus" como o espírito de profecia, que jamais substitui a Bíblia e é sempre julgado por ela (Isaías 8:20).',
  },
  {
    number: 19,
    title: 'A Perpetuidade da Lei Moral de Deus',
    coreTeaching: 'Os princípios eternos do caráter de Deus estão expressos nos Dez Mandamentos, permanecem imutáveis sob a Nova Aliança e revelam nossa necessidade de Cristo',
    contrastFalse: [
      'Os Dez Mandamentos foram cravados na cruz juntamente com as ordenanças cerimoniais de sacrifícios e festas anuais',
      'Na Nova Aliança, apenas nove mandamentos continuam em vigor, tendo o quarto mandamento sido revogado',
      'A graça divina liberta o crente da obrigação moral de guardar os mandamentos resumidos em Êxodo 20',
    ],
    reference: 'Êxodo 20:1-17; Mateus 5:17-19; Romanos 3:31; 7:12; Tiago 2:10-12',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'Colossenses 2:14 trata da cédula de ordenanças cerimoniais contra nós, enquanto Paulo pergunta em Romanos 3:31: "Anulamos a lei pela fé? De maneira nenhuma, antes confirmamos a lei."',
  },
  {
    number: 20,
    title: 'O Sábado do Sétimo Dia na Bíblia',
    coreTeaching: 'Instituído no Éden, confirmado no Sinai e guardado por Jesus e pelos apóstolos, o sábado vai do pôr do sol de sexta ao pôr do sol de sábado como sinal de criação e santificação',
    contrastFalse: [
      'Foi criado apenas no monte Sinai exclusivamente para a nação judaica, inexistindo antes de Moisés',
      'Os apóstolos transferiram oficialmente a santidade do sétimo dia para o primeiro dia da semana em Atos 20:7',
      'No Novo Testamento o sábado tornou-se apenas um descanso simbólico interior sem relação com um dia específico de 24 horas',
    ],
    reference: 'Gênesis 2:1-3; Êxodo 20:8-11; Ezequiel 20:12, 20; Marcos 2:27-28; Lucas 4:16',
    book: 'Êxodo',
    testament: 'Antigo Testamento',
    difficulty: 'facil',
    explanation: 'Jesus declarou que o sábado foi feito por causa da humanidade ("do homem", Marcos 2:27) e em Hebreus 4:9 permanece um repouso sabático para o povo de Deus.',
  },
  {
    number: 21,
    title: 'Mordomia Fiel, Dízimos e Ofertas',
    coreTeaching: 'Como despenseiros de Deus sobre tempo, talentos, saúde e bens, reconhecemos Sua soberania devolvendo o dízimo santo (10%) e ofertas voluntárias generosas',
    contrastFalse: [
      'O dízimo originou-se apenas na legislação levítica do Sinai, não havendo registro anterior nem aprovação de Jesus nos Evangelhos',
      'Nossos recursos financeiros pertencem exclusivamente ao esforço humano, sendo opcional qualquer devolução sistemática',
      'Ofertas voluntárias ocasionais substituem o princípio bíblico do dízimo pertencente ao Senhor em Levítico 27:30',
    ],
    reference: 'Gênesis 14:20; Levítico 27:30; Malaquias 3:8-12; Mateus 23:23',
    book: 'Malaquias',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'Abraão devolveu o dízimo séculos antes do Sinai (Gênesis 14:20) e Jesus confirmou em Mateus 23:23 que não se deve omitir essa fidelidade.',
  },
  {
    number: 22,
    title: 'Saúde, Temperança e Santidade do Corpo',
    coreTeaching: 'O corpo é templo do Espírito Santo; portanto a Bíblia orienta pureza de mente, modéstia, abstinência de bebidas embriagantes e distinção entre carnes limpas e imundas',
    contrastFalse: [
      'Em Atos 10:9-15, a visão do lençol teve o propósito principal de liberar o consumo de alimentos impuros de Levítico 11',
      'A distinção entre animais limpos e imundos surgiu somente no Sinai para os judeus, inexistindo nos dias de Noé',
      'O cuidado físico e a temperança não têm ligação alguma com a clareza espiritual e o discernimento moral',
    ],
    reference: 'Gênesis 7:2; Levítico 11; Provérbios 20:1; 1 Coríntios 6:19-20; 10:31',
    book: '1 Coríntios',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Noé já distinguia animais limpos e imundos antes do Sinai (Gênesis 7:2), e Pedro explicou em Atos 10:28 que a visão do lençol referia-se a não chamar nenhum ser humano de imundo.',
  },
  {
    number: 23,
    title: 'O Matrimônio e a Família na Aliança Bíblica',
    coreTeaching: 'Estabelecido por Deus no Éden como união vitalícia de amor e fidelidade entre um homem e uma mulher, o casamento reflete a aliança de Cristo com Sua igreja',
    contrastFalse: [
      'O casamento é uma instituição puramente civil surgida após o dilúvio sem padrão divino original na criação',
      'A Escritura equipara a infidelidade conjugal a uma escolha pessoal neutra desde que haja acordo social',
      'A instrução espiritual dos filhos compete exclusivamente aos sacerdotes ou líderes públicos fora do lar',
    ],
    reference: 'Gênesis 2:18-24; Deuteronômio 6:6-7; Mateus 19:4-6; Efésios 5:22-33',
    book: 'Gênesis',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'Jesus retomou Gênesis 2 em Mateus 19:4-6 reafirmando o desígnio criador original: "o que Deus ajuntou não o separe o homem."',
  },
  {
    number: 24,
    title: 'Ministério de Cristo no Santuário Celestial e Juízo Pré-Advento',
    coreTeaching: 'Existe um santuário verdadeiro no Céu onde Cristo ministra; ao término das 2.300 tardes e manhãs (457 a.C. a 1844 d.C.), Ele iniciou no Lugar Santíssimo o juízo pré-advento',
    contrastFalse: [
      'O tabernáculo terrestre de Moisés não possuía correspondente celestial real, sendo apenas metáfora poética do coração humano',
      'Na ascensão, Cristo entrou definitivamente no Lugar Santíssimo para concluir toda a obra de juízo antes do ano 70 d.C.',
      'As 2.300 tardes e manhãs de Daniel 8:14 referem-se apenas a 1.150 dias literais durante a perseguição macabaica',
    ],
    reference: 'Daniel 7:9-14; 8:14; Hebreus 8:1-5; 9:23-24; Apocalipse 11:19; 14:7',
    book: 'Hebreus',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Hebreus 8:2 e Apocalipse 11:19 mostram o santuário celestial real; Daniel 8:14 e 9:24-27 apontam pelo princípio dia-ano de 457 a.C. para 1844 d.C. ("é vinda a hora do seu juízo", Apocalipse 14:7).',
  },
  {
    number: 25,
    title: 'A Segunda Vinda Gloriosa e Visível de Cristo',
    coreTeaching: 'O retorno de Jesus será literal, pessoal, visível a todo olho e audível com trombeta de Deus, ressuscitando os justos mortos e transformando os justos vivos',
    contrastFalse: [
      'Cristo arrebatará secretamente a igreja sem que o mundo perceba, sete anos antes da Sua manifestação gloriosa',
      'A segunda vinda de Cristo cumpre-se apenas de modo espiritual e simbólico na conversão individual ou na destruição de Jerusalém',
      'Após a volta de Jesus, haverá ainda mil anos de oportunidades na Terra para os ímpios se arrependerem',
    ],
    reference: 'Mateus 24:27, 30; Atos 1:11; 1 Tessalonicenses 4:16-17; Apocalipse 1:7',
    book: '1 Tessalonicenses',
    testament: 'Novo Testamento',
    difficulty: 'facil',
    explanation: 'Mateus 24:27-30 e Apocalipse 1:7 afastam qualquer volta secreta: será como relâmpago do oriente ao ocidente e "todo olho O verá".',
  },
  {
    number: 26,
    title: 'Estado Inconsciente dos Mortos e Ressurreição',
    coreTeaching: 'Até a ressurreição na vinda de Cristo, todos os mortos — justos e injustos — permanecem em repouso inconsciente semelhante ao sono, sem pensamento ou comunicação com os vivos',
    contrastFalse: [
      'No momento da morte, os justos sobem imediatamente conscientes ao céu enquanto os ímpios sofrem desde logo no fogo',
      'Os profetas e santos falecidos recebem permissão divina para orientar os vivos mediante consultas espirituais',
      'A ressurreição final será apenas uma recordação espiritual, sem transformação corporal literal em 1 Coríntios 15',
    ],
    reference: 'Eclesiastes 9:5-6; Salmos 146:4; João 11:11-14; 1 Tessalonicenses 4:13-17',
    book: 'Eclesiastes',
    testament: 'Antigo Testamento',
    difficulty: 'medio',
    explanation: 'Salmos 146:4 ("naquele mesmo dia perecem os seus pensamentos"), Eclesiastes 9:5 e João 11:11-14 ensinam que a morte é um sono inconsciente até a ressurreição.',
  },
  {
    number: 27,
    title: 'O Milênio Celestial e o Extermínio Final do Pecado',
    coreTeaching: 'Durante os mil anos de Apocalipse 20, os santos reinam com Cristo no Céu sobre uma Terra desolada; ao fim, os ímpios ressuscitam e são destruídos para sempre na segunda morte',
    contrastFalse: [
      'Durante o milênio, Cristo reinará politicamente em Jerusalém terrena sobre nações ainda não convertidas',
      'Os ímpios serão atormentados conscientemente sem jamais morrer no fogo eterno por toda a eternidade futura',
      'Todos os seres humanos — salvos e perdidos — ressuscitam exatamente no mesmo instante na abertura dos mil anos',
    ],
    reference: 'Apocalipse 20; Jeremias 4:23-26; Malaquias 4:1-3; 2 Pedro 3:10',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'dificil',
    explanation: 'Apocalipse 20 distingue duas ressurreições separadas por 1.000 anos; Malaquias 4:1-3 e Apocalipse 20:14 mostram que o fogo final consome os ímpios até virarem cinza ("segunda morte").',
  },
  {
    number: 28,
    title: 'A Nova Terra Restaurada em Justiça',
    coreTeaching: 'Após a purificação pelo fogo, Deus recriará a Terra sem pecado, dor nem morte como lar eterno físico dos redimidos, onde o próprio Deus habitará com eles',
    contrastFalse: [
      'Os redimidos passarão a eternidade como espíritos incorpóreos fora de qualquer criação material ou física',
      'A Terra atual será aniquilada definitivamente sem jamais ser restaurada como herança dos mansos',
      'Na Nova Jerusalém haverá ainda ciclos de provação futura que poderão resultar em nova queda do pecado',
    ],
    reference: 'Isaías 65:17-25; Mateus 5:5; 2 Pedro 3:13; Apocalipse 21:1-5; 22:1-5',
    book: 'Apocalipse',
    testament: 'Novo Testamento',
    difficulty: 'medio',
    explanation: 'Naum 1:9 garante que a angústia não se levantará segunda vez; Isaías 65:21-25 e Apocalipse 21:1-4 descrevem vida real, alegre e eterna na Terra renovada.',
  },
];

const TEACHING_TITLES = BIBLICAL_TEACHINGS.map((d) => d.title);

export function generateAdventist28Questions(): RawQuestionInput[] {
  const result: RawQuestionInput[] = [];

  for (const d of BIBLICAL_TEACHINGS) {
    // Q1: Core biblical teaching comprehension with subtle theological distractors
    result.push({
      question: `Segundo o testemunho conjunto da Bíblia Sagrada sobre "${d.title}", qual afirmação expressa fielmente as Escrituras?`,
      options: [d.coreTeaching, d.contrastFalse[0], d.contrastFalse[1], d.contrastFalse[2]],
      correctIndex: 0,
      difficulty: d.difficulty,
      book: d.book,
      testament: d.testament,
      category: 'Teologia Bíblica',
      reference: d.reference,
      explanation: d.explanation,
    });

    // Q2: Identify the biblical teaching from its core scriptural synthesis
    const [dt1, dt2, dt3] = pickDistractors(TEACHING_TITLES, d.title, `doc:${d.number}`);
    result.push({
      question: `Qual tema doutrinário das Escrituras resume diretamente este ensino bíblico: "${d.coreTeaching}"?`,
      options: [d.title, dt1, dt2, dt3],
      correctIndex: 0,
      difficulty: d.difficulty === 'facil' ? 'medio' : 'dificil',
      book: d.book,
      testament: d.testament,
      category: 'Teologia Bíblica',
      reference: d.reference,
      explanation: `Esse ensino corresponde ao tema bíblico "${d.title}", fundamentado em ${d.reference}.`,
    });

    // Q3: Scriptural foundation passages
    const [r1, r2, r3] = pickDistractors(
      BIBLICAL_TEACHINGS.map((x) => x.reference),
      d.reference,
      `docref:${d.number}`
    );
    result.push({
      question: `Qual conjunto de passagens da Bíblia Sagrada fundamenta diretamente o ensino sobre "${d.title}"?`,
      options: [d.reference, r1, r2, r3],
      correctIndex: 0,
      difficulty: 'dificil',
      book: d.book,
      testament: d.testament,
      category: 'Teologia Bíblica',
      reference: d.reference,
      explanation: `${d.explanation} Passagens-chave: ${d.reference}.`,
    });
  }

  return result;
}
