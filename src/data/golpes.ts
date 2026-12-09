export interface GolpeStep {
  title: string;
  description: string[];
}

export interface Golpe {
  id: string;
  title: string;
  description: string;
  img: string;
  steps: GolpeStep[];
  /** Marque como true o golpe que está mais comum no momento: ganha o selo "Em alta" e vem primeiro no carrossel da home. */
  emAlta?: boolean;
}

export const golpesData: Golpe[] = [
  {
    id: "pix-falso",
    title: "Golpe do PIX Falso",
    emAlta: true,
    description: "Criminosos usam o Pix porque a transferência é instantânea e difícil de reverter. Os truques mais comuns são o falso “bug do Pix”, que promete devolver em dobro qualquer valor enviado para uma chave; comprovantes de Pix falsos ou de Pix apenas agendado (que o golpista cancela depois) enviados a vendedores; pedidos de dinheiro feitos por contas clonadas de amigos e parentes; e cobranças falsas por QR Code. Em todos os casos, o dinheiro vai direto para contas controladas pelos golpistas ou por “laranjas”.",
    img: "/images/golpes/pix-falso.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Antes de confirmar, confira o nome e a instituição do recebedor que aparecem na tela do Pix",
          "Não existe “bug do Pix” nem Pix que volta em dobro: nunca transfira esperando receber algo em troca",
          "Vendedor: só entregue o produto depois de ver o valor creditado no extrato do banco, não apenas o comprovante; comprovante de Pix agendado não é pagamento",
          "Cadastre chaves Pix apenas no app ou no internet banking oficial; nenhum banco faz isso por ligação ou WhatsApp",
          "Confirme por ligação ou pessoalmente qualquer pedido de dinheiro feito por mensagem, mesmo de conhecidos",
          "Ajuste no app do banco limites menores para Pix à noite e para novos destinatários"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes (o prazo é de até 80 dias, mas quanto antes, maior a chance de haver saldo para bloquear)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado, com prints, comprovantes, chave Pix e ID da transação",
          "Guarde todas as evidências: mensagens, comprovantes, perfis e números usados pelos golpistas",
          "Se o banco não resolver, registre reclamação no Banco Central (bcb.gov.br), no Procon ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "devolucao-pix",
    title: "Golpe da Devolução do Pix (Pix por Engano)",
    description: "Você recebe um Pix de alguém que não conhece e, logo depois, uma mensagem ou ligação: a pessoa diz que mandou “por engano” e pede para você devolver, geralmente para outra chave Pix. Quando você devolve, o golpista aciona o banco alegando que foi vítima de golpe e pede a devolução do Pix original pelo MED. Resultado: o valor sai da sua conta duas vezes. Em outra versão, o dinheiro recebido veio de uma vítima de golpe e sua conta acaba bloqueada como se fosse de um “laranja”.",
    img: "/images/golpes/devolucao-pix.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Se receber um Pix que não esperava, não devolva para a chave que a pessoa informar por mensagem ou ligação",
          "Para devolver, use a opção “Devolver” no próprio comprovante do Pix recebido, no app do seu banco: assim o dinheiro volta para a mesma conta de onde saiu",
          "Na dúvida, não mexa no dinheiro e ligue para o seu banco pelo número oficial",
          "Desconfie de pressa, choro ou ameaça para devolver na hora"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se devolveu para outra chave, avise o seu banco imediatamente e peça a devolução pelo MED (Mecanismo Especial de Devolução do Pix)",
          "Guarde os comprovantes das duas transações e as mensagens recebidas",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "boleto-adulterado",
    title: "Golpe do Boleto Adulterado",
    description: "O boleto chega por e-mail, WhatsApp ou site falso com a aparência certinha da empresa, mas o código de barras ou o QR Code foi trocado. Quando você paga, o dinheiro vai para a conta do golpista, e a conta de verdade continua em aberto. Também acontece com boletos impressos alterados por programas maliciosos no computador e com sites falsos de “2ª via” que aparecem em anúncios de busca.",
    img: "/images/golpes/boleto-adulterado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Antes de confirmar o pagamento, confira na tela do banco o nome e o CNPJ do beneficiário: tem que ser a empresa que você conhece",
          "Confira também o valor e o vencimento; desconfie de descontos para pagar “hoje”",
          "Tire a 2ª via só no site ou app oficial da empresa, digitando o endereço, e não por anúncio de busca",
          "Ative o DDA no seu banco: os boletos emitidos no seu CPF aparecem direto no app",
          "Em Pix por QR Code, confira o nome do recebedor antes de confirmar"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Avise o seu banco na hora; se pagou por Pix, peça a devolução pelo MED",
          "Comunique a empresa verdadeira e guarde o boleto falso e o comprovante",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "whatsapp-clonado",
    title: "Golpe do WhatsApp Clonado",
    description: "Golpistas tomam o controle da conta de WhatsApp da vítima para pedir dinheiro aos contatos dela. O número costuma ser obtido em anúncios de sites de compra e venda ou em redes sociais. O criminoso se passa por funcionário da plataforma, de uma empresa ou do próprio WhatsApp e, com alguma desculpa (confirmar o anúncio, atualizar cadastro, evitar bloqueio), pede o código de 6 dígitos que chega por SMS. Esse código é a verificação do WhatsApp: ao repassá-lo, a vítima perde a conta, e o golpista passa a pedir dinheiro “emprestado” aos amigos e familiares dela.",
    img: "/images/golpes/whatsapp-clonado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Ative a confirmação em duas etapas (Configurações > Conta > Confirmação em duas etapas) e cadastre um e-mail de recuperação",
          "Nunca passe a ninguém códigos recebidos por SMS, nem a quem diz ser do suporte de uma plataforma",
          "Em anúncios na internet, evite deixar seu número de celular visível e prefira o chat da própria plataforma",
          "Sempre confirme por ligação de voz pedidos de dinheiro feitos por mensagem, mesmo vindos de contatos salvos",
          "Desconfie de mensagens urgentes pedindo transferência para conta em nome de outra pessoa"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Reinstale o WhatsApp e faça login com seu número para receber um novo código e derrubar o golpista; repita se necessário",
          "Se não conseguir, peça ajuda ao suporte oficial do WhatsApp (no app, em Configurações > Ajuda) informando que a conta foi roubada",
          "Avise seus contatos por outros canais (ligação, redes sociais) para que não façam transferências",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado e guarde prints das conversas",
          "Se alguém transferiu dinheiro, oriente a pessoa a contestar o Pix pelo MED no banco dela",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "whatsapp-perfil-falso",
    title: "Golpe do WhatsApp com Foto Falsa",
    description: "Diferente da clonagem, aqui o golpista não invade a conta: ele cria um novo número de WhatsApp usando a foto e o nome da vítima, geralmente copiados do próprio WhatsApp ou de redes sociais. Depois, manda mensagem para amigos e parentes dizendo que trocou de número e, pouco depois, pede dinheiro para pagar uma conta urgente, quase sempre em nome de outra pessoa.",
    img: "/images/golpes/whatsapp-perfil-falso.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Em Configurações > Privacidade, deixe sua foto de perfil visível apenas para seus contatos",
          "Desconfie de mensagens do tipo “troquei de número, salva esse”, seguidas de pedido de dinheiro",
          "Ligue para o número antigo da pessoa antes de fazer qualquer transferência",
          "Combine com familiares uma pergunta ou palavra de segurança para confirmar pedidos de dinheiro"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Denuncie e bloqueie o número falso no próprio WhatsApp (abra a conversa, toque no nome do contato e em “Denunciar”)",
          "Se estão usando seu nome, avise amigos e familiares imediatamente",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints da conversa e o número usado",
          "Se houve transferência, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-sequestro",
    title: "Golpe do Falso Sequestro",
    description: "Criminosos ligam, muitas vezes de dentro de presídios e dizendo ser de uma facção (por isso também é chamado de “golpe da facção”), afirmando ter sequestrado um parente. Às vezes uma voz chorando se passa pelo familiar, e hoje também há casos com voz imitada por inteligência artificial a partir de vídeos publicados nas redes. Assustada, a vítima acaba falando nomes e detalhes que tornam a história mais convincente. Os golpistas exigem Pix ou depósito imediato e mantêm a pessoa na linha para que ela não consiga falar com o familiar. Em algumas versões, também ligam para o “sequestrado” e o convencem a se esconder e desligar o celular, para que pareça mesmo desaparecido.",
    img: "/images/golpes/falso-sequestro.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Mantenha privacidade nas redes sociais sobre rotinas, escola dos filhos e viagens da família",
          "Combine com a família uma palavra ou pergunta de segurança para situações de emergência",
          "Não informe nomes nem dados de parentes a quem liga de número desconhecido",
          "Ensine crianças e idosos a desligar e avisar alguém de confiança",
          "Tenha sempre contatos alternativos dos familiares (trabalho, escola, amigos)"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Mantenha a calma e desligue; não continue a conversa",
          "Tente falar com o familiar por outros meios, ou peça que outra pessoa ligue enquanto você aguarda",
          "Não faça transferências ou pagamentos",
          "Ligue para a polícia (190) e relate o caso",
          "Se pagou, avise o banco imediatamente e registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "cartao-clonado",
    title: "Golpe do Cartão Clonado",
    description: "Fraudadores copiam dados do cartão com dispositivos instalados em caixas eletrônicos, maquininhas adulteradas, sites falsos ou vazamentos de dados. Com essas informações, fazem compras online e saques indevidos em nome da vítima.",
    img: "/images/golpes/cartao-clonado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Prefira pagar por aproximação ou com cartão virtual em compras online",
          "Cubra o teclado ao digitar a senha e não deixe o cartão sair da sua vista",
          "Verifique se há peças soltas ou estranhas no caixa eletrônico",
          "Compre apenas em sites conhecidos e evite redes Wi-Fi públicas para transações",
          "Ative as notificações de compras no app do banco"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Bloqueie o cartão imediatamente pelo app ou pela central do banco",
          "Verifique todas as transações e conteste as que não reconhecer",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Solicite um novo cartão e troque as senhas",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "maquininha-adulterada",
    title: "Golpe da Maquininha Adulterada",
    description: "O valor que aparece na maquininha é bem maior do que o combinado, e a vítima só percebe depois. Acontece com visor quebrado ou escondido, com vendedor que digita um zero a mais, com maquininha alterada para copiar os dados do cartão e com o falso entregador de “presente de aniversário”, que traz flores ou cesta que ninguém pediu e cobra uma pequena “taxa de entrega” no cartão, mas passa um valor muito maior.",
    img: "/images/golpes/maquininha-adulterada.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Sempre confira o valor no visor antes de aproximar, inserir o cartão ou digitar a senha",
          "Recuse maquininha com visor quebrado, apagado ou coberto",
          "Não entregue o cartão na mão de ninguém; você mesmo insere e retira",
          "Desconfie de entrega que você não esperava e que cobra taxa; confirme com quem teria enviado",
          "Ative no app do banco os avisos de compra e confira o valor na hora"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Ligue para o banco ou administradora do cartão e conteste a compra pelo canal oficial",
          "Bloqueie o cartão se suspeitar que os dados foram copiados",
          "Guarde o comprovante, fotos e o endereço ou dados do estabelecimento",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "pagamento-aproximacao",
    title: "Golpe do Pagamento por Aproximação",
    description: "Compras por aproximação de baixo valor não pedem senha. Golpistas se aproveitam disso em ônibus, metrô, shows e lugares cheios: encostam uma maquininha na bolsa ou no bolso da vítima e fazem cobranças sem que ela perceba. Também usam cartões e celulares perdidos ou roubados para fazer várias compras pequenas seguidas por aproximação.",
    img: "/images/golpes/pagamento-aproximacao.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "No app do banco, diminua o limite por aproximação ou desative a função se não usa",
          "Prefira pagar por aproximação com o celular, que pede desbloqueio, em vez do cartão",
          "Em lugares cheios, guarde o cartão em carteira fechada ou bolsa na frente do corpo",
          "Ative os avisos de compra e confira as notificações"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Bloqueie o cartão pelo app ou pela central do banco assim que notar a compra",
          "Conteste as compras que não reconhece com o banco ou administradora",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "romance-virtual",
    title: "Golpe do Romance Virtual",
    description: "Criminosos criam perfis falsos em redes sociais e aplicativos de relacionamento, normalmente com fotos de pessoas atraentes e histórias de quem mora ou trabalha no exterior. Depois de semanas de conversa e declarações de amor, surge o pedido de dinheiro: uma emergência médica, uma passagem para vir ao Brasil ou um “presente” com joias e dinheiro que teria ficado preso na alfândega e só seria liberado mediante pagamento de taxas. Há também casos que evoluem para falsos investimentos em criptomoedas ou para ameaças e extorsão.",
    img: "/images/golpes/romance-virtual.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de quem evita videochamadas ou sempre tem uma desculpa para não se encontrar",
          "Faça busca reversa das fotos do perfil (Google Imagens, por exemplo)",
          "Nunca envie dinheiro, pague taxas de encomendas ou invista por indicação de alguém que conheceu online",
          "A Receita Federal não cobra taxas por depósito em conta de pessoa física",
          "Converse com amigos e familiares sobre o relacionamento"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Pare imediatamente qualquer envio de dinheiro, mesmo diante de ameaças",
          "Guarde todas as conversas e comprovantes",
          "Bloqueie e denuncie o perfil na plataforma",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado ou procure a delegacia mais próxima em caso de extorsão",
          "Procure apoio psicológico se necessário; não há motivo para vergonha",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "phishing",
    title: "Golpe do Phishing e dos Links Falsos",
    description: "Phishing é a fraude em que golpistas se passam por bancos, lojas, órgãos do governo, empresas de entrega ou serviços conhecidos para roubar dados como senhas, números de cartão e CPF. As mensagens chegam por e-mail, SMS, WhatsApp, redes sociais ou anúncios patrocinados em buscadores e sempre criam urgência: conta que será bloqueada, compra não reconhecida, encomenda retida, multa, pontos que vão expirar, prêmio ou benefício a receber. O link leva a um site que imita o original e captura tudo o que é digitado, ou instala um aplicativo malicioso no celular.",
    img: "/images/golpes/phishing.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Não clique em links recebidos por mensagem: digite o endereço do site ou abra o app oficial",
          "Confira com atenção o domínio do site; golpistas usam endereços parecidos com o original",
          "Cuidado com resultados patrocinados em buscadores, que podem levar a sites falsos",
          "O cadeado (https) só indica conexão criptografada, não que o site seja legítimo",
          "Desconfie de qualquer mensagem urgente que peça dados pessoais, senhas ou códigos",
          "Instale aplicativos apenas pelas lojas oficiais e ative a verificação em duas etapas nas suas contas"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se digitou dados bancários, avise o banco imediatamente, bloqueie cartões e troque as senhas",
          "Troque as senhas de e-mail e redes sociais que possam ter sido expostas",
          "Se instalou algo suspeito, desinstale, rode um antivírus ou procure assistência técnica",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Encaminhe e-mails falsos à empresa imitada e denuncie a mensagem na plataforma",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falsa-taxa-entrega",
    title: "Golpe da Falsa Taxa de Entrega (Correios e Alfândega)",
    description: "Chega um SMS, e-mail ou WhatsApp dizendo que sua encomenda está retida nos Correios, na transportadora ou na alfândega e só será liberada se você pagar uma pequena taxa. O link leva a um site que imita o dos Correios ou de uma loja, cobra por Pix ou pede os dados do cartão. O golpe funciona porque quase todo mundo está esperando alguma encomenda.",
    img: "/images/golpes/falsa-taxa-entrega.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Acompanhe suas encomendas só pelo site ou app oficial da loja ou dos Correios, digitando o código de rastreio",
          "Os Correios não cobram taxa por SMS nem por WhatsApp com link",
          "Confira o endereço do site: golpistas usam nomes parecidos com o original",
          "Não digite dados do cartão em sites que você abriu a partir de uma mensagem"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se pagou com cartão, avise o banco, bloqueie o cartão e conteste a compra",
          "Se pagou por Pix, peça ao banco a devolução pelo MED o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Denuncie a mensagem como spam e avise a empresa imitada",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falsa-central-banco",
    title: "Golpe da Falsa Central do Banco",
    description: "O golpista liga, envia SMS ou mensagem se passando pela central de atendimento ou pelo setor de segurança do banco, avisando sobre uma compra suspeita ou um problema na conta. Muitas vezes o número que aparece na tela parece ser o do banco. Para “resolver”, ele pede senhas, códigos, que a vítima instale um aplicativo de acesso remoto, acesse um site falso ou faça um Pix para uma “conta segura”. Numa variação, um falso policial ou delegado diz que funcionários da agência estão sendo investigados e pede sigilo e a transferência do saldo para outra conta. Com isso, os criminosos esvaziam a conta.",
    img: "/images/golpes/falsa-central-banco.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Bancos não pedem senha, código de segurança, Pix para “conta segura” nem instalação de aplicativos por telefone",
          "Desligue e ligue você mesmo para o número oficial que está no verso do cartão ou no app, de preferência de outro telefone",
          "Nunca instale aplicativos de acesso remoto a pedido de quem ligou",
          "Polícia não pede para você transferir dinheiro nem guardar segredo do seu banco",
          "Não confie apenas no número que aparece na tela; ele pode ser falsificado"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Ligue para o banco pelo canal oficial e bloqueie cartões, senhas e acessos",
          "Se fez Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Desinstale aplicativos que tenha instalado durante a ligação",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "mao-fantasma",
    title: "Golpe da Mão Fantasma (Acesso Remoto ao Celular)",
    description: "O golpista convence a vítima a instalar um aplicativo, geralmente se passando pelo banco, por um suporte técnico ou por um link de “atualização”. Esse app dá a ele o controle do celular à distância: ele vê a tela, abre o aplicativo do banco e faz Pix e empréstimos enquanto a vítima vê o celular “mexendo sozinho” ou com a tela preta, com aviso de “atualização em andamento”.",
    img: "/images/golpes/mao-fantasma.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Nunca instale aplicativo a pedido de quem ligou ou mandou mensagem, mesmo que diga ser do banco",
          "Instale apps só pela loja oficial (Google Play ou App Store) e evite arquivos .apk de links",
          "Não dê permissões de “acessibilidade” ou de “gravar a tela” a aplicativos que você não conhece",
          "Mantenha o celular atualizado e ative a proteção da loja de aplicativos (Play Protect, no Android)"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Desligue a internet do celular (modo avião) assim que perceber",
          "De outro aparelho, ligue para o banco pelo número oficial e bloqueie contas, cartões e o acesso pelo app",
          "Desinstale o aplicativo suspeito ou leve o celular a uma assistência técnica; se puder, restaure o aparelho de fábrica",
          "Troque as senhas do banco, do e-mail e das redes sociais usando outro aparelho",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "troca-de-cartao",
    title: "Golpe da Troca do Cartão (Falso Motoboy)",
    description: "Criminosos ligam fingindo ser do banco e falam sobre uma compra suspeita no cartão. Para parecer legítimo, pedem que a vítima ligue para o número do verso do cartão, mas mantêm a linha ocupada e simulam o atendimento, com música de espera e tudo. Durante a falsa ligação, conseguem a senha e avisam que um funcionário ou motoboy vai buscar o cartão “para perícia”. Com o cartão e a senha em mãos, fazem compras e saques.",
    img: "/images/golpes/troca-de-cartao.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Nenhum banco busca cartão na casa do cliente nem pede que você entregue o cartão a alguém",
          "Nunca diga sua senha por telefone",
          "Depois de desligar, espere alguns minutos ou use outro telefone para ligar para o banco",
          "Se o cartão estiver com problema, corte-o ao meio, inclusive o chip, e peça outro pelo app"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Bloqueie o cartão imediatamente pelo app ou pela central oficial",
          "Conteste com o banco as transações que não reconhecer",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se o golpista foi até sua casa, ligue para a polícia (190)",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-emprestimo",
    title: "Golpe do Falso Empréstimo",
    description: "Golpistas anunciam crédito fácil em redes sociais, sites e mensagens, muitas vezes usando o nome e a marca de bancos e financeiras conhecidas, com promessas de aprovação sem consulta ao SPC/Serasa. Depois do contato, exigem um pagamento antecipado para liberar o dinheiro: taxa de cadastro, seguro, IOF ou “comprovação de renda”. Novas cobranças surgem até a vítima perceber que o empréstimo nunca vai sair.",
    img: "/images/golpes/falso-emprestimo.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Instituições financeiras sérias não cobram nenhum valor antecipado para liberar empréstimos",
          "Confira se a empresa é autorizada pelo Banco Central (bcb.gov.br) antes de contratar",
          "Desconfie de ofertas com aprovação garantida e juros muito abaixo do mercado",
          "Contrate crédito apenas pelos canais oficiais da instituição"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Interrompa os pagamentos imediatamente",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado e guarde comprovantes e conversas",
          "Denuncie o anúncio na rede social e registre reclamação no consumidor.gov.br",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-investimento",
    title: "Golpe do Falso Investimento",
    description: "Anúncios, grupos de WhatsApp e Telegram ou perfis que imitam famosos prometem lucro alto e garantido com criptomoedas, robôs de trading, apostas ou “oportunidades” exclusivas. No começo, o painel mostra o dinheiro rendendo e às vezes até deixa sacar pouco, para ganhar confiança. Quando a vítima investe mais e tenta sacar, aparecem taxas e impostos “obrigatórios” e, no fim, a plataforma some.",
    img: "/images/golpes/falso-investimento.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de rendimento alto e garantido: no mercado de verdade, quanto maior o ganho, maior o risco",
          "Antes de investir, consulte se a empresa é autorizada pela CVM (gov.br/cvm) ou pelo Banco Central",
          "Famosos não indicam investimentos em anúncios com links; vídeos podem ser montagens feitas com inteligência artificial",
          "Nunca pague taxa para conseguir sacar o seu dinheiro"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Pare de transferir dinheiro, mesmo que prometam liberar o saque depois de mais uma taxa",
          "Avise o banco e, se pagou por Pix, peça a devolução pelo MED",
          "Registre um boletim de ocorrência e denuncie à CVM pelo site gov.br/cvm",
          "Cuidado com quem oferece “recuperar” o dinheiro perdido cobrando adiantado: é outro golpe",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-beneficio-inss",
    title: "Golpe do Falso Benefício do INSS",
    description: "O golpista liga ou manda mensagem se passando pelo INSS ou por um órgão do governo, oferecendo revisão de aposentadoria, um benefício atrasado, uma “prova de vida” ou o cancelamento de descontos na folha. Para isso, pede dados pessoais, senha do gov.br, foto do rosto ou um pagamento antecipado. Com esses dados, faz empréstimos consignados e descontos no benefício da vítima.",
    img: "/images/golpes/falso-beneficio-inss.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "O INSS não liga nem manda mensagem pedindo senha, código, foto ou pagamento",
          "A prova de vida é feita automaticamente ou pelo app Meu INSS; ninguém precisa ir à sua casa",
          "Não passe sua senha do gov.br nem códigos recebidos por SMS para ninguém",
          "Na dúvida, ligue para a Central 135 ou consulte o app Meu INSS"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Confira no app Meu INSS o extrato de pagamento e os empréstimos e descontos ligados ao benefício",
          "Peça o cancelamento de descontos e empréstimos que não reconhece pelo Meu INSS ou pela Central 135",
          "Troque a senha do gov.br e ative a verificação em duas etapas",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-advogado",
    title: "Golpe do Falso Advogado",
    description: "Alguém que tem processo na Justiça recebe mensagem de um “advogado” ou do “escritório” que o representa, com foto e nome do advogado verdadeiro e dados reais do processo. A notícia é boa: a causa foi ganha e o dinheiro será liberado, mas antes é preciso pagar custas, impostos ou uma taxa por Pix. Os dados do processo são públicos ou vazados, e o perfil é falso.",
    img: "/images/golpes/falso-advogado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de cobrança para liberar valores de processo; confirme sempre por telefone com o advogado, no número que você já tinha",
          "A OAB tem a plataforma ConfirmADV, no site da OAB, para confirmar se o contato é mesmo do advogado",
          "Nenhum valor de processo é pago com Pix para a conta de outra pessoa",
          "Consulte o andamento do processo no site do tribunal"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Avise o seu advogado de verdade e a OAB do seu estado",
          "Se pagou por Pix, peça ao banco a devolução pelo MED o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-intermediador",
    title: "Golpe do Falso Intermediador de Vendas",
    description: "O golpista copia o anúncio de alguém que está vendendo um bem (geralmente um carro) e publica um anúncio falso com preço mais baixo. Ao vendedor verdadeiro, diz que vai comprar o bem para quitar uma dívida com um parente ou sócio e pede que não se fale de valores na hora da visita. Ao comprador, conta outra história e também pede silêncio, prometendo um desconto. O comprador vê o bem, paga numa conta indicada pelo golpista e, na hora de transferir o documento, as duas vítimas descobrem que o dinheiro sumiu.",
    img: "/images/golpes/falso-intermediador.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Converse diretamente com o vendedor ou comprador e desconfie de quem pede silêncio sobre o valor",
          "Faça o pagamento somente para a conta do titular do bem, conferindo nome e CPF",
          "Veja o bem pessoalmente e confira a documentação antes de pagar",
          "Desconfie de preços muito abaixo do mercado",
          "Quando possível, use os meios de pagamento oferecidos pela própria plataforma de vendas"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com o anúncio, as conversas e os comprovantes",
          "Denuncie o anúncio falso na plataforma",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-leilao",
    title: "Golpe do Falso Site de Leilão",
    description: "Criminosos criam sites falsos de leilão de veículos e imóveis que copiam a aparência de leiloeiros reais e usam marcas do Detran, de tribunais e de bancos para parecer oficiais. Os lances são muito abaixo do mercado, a negociação passa para o WhatsApp e o pagamento é pedido por Pix ou boleto em conta de terceiros. O bem, claro, não existe.",
    img: "/images/golpes/falso-leilao.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Confira se o leiloeiro está registrado na Junta Comercial do seu estado e se o site é o mesmo informado no registro",
          "Desconfie de preços muito abaixo do mercado e de pressa para pagar",
          "Pagamento em conta de pessoa física ou de empresa sem relação com o leiloeiro é sinal de golpe",
          "Se possível, visite o pátio ou o endereço do leilão antes de dar lances"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints do site e comprovantes",
          "Denuncie o site falso à Junta Comercial e ao leiloeiro verdadeiro, se ele estiver sendo imitado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "propagandas-falsas-facebook",
    title: "Golpe dos Anúncios Falsos no Facebook e Instagram",
    description: "Golpistas pagam anúncios no Facebook e no Instagram usando nomes, logotipos e até vídeos de lojas e famosos, muitas vezes manipulados com inteligência artificial. As ofertas são irresistíveis: produtos com até 90% de desconto, “queima de estoque” ou kits grátis pagando só o frete. O link leva a uma loja falsa, parecida com a original, que fica com o pagamento e com os dados do cartão. O produto nunca chega.",
    img: "/images/golpes/propagandas-falsas-facebook.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de descontos muito acima do normal e de contagens regressivas para fechar a compra",
          "Acesse a loja digitando o endereço oficial em vez de clicar no anúncio",
          "Confira o endereço do site com atenção, letra por letra",
          "Veja há quanto tempo a página existe e o que outros clientes comentam; consulte a reputação no Reclame Aqui",
          "Prefira cartão de crédito virtual a Pix ou boleto em lojas que não conhece"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se pagou com cartão, avise o banco, bloqueie o cartão e conteste a compra",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Denuncie o anúncio: toque nos três pontos (…) do anúncio, escolha “Denunciar” e siga as instruções",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "instagram-promocao-falsa",
    title: "Golpe da Promoção Falsa no Instagram",
    description: "Golpistas criam perfis que copiam lojas e marcas conhecidas, com as mesmas fotos e textos e nomes parecidos, muitas vezes com termos como “promo”, “mkt” ou “oficial”. Depois, anunciam sorteios ou promoções nos stories e pedem que os seguidores cliquem no link da bio para participar. O cadastro serve para roubar dados pessoais e bancários, ou para cobrar uma “taxa de envio” do prêmio.",
    img: "/images/golpes/instagram-promocao-falsa.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Confira se o perfil é o oficial: nome exato, número de seguidores, tempo de existência e link do site da marca",
          "Desconfie de prêmios que exigem pagamento de frete ou taxa",
          "Não informe senhas, dados de cartão ou códigos para participar de sorteios",
          "O Instagram só entra em contato com você por e-mail, e é possível conferir essas mensagens em Configurações > Central de Contas > Senha e segurança > E-mails recentes"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se informou dados de cartão, avise o banco e bloqueie o cartão",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Denuncie o perfil falso no Instagram e avise a marca verdadeira",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-hackeado",
    title: "Golpe do Perfil Hackeado no Instagram",
    description: "Golpistas criam um perfil novo com o nome e as fotos de uma pessoa real, copiando posts e legendas, e seguem os mesmos amigos. Em seguida, publicam que a conta original foi hackeada e que a pessoa perdeu acesso a redes sociais e ao banco. Quando amigos demonstram solidariedade, recebem mensagem direta pedindo um valor pequeno, “só até resolver”, por Pix. A conta original nunca foi invadida: é só a desculpa para o pedido de dinheiro.",
    img: "/images/golpes/instagram-perfil-hackeado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de perfis “novos” de amigos que logo pedem dinheiro",
          "Confirme a história por ligação ou por outro canal antes de transferir qualquer valor",
          "Ative a autenticação de dois fatores no Instagram e confira os logins em Central de Contas > Senha e segurança > Onde você está conectado",
          "Mantenha seu perfil privado se não precisar que ele seja público"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se transferiu dinheiro, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Denuncie o perfil falso como “fingindo ser outra pessoa”",
          "Avise a pessoa que está sendo imitada, para que ela alerte os seguidores",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-da-vitima",
    title: "Golpe das Ofertas Falsas em Perfil Invadido",
    description: "Aqui a conta é realmente invadida, geralmente depois de a vítima clicar em um link falso ou passar um código de verificação. Com o perfil em mãos, o golpista publica stories como se fosse o dono, anunciando itens baratos porque um parente vai se mudar do país, celulares trazidos do exterior, investimentos com lucro garantido, rifas ou vaquinhas. Os seguidores confiam, pagam por Pix e são bloqueados em seguida.",
    img: "/images/golpes/instagram-perfil-da-vitima.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de vendas e investimentos repentinos anunciados por amigos nas redes; confirme por ligação",
          "Nunca passe códigos recebidos por SMS ou e-mail, nem para supostos amigos ou suporte",
          "Ative a autenticação de dois fatores e use uma senha exclusiva para o Instagram"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se perdeu o acesso à conta, use instagram.com/hacked para recuperá-la",
          "Avise seus seguidores por outros canais que a conta foi invadida",
          "Quem pagou deve pedir ao banco a devolução pelo MED do Pix",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-verificado",
    title: "Golpe do Selo de Verificação no Instagram",
    description: "Golpistas abordam criadores de conteúdo e pequenas empresas por direct, e-mail ou anúncios, apresentando-se como consultores ou até como funcionários da Meta, e oferecem o selo azul de verificação mediante pagamento ou preenchimento de um cadastro. O objetivo é roubar login e senha da conta ou cobrar valores altos por um serviço que não existe. Em outra versão, enviam um aviso falso de “violação de direitos autorais” com link para uma página que rouba a senha.",
    img: "/images/golpes/instagram-perfil-verificado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "O selo só é concedido pelo próprio Instagram, pela assinatura Meta Verified feita dentro do app; ninguém vende verificação por fora",
          "A Meta não entra em contato por direct oferecendo selo nem ameaçando apagar a conta",
          "Confira mensagens oficiais em Configurações > Central de Contas > Senha e segurança > E-mails recentes",
          "Nunca informe sua senha ou códigos de login em formulários de terceiros"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Troque a senha imediatamente e ative a autenticação de dois fatores",
          "Se perdeu o acesso, recupere a conta em instagram.com/hacked",
          "Se pagou, peça a devolução ao banco (MED, no caso de Pix)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com as mensagens recebidas",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-emprego",
    title: "Golpe do Falso Emprego",
    description: "Vagas falsas são divulgadas em redes sociais, WhatsApp, Telegram e sites de emprego, muitas vezes usando o nome de empresas conhecidas. Algumas pedem dados pessoais e bancários, usados depois para abrir contas e pedir empréstimos em nome da vítima. Outras cobram taxas de curso, uniforme ou exame. Uma versão muito comum hoje é o “trabalho online”: tarefas simples, como curtir vídeos ou avaliar produtos, pagam alguns reais no início, até que a vítima é convencida a depositar dinheiro para “subir de nível” e não consegue mais sacar.",
    img: "/images/golpes/falso-emprego.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Empresas sérias não cobram nada para contratar nem pedem depósito para você começar",
          "Desconfie de salários altos para tarefas simples e de vagas que não exigem entrevista",
          "Confira a vaga no site oficial ou no LinkedIn da empresa",
          "Não envie fotos de documentos ou dados bancários antes de uma contratação formal"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Não faça novos depósitos, mesmo que prometam liberar o saque",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints das conversas e do anúncio",
          "Se enviou documentos, acompanhe seu CPF no Registrato do Banco Central e em serviços de alerta como o da Serasa",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "falso-motorista-aplicativo",
    title: "Golpe do Falso Motorista de Aplicativo",
    description: "Criminosos se aproveitam de quem espera uma corrida de aplicativo. Alguns param o carro fingindo ser o motorista chamado, para assaltar ou cometer violência contra o passageiro; houve casos de abuso sexual contra mulheres que entraram no carro errado. Outros golpes envolvem cobranças extras na maquininha, pedidos de pagamento por fora do aplicativo e links falsos que imitam o app para roubar dados do cartão.",
    img: "/images/golpes/falso-motorista-aplicativo.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Antes de entrar, confira placa, modelo, cor do carro e o nome e a foto do motorista no aplicativo",
          "Pergunte ao motorista o seu nome, em vez de dizer quem você é",
          "Compartilhe a viagem em tempo real com alguém de confiança e use o botão de emergência do app",
          "Pague sempre pelo aplicativo e nunca aceite cobranças por fora",
          "Ao esperar a corrida, fique em local iluminado e atento ao redor"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Em caso de perigo, ligue imediatamente para a polícia (190)",
          "Denuncie o ocorrido pelo próprio aplicativo de transporte",
          "Se houve cobrança indevida, conteste com o banco e com o aplicativo",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "celular-roubado",
    title: "Golpe do Celular Roubado (Saque das Contas)",
    description: "Depois de roubar ou furtar um celular, muitas vezes desbloqueado na mão da vítima, os criminosos correm para entrar nos aplicativos de bancos e fazer Pix, empréstimos e compras. Eles também usam o WhatsApp da vítima para pedir dinheiro aos contatos e tentam recuperar senhas pelo e-mail salvo no aparelho.",
    img: "/images/golpes/celular-roubado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Use senha forte na tela do celular (não só o desenho) e bloqueio por biometria nos apps de banco",
          "Não salve senhas em notas, fotos ou no navegador do celular",
          "Cadastre-se no Celular Seguro (gov.br/celularseguro) e indique pessoas de confiança para emitir o alerta por você",
          "Ajuste no banco limites menores para Pix à noite e para novos destinatários",
          "Ative a localização e o apagamento remoto (“Encontre meu dispositivo” ou “Buscar”)"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Emita o alerta no Celular Seguro, que avisa bancos e operadoras de uma vez, ou ligue para cada banco",
          "Peça à operadora o bloqueio do chip e do aparelho (pelo IMEI)",
          "Troque as senhas do e-mail, do gov.br e das redes sociais e avise seus contatos pelo WhatsApp de outra pessoa",
          "Se houve Pix ou empréstimos, conteste com o banco e peça a devolução pelo MED",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "sextorsao",
    title: "Golpe da Sextorsão (Nudes)",
    description: "Golpistas criam perfis falsos atraentes em redes sociais e aplicativos de namoro e, depois de alguns dias de conversa, trocam fotos íntimas com a vítima ou a convencem a fazer uma videochamada íntima, que é gravada. Em seguida, ameaçam divulgar o material para família, amigos ou colegas de trabalho se não receberem dinheiro. Em outra versão, alguém se passa por pai da “menor de idade” ou por policial, delegado ou advogado, dizendo que há um inquérito que só será arquivado mediante pagamento. Pagar não encerra as ameaças: os pedidos continuam.",
    img: "/images/golpes/sextorsao.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Não compartilhe fotos ou vídeos íntimos pela internet",
          "Desconfie de perfis desconhecidos que avançam muito rápido para conversas íntimas",
          "Policiais e advogados nunca pedem dinheiro para arquivar investigações",
          "Mantenha sua lista de amigos e seguidores privada"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Não pague: o pagamento geralmente aumenta as exigências",
          "Interrompa o contato, mas guarde prints das mensagens, perfis e números antes de bloquear",
          "Procure a delegacia (de preferência especializada em crimes cibernéticos) e registre boletim de ocorrência",
          "Peça a remoção do conteúdo às plataformas; se envolver menor de idade, denuncie também na SaferNet (new.safernet.org.br)",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "bilhete-premiado",
    title: "Golpe do Bilhete Premiado",
    description: "A vítima, geralmente idosa, é abordada na rua por uma pessoa de aparência humilde que diz ter um bilhete de loteria premiado, mas não poder resgatá-lo por algum motivo. Um segundo golpista, bem vestido, “ouve” a conversa, finge ligar para a Caixa e confirma o prêmio. Os dois convencem a vítima a ficar com o bilhete em troca de uma quantia em dinheiro e a acompanham até o banco para o saque ou a transferência. O bilhete é falso.",
    img: "/images/golpes/bilhete-premiado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Não aceite propostas de desconhecidos na rua envolvendo prêmios, heranças ou dinheiro fácil",
          "Nunca saque dinheiro acompanhado de estranhos",
          "Converse com familiares idosos sobre esse golpe"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Afaste-se e ligue para a polícia (190)",
          "Se fez transferência, avise o banco imediatamente",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com a descrição dos golpistas"
        ]
      }
    ]
  },
  {
    id: "parente-carro-quebrado",
    title: "Golpe do Parente com o Carro Quebrado",
    description: "O golpista liga, geralmente à noite, e pergunta: “Oi, tio, sabe quem está falando?”. Se a vítima diz um nome, ele assume aquela identidade. Depois conta que está de viagem perto da cidade e que o carro quebrou ou sofreu um acidente, e pede uma transferência para pagar o mecânico ou o guincho, prometendo devolver no dia seguinte.",
    img: "/images/golpes/parente-carro-quebrado.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Nunca diga nomes quando alguém pergunta “sabe quem está falando?”; peça que a pessoa se identifique",
          "Desligue e ligue para o número que você já tem do parente",
          "Não faça transferências para contas de terceiros sem confirmar a história"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Se transferiu, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Avise a família para que outros parentes não caiam na mesma história",
          "Se perdeu dinheiro e o banco ou a empresa não resolver, reclame no Procon da sua cidade ou no consumidor.gov.br; em causas de até 20 salários mínimos, dá para entrar no Juizado Especial Cível sem advogado"
        ]
      }
    ]
  },
  {
    id: "deposito-envelope-vazio",
    title: "Golpe do Depósito com Envelope Vazio",
    description: "Em uma venda pela internet, o golpista simula o pagamento com um depósito em envelope vazio no caixa eletrônico e envia o comprovante. O valor aparece como “depósito a confirmar” até ser conferido pelo banco, e nesse meio tempo um motorista de aplicativo busca o produto. Hoje o mesmo truque é feito com comprovantes de Pix falsos ou agendados. Em outra versão, o golpista “deposita a mais” e pede a devolução da diferença por Pix.",
    img: "/images/golpes/deposito-envelope-vazio.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Só entregue o produto depois que o valor estiver disponível no extrato, e não apenas no comprovante",
          "Desconfie de comprovantes enviados por foto ou PDF e de Pix “agendado”",
          "Nunca devolva “valores depositados a mais” antes de confirmar o crédito com o banco"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Avise o banco e confirme se o depósito foi realmente compensado",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com o anúncio, as conversas e o comprovante falso",
          "Denuncie o comprador na plataforma de vendas"
        ]
      }
    ]
  },
  {
    id: "golpe-do-mecanico",
    title: "Golpe do Mecânico de Rua",
    description: "Um suposto mecânico aborda o motorista no trânsito, no semáforo ou no posto, dizendo que o carro está vazando óleo, com um barulho estranho ou que caiu uma peça. Às vezes, ele mesmo provoca o defeito, como desligar um cabo da bateria ou jogar óleo embaixo do carro. Depois oferece um conserto na hora e cobra um valor muito acima do justo, muitas vezes sem ter feito nada além de religar o que ele mesmo desligou.",
    img: "/images/golpes/golpe-do-mecanico.jpg",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Desconfie de abordagens no trânsito de quem diz que seu carro tem problema",
          "Não pare em local isolado; siga até um posto movimentado ou uma oficina de confiança",
          "Nunca autorize conserto sem orçamento por escrito",
          "Faça revisões periódicas e conheça o estado do seu carro"
        ]
      },
      {
        title: "Como Resolver?",
        description: [
          "Não pague valores abusivos sob pressão; se se sentir ameaçado, ligue para a polícia (190)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com a descrição dos envolvidos e o local",
          "Se pagou com cartão ou Pix, avise o banco imediatamente"
        ]
      }
    ]
  }
];

/** Golpes marcados como "em alta", na ordem do catálogo. */
export const golpesEmAlta = golpesData.filter((golpe) => golpe.emAlta);
