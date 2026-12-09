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
}

export const golpesData: Golpe[] = [
  {
    id: "pix-falso",
    title: "Golpe do PIX Falso",
    description: "Criminosos usam o Pix porque a transferência é instantânea e difícil de reverter. Os truques mais comuns são o falso “bug do Pix”, que promete devolver em dobro qualquer valor enviado para uma chave; comprovantes de Pix falsos enviados a vendedores; pedidos de dinheiro feitos por contas clonadas de amigos e parentes; e cobranças falsas por QR Code. Em todos os casos, o dinheiro vai direto para contas controladas pelos golpistas ou por “laranjas”.",
    img: "https://images.pexels.com/photos/6801648/pexels-photo-6801648.jpeg?auto=compress&cs=tinysrgb&w=800",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Antes de confirmar, confira o nome e a instituição do recebedor que aparecem na tela do Pix",
          "Não existe “bug do Pix” nem Pix que volta em dobro: nunca transfira esperando receber algo em troca",
          "Vendedor: só entregue o produto depois de ver o valor creditado no extrato do banco, não apenas o comprovante",
          "Cadastre chaves Pix apenas no app ou no internet banking oficial; nenhum banco faz isso por ligação ou WhatsApp",
          "Confirme por ligação ou pessoalmente qualquer pedido de dinheiro feito por mensagem, mesmo de conhecidos",
          "Ajuste no app do banco limites menores para Pix à noite e para novos destinatários"
        ]
      },
      {
        title: "O que Fazer?",
        description: [
          "Peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes (o prazo é de até 80 dias, mas quanto antes, maior a chance de haver saldo para bloquear)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado, com prints, comprovantes, chave Pix e ID da transação",
          "Guarde todas as evidências: mensagens, comprovantes, perfis e números usados pelos golpistas",
          "Se o banco não resolver, registre reclamação no Banco Central (bcb.gov.br) e no consumidor.gov.br"
        ]
      }
    ]
  },
  {
    id: "whatsapp-clonado",
    title: "Golpe do WhatsApp Clonado",
    description: "Golpistas tomam o controle da conta de WhatsApp da vítima para pedir dinheiro aos contatos dela. O número costuma ser obtido em anúncios de sites de compra e venda ou em redes sociais. O criminoso se passa por funcionário da plataforma, de uma empresa ou do próprio WhatsApp e, com alguma desculpa (confirmar o anúncio, atualizar cadastro, evitar bloqueio), pede o código de 6 dígitos que chega por SMS. Esse código é a verificação do WhatsApp: ao repassá-lo, a vítima perde a conta, e o golpista passa a pedir dinheiro “emprestado” aos amigos e familiares dela.",
    img: "https://images.pexels.com/photos/147413/twitter-facebook-together-exchange-147413.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Reinstale o WhatsApp e faça login com seu número para receber um novo código e derrubar o golpista; repita se necessário",
          "Se não conseguir, peça ajuda ao suporte oficial do WhatsApp (no app, em Configurações > Ajuda) informando que a conta foi roubada",
          "Avise seus contatos por outros canais (ligação, redes sociais) para que não façam transferências",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado e guarde prints das conversas",
          "Se alguém transferiu dinheiro, oriente a pessoa a contestar o Pix pelo MED no banco dela"
        ]
      }
    ]
  },
  {
    id: "whatsapp-perfil-falso",
    title: "Golpe do WhatsApp com Foto Falsa",
    description: "Diferente da clonagem, aqui o golpista não invade a conta: ele cria um novo número de WhatsApp usando a foto e o nome da vítima, geralmente copiados do próprio WhatsApp ou de redes sociais. Depois, manda mensagem para amigos e parentes dizendo que trocou de número e, pouco depois, pede dinheiro para pagar uma conta urgente, quase sempre em nome de outra pessoa.",
    img: "https://images.pexels.com/photos/46924/pexels-photo-46924.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Denuncie e bloqueie o número falso no próprio WhatsApp (abra a conversa, toque no nome do contato e em “Denunciar”)",
          "Se estão usando seu nome, avise amigos e familiares imediatamente",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints da conversa e o número usado",
          "Se houve transferência, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes"
        ]
      }
    ]
  },
  {
    id: "falso-sequestro",
    title: "Golpe do Falso Sequestro",
    description: "Criminosos ligam, muitas vezes de dentro de presídios, dizendo ter sequestrado um parente. Às vezes uma voz chorando se passa pelo familiar, e hoje também há casos com voz imitada por inteligência artificial a partir de vídeos publicados nas redes. Assustada, a vítima acaba falando nomes e detalhes que tornam a história mais convincente. Os golpistas exigem Pix ou depósito imediato e mantêm a pessoa na linha para que ela não consiga falar com o familiar. Em algumas versões, também ligam para o “sequestrado” e o convencem a se esconder e desligar o celular, para que pareça mesmo desaparecido.",
    img: "https://images.pexels.com/photos/33999/man-person-cute-young.jpg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Mantenha a calma e desligue; não continue a conversa",
          "Tente falar com o familiar por outros meios, ou peça que outra pessoa ligue enquanto você aguarda",
          "Não faça transferências ou pagamentos",
          "Ligue para a polícia (190) e relate o caso",
          "Se pagou, avise o banco imediatamente e registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado"
        ]
      }
    ]
  },
  {
    id: "cartao-clonado",
    title: "Golpe do Cartão Clonado",
    description: "Fraudadores copiam dados do cartão com dispositivos instalados em caixas eletrônicos, maquininhas adulteradas, sites falsos ou vazamentos de dados. Com essas informações, fazem compras online e saques indevidos em nome da vítima.",
    img: "https://images.pexels.com/photos/164527/pexels-photo-164527.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Bloqueie o cartão imediatamente pelo app ou pela central do banco",
          "Verifique todas as transações e conteste as que não reconhecer",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Solicite um novo cartão e troque as senhas"
        ]
      }
    ]
  },
  {
    id: "romance-virtual",
    title: "Golpe do Romance Virtual",
    description: "Criminosos criam perfis falsos em redes sociais e aplicativos de relacionamento, normalmente com fotos de pessoas atraentes e histórias de quem mora ou trabalha no exterior. Depois de semanas de conversa e declarações de amor, surge o pedido de dinheiro: uma emergência médica, uma passagem para vir ao Brasil ou um “presente” com joias e dinheiro que teria ficado preso na alfândega e só seria liberado mediante pagamento de taxas. Há também casos que evoluem para falsos investimentos em criptomoedas ou para ameaças e extorsão.",
    img: "https://images.pexels.com/photos/267350/pexels-photo-267350.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Pare imediatamente qualquer envio de dinheiro, mesmo diante de ameaças",
          "Guarde todas as conversas e comprovantes",
          "Bloqueie e denuncie o perfil na plataforma",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado ou procure a delegacia mais próxima em caso de extorsão",
          "Procure apoio psicológico se necessário; não há motivo para vergonha"
        ]
      }
    ]
  },
  {
    id: "phishing",
    title: "Golpe do Phishing e dos Links Falsos",
    description: "Phishing é a fraude em que golpistas se passam por bancos, lojas, órgãos do governo, empresas de entrega ou serviços conhecidos para roubar dados como senhas, números de cartão e CPF. As mensagens chegam por e-mail, SMS, WhatsApp, redes sociais ou anúncios patrocinados em buscadores e sempre criam urgência: conta que será bloqueada, compra não reconhecida, encomenda retida, multa, pontos que vão expirar, prêmio ou benefício a receber. O link leva a um site que imita o original e captura tudo o que é digitado, ou instala um aplicativo malicioso no celular.",
    img: "https://images.pexels.com/photos/30885916/pexels-photo-30885916.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se digitou dados bancários, avise o banco imediatamente, bloqueie cartões e troque as senhas",
          "Troque as senhas de e-mail e redes sociais que possam ter sido expostas",
          "Se instalou algo suspeito, desinstale, rode um antivírus ou procure assistência técnica",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Encaminhe e-mails falsos à empresa imitada e denuncie a mensagem na plataforma"
        ]
      }
    ]
  },
  {
    id: "falsa-central-banco",
    title: "Golpe da Falsa Central do Banco",
    description: "O golpista liga, envia SMS ou mensagem se passando pela central de atendimento ou pelo setor de segurança do banco, avisando sobre uma compra suspeita ou um problema na conta. Muitas vezes o número que aparece na tela parece ser o do banco. Para “resolver”, ele pede senhas, códigos, que a vítima instale um aplicativo de acesso remoto, acesse um site falso ou faça um Pix para uma “conta segura”. Com isso, os criminosos esvaziam a conta.",
    img: "https://images.pexels.com/photos/9985565/pexels-photo-9985565.jpeg?auto=compress&cs=tinysrgb&w=800",
    steps: [
      {
        title: "Como Prevenir?",
        description: [
          "Bancos não pedem senha, código de segurança, Pix para “conta segura” nem instalação de aplicativos por telefone",
          "Desligue e ligue você mesmo para o número oficial que está no verso do cartão ou no app, de preferência de outro telefone",
          "Nunca instale aplicativos de acesso remoto a pedido de quem ligou",
          "Não confie apenas no número que aparece na tela; ele pode ser falsificado"
        ]
      },
      {
        title: "O que Fazer?",
        description: [
          "Ligue para o banco pelo canal oficial e bloqueie cartões, senhas e acessos",
          "Se fez Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Desinstale aplicativos que tenha instalado durante a ligação"
        ]
      }
    ]
  },
  {
    id: "troca-de-cartao",
    title: "Golpe da Troca do Cartão (Falso Motoboy)",
    description: "Criminosos ligam fingindo ser do banco e falam sobre uma compra suspeita no cartão. Para parecer legítimo, pedem que a vítima ligue para o número do verso do cartão, mas mantêm a linha ocupada e simulam o atendimento, com música de espera e tudo. Durante a falsa ligação, conseguem a senha e avisam que um funcionário ou motoboy vai buscar o cartão “para perícia”. Com o cartão e a senha em mãos, fazem compras e saques.",
    img: "https://images.pexels.com/photos/5750230/pexels-photo-5750230.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Bloqueie o cartão imediatamente pelo app ou pela central oficial",
          "Conteste com o banco as transações que não reconhecer",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Se o golpista foi até sua casa, ligue para a polícia (190)"
        ]
      }
    ]
  },
  {
    id: "falso-emprestimo",
    title: "Golpe do Falso Empréstimo",
    description: "Golpistas anunciam crédito fácil em redes sociais, sites e mensagens, muitas vezes usando o nome e a marca de bancos e financeiras conhecidas, com promessas de aprovação sem consulta ao SPC/Serasa. Depois do contato, exigem um pagamento antecipado para liberar o dinheiro: taxa de cadastro, seguro, IOF ou “comprovação de renda”. Novas cobranças surgem até a vítima perceber que o empréstimo nunca vai sair.",
    img: "https://images.pexels.com/photos/5912592/pexels-photo-5912592.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Interrompa os pagamentos imediatamente",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado e guarde comprovantes e conversas",
          "Denuncie o anúncio na rede social e registre reclamação no consumidor.gov.br"
        ]
      }
    ]
  },
  {
    id: "falso-intermediador",
    title: "Golpe do Falso Intermediador de Vendas",
    description: "O golpista copia o anúncio de alguém que está vendendo um bem (geralmente um carro) e publica um anúncio falso com preço mais baixo. Ao vendedor verdadeiro, diz que vai comprar o bem para quitar uma dívida com um parente ou sócio e pede que não se fale de valores na hora da visita. Ao comprador, conta outra história e também pede silêncio, prometendo um desconto. O comprador vê o bem, paga numa conta indicada pelo golpista e, na hora de transferir o documento, as duas vítimas descobrem que o dinheiro sumiu.",
    img: "https://images.pexels.com/photos/6237886/pexels-photo-6237886.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com o anúncio, as conversas e os comprovantes",
          "Denuncie o anúncio falso na plataforma"
        ]
      }
    ]
  },
  {
    id: "falso-leilao",
    title: "Golpe do Falso Site de Leilão",
    description: "Criminosos criam sites falsos de leilão de veículos e imóveis que copiam a aparência de leiloeiros reais e usam marcas do Detran, de tribunais e de bancos para parecer oficiais. Os lances são muito abaixo do mercado, a negociação passa para o WhatsApp e o pagamento é pedido por Pix ou boleto em conta de terceiros. O bem, claro, não existe.",
    img: "https://images.pexels.com/photos/14973610/pexels-photo-14973610.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints do site e comprovantes",
          "Denuncie o site falso à Junta Comercial e ao leiloeiro verdadeiro, se ele estiver sendo imitado"
        ]
      }
    ]
  },
  {
    id: "propagandas-falsas-facebook",
    title: "Golpe dos Anúncios Falsos no Facebook e Instagram",
    description: "Golpistas pagam anúncios no Facebook e no Instagram usando nomes, logotipos e até vídeos de lojas e famosos, muitas vezes manipulados com inteligência artificial. As ofertas são irresistíveis: produtos com até 90% de desconto, “queima de estoque” ou kits grátis pagando só o frete. O link leva a uma loja falsa, parecida com a original, que fica com o pagamento e com os dados do cartão. O produto nunca chega.",
    img: "https://images.pexels.com/photos/7661069/pexels-photo-7661069.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se pagou com cartão, avise o banco, bloqueie o cartão e conteste a compra",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Denuncie o anúncio: toque nos três pontos (…) do anúncio, escolha “Denunciar” e siga as instruções"
        ]
      }
    ]
  },
  {
    id: "instagram-promocao-falsa",
    title: "Golpe da Promoção Falsa no Instagram",
    description: "Golpistas criam perfis que copiam lojas e marcas conhecidas, com as mesmas fotos e textos e nomes parecidos, muitas vezes com termos como “promo”, “mkt” ou “oficial”. Depois, anunciam sorteios ou promoções nos stories e pedem que os seguidores cliquem no link da bio para participar. O cadastro serve para roubar dados pessoais e bancários, ou para cobrar uma “taxa de envio” do prêmio.",
    img: "https://images.pexels.com/photos/607812/pexels-photo-607812.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se informou dados de cartão, avise o banco e bloqueie o cartão",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Denuncie o perfil falso no Instagram e avise a marca verdadeira",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-hackeado",
    title: "Golpe do Perfil Hackeado no Instagram",
    description: "Golpistas criam um perfil novo com o nome e as fotos de uma pessoa real, copiando posts e legendas, e seguem os mesmos amigos. Em seguida, publicam que a conta original foi hackeada e que a pessoa perdeu acesso a redes sociais e ao banco. Quando amigos demonstram solidariedade, recebem mensagem direta pedindo um valor pequeno, “só até resolver”, por Pix. A conta original nunca foi invadida: é só a desculpa para o pedido de dinheiro.",
    img: "https://images.pexels.com/photos/5935783/pexels-photo-5935783.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se transferiu dinheiro, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Denuncie o perfil falso como “fingindo ser outra pessoa”",
          "Avise a pessoa que está sendo imitada, para que ela alerte os seguidores",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-da-vitima",
    title: "Golpe das Ofertas Falsas em Perfil Invadido",
    description: "Aqui a conta é realmente invadida, geralmente depois de a vítima clicar em um link falso ou passar um código de verificação. Com o perfil em mãos, o golpista publica stories como se fosse o dono, anunciando itens baratos porque um parente vai se mudar do país, celulares trazidos do exterior, investimentos com lucro garantido, rifas ou vaquinhas. Os seguidores confiam, pagam por Pix e são bloqueados em seguida.",
    img: "https://images.pexels.com/photos/5198284/pexels-photo-5198284.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se perdeu o acesso à conta, use instagram.com/hacked para recuperá-la",
          "Avise seus seguidores por outros canais que a conta foi invadida",
          "Quem pagou deve pedir ao banco a devolução pelo MED do Pix",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado"
        ]
      }
    ]
  },
  {
    id: "instagram-perfil-verificado",
    title: "Golpe do Selo de Verificação no Instagram",
    description: "Golpistas abordam criadores de conteúdo e pequenas empresas por direct, e-mail ou anúncios, apresentando-se como consultores ou até como funcionários da Meta, e oferecem o selo azul de verificação mediante pagamento ou preenchimento de um cadastro. O objetivo é roubar login e senha da conta ou cobrar valores altos por um serviço que não existe. Em outra versão, enviam um aviso falso de “violação de direitos autorais” com link para uma página que rouba a senha.",
    img: "https://images.pexels.com/photos/16229745/pexels-photo-16229745.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Troque a senha imediatamente e ative a autenticação de dois fatores",
          "Se perdeu o acesso, recupere a conta em instagram.com/hacked",
          "Se pagou, peça a devolução ao banco (MED, no caso de Pix)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com as mensagens recebidas"
        ]
      }
    ]
  },
  {
    id: "falso-emprego",
    title: "Golpe do Falso Emprego",
    description: "Vagas falsas são divulgadas em redes sociais, WhatsApp, Telegram e sites de emprego, muitas vezes usando o nome de empresas conhecidas. Algumas pedem dados pessoais e bancários, usados depois para abrir contas e pedir empréstimos em nome da vítima. Outras cobram taxas de curso, uniforme ou exame. Uma versão muito comum hoje é o “trabalho online”: tarefas simples, como curtir vídeos ou avaliar produtos, pagam alguns reais no início, até que a vítima é convencida a depositar dinheiro para “subir de nível” e não consegue mais sacar.",
    img: "https://images.pexels.com/photos/38824376/pexels-photo-38824376.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Não faça novos depósitos, mesmo que prometam liberar o saque",
          "Se pagou por Pix, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com prints das conversas e do anúncio",
          "Se enviou documentos, acompanhe seu CPF no Registrato do Banco Central e em serviços de alerta como o da Serasa"
        ]
      }
    ]
  },
  {
    id: "falso-motorista-aplicativo",
    title: "Golpe do Falso Motorista de Aplicativo",
    description: "Criminosos se aproveitam de quem espera uma corrida de aplicativo. Alguns param o carro fingindo ser o motorista chamado, para assaltar ou cometer violência contra o passageiro; houve casos de abuso sexual contra mulheres que entraram no carro errado. Outros golpes envolvem cobranças extras na maquininha, pedidos de pagamento por fora do aplicativo e links falsos que imitam o app para roubar dados do cartão.",
    img: "https://images.pexels.com/photos/36314234/pexels-photo-36314234.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Em caso de perigo, ligue imediatamente para a polícia (190)",
          "Denuncie o ocorrido pelo próprio aplicativo de transporte",
          "Se houve cobrança indevida, conteste com o banco e com o aplicativo",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado"
        ]
      }
    ]
  },
  {
    id: "sextorsao",
    title: "Golpe da Sextorsão (Nudes)",
    description: "Golpistas criam perfis falsos atraentes em redes sociais e aplicativos de namoro e, depois de alguns dias de conversa, trocam fotos íntimas com a vítima ou a convencem a fazer uma videochamada íntima, que é gravada. Em seguida, ameaçam divulgar o material para família, amigos ou colegas de trabalho se não receberem dinheiro. Em outra versão, alguém se passa por pai da “menor de idade” ou por policial, delegado ou advogado, dizendo que há um inquérito que só será arquivado mediante pagamento. Pagar não encerra as ameaças: os pedidos continuam.",
    img: "https://images.pexels.com/photos/6963096/pexels-photo-6963096.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Não pague: o pagamento geralmente aumenta as exigências",
          "Interrompa o contato, mas guarde prints das mensagens, perfis e números antes de bloquear",
          "Procure a delegacia (de preferência especializada em crimes cibernéticos) e registre boletim de ocorrência",
          "Peça a remoção do conteúdo às plataformas; se envolver menor de idade, denuncie também na SaferNet (new.safernet.org.br)"
        ]
      }
    ]
  },
  {
    id: "bilhete-premiado",
    title: "Golpe do Bilhete Premiado",
    description: "A vítima, geralmente idosa, é abordada na rua por uma pessoa de aparência humilde que diz ter um bilhete de loteria premiado, mas não poder resgatá-lo por algum motivo. Um segundo golpista, bem vestido, “ouve” a conversa, finge ligar para a Caixa e confirma o prêmio. Os dois convencem a vítima a ficar com o bilhete em troca de uma quantia em dinheiro e a acompanham até o banco para o saque ou a transferência. O bilhete é falso.",
    img: "https://images.pexels.com/photos/5550130/pexels-photo-5550130.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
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
    img: "https://images.pexels.com/photos/7551605/pexels-photo-7551605.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Se transferiu, peça ao seu banco a devolução pelo MED (Mecanismo Especial de Devolução do Pix), usando o botão de contestação no app ou a central de atendimento, o quanto antes",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado",
          "Avise a família para que outros parentes não caiam na mesma história"
        ]
      }
    ]
  },
  {
    id: "deposito-envelope-vazio",
    title: "Golpe do Depósito com Envelope Vazio",
    description: "Em uma venda pela internet, o golpista simula o pagamento com um depósito em envelope vazio no caixa eletrônico e envia o comprovante. O valor aparece como “depósito a confirmar” até ser conferido pelo banco, e nesse meio tempo um motorista de aplicativo busca o produto. Hoje o mesmo truque é feito com comprovantes de Pix falsos ou agendados. Em outra versão, o golpista “deposita a mais” e pede a devolução da diferença por Pix.",
    img: "https://images.pexels.com/photos/190295/pexels-photo-190295.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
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
    img: "https://images.pexels.com/photos/37809545/pexels-photo-37809545.jpeg?auto=compress&cs=tinysrgb&w=800",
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
        title: "O que Fazer?",
        description: [
          "Não pague valores abusivos sob pressão; se se sentir ameaçado, ligue para a polícia (190)",
          "Registre um boletim de ocorrência, de preferência pela delegacia eletrônica do seu estado com a descrição dos envolvidos e o local",
          "Se pagou com cartão ou Pix, avise o banco imediatamente"
        ]
      }
    ]
  }
];
