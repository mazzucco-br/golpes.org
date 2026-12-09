/**
 * Cria o Google Form de denúncias do golpes.org.
 *
 * Como usar:
 * 1. Abra https://script.google.com e crie um projeto novo.
 * 2. Cole este arquivo inteiro no editor e salve.
 * 3. Escolha a função "criarFormularioDeDenuncia" e clique em Executar
 *    (autorize o acesso ao Google Forms quando pedir).
 * 4. Abra "Registro de execução": ele mostra o link do formulário e um
 *    bloco de código para colar em src/config/googleForm.ts no site.
 */

// Estas opções precisam ser idênticas às do site (src/config/googleForm.ts).
var CATEGORIAS = [
  'PIX / Transferências',
  'WhatsApp / Redes Sociais',
  'Cartão de Crédito/Débito',
  'Romance Virtual',
  'Falso Sequestro',
  'Phishing / Sites Falsos',
  'Golpes por Telefone',
  'Outros'
];

function criarFormularioDeDenuncia() {
  var form = FormApp.create('Denúncias de golpes - golpes.org');
  form.setDescription(
    'Denúncias enviadas pelo site golpes.org. ' +
    'Este formulário não substitui o boletim de ocorrência.'
  );
  form.setCollectEmail(false);
  form.setLimitOneResponsePerUser(false);
  form.setConfirmationMessage('Obrigado! Sua denúncia foi recebida.');

  var categoria = form.addListItem()
    .setTitle('Categoria do golpe')
    .setChoiceValues(CATEGORIAS)
    .setRequired(true);

  var titulo = form.addTextItem()
    .setTitle('Título do golpe')
    .setRequired(true);

  var descricao = form.addParagraphTextItem()
    .setTitle('Descrição detalhada')
    .setHelpText('Não inclua CPF, senhas ou números de conta.')
    .setRequired(true);

  var anonima = form.addMultipleChoiceItem()
    .setTitle('Denúncia anônima?')
    .setChoiceValues(['Sim', 'Não'])
    .setRequired(true);

  var nome = form.addTextItem().setTitle('Nome completo');
  var email = form.addTextItem().setTitle('E-mail');

  // Planilha com as respostas, para facilitar a leitura.
  var planilha = SpreadsheetApp.create('Respostas - Denúncias golpes.org');
  form.setDestination(FormApp.DestinationType.SPREADSHEET, planilha.getId());

  // Descobre os IDs "entry.NNN" de cada pergunta com uma URL pré-preenchida.
  var resposta = form.createResponse()
    .withItemResponse(categoria.createResponse(CATEGORIAS[0]))
    .withItemResponse(titulo.createResponse('x'))
    .withItemResponse(descricao.createResponse('x'))
    .withItemResponse(anonima.createResponse('Sim'))
    .withItemResponse(nome.createResponse('x'))
    .withItemResponse(email.createResponse('x'));
  var ids = (resposta.toPrefilledUrl().match(/entry\.\d+/g) || []);
  if (ids.length !== 6) throw new Error('Não consegui ler os IDs das perguntas: ' + ids.join(', '));

  var publicId = form.getPublishedUrl().match(/\/forms\/d\/e\/([^/]+)\//)[1];

  var config =
    "export const GOOGLE_FORM = {\n" +
    "  formId: '" + publicId + "',\n" +
    "  entries: {\n" +
    "    categoria: '" + ids[0] + "',\n" +
    "    titulo: '" + ids[1] + "',\n" +
    "    descricao: '" + ids[2] + "',\n" +
    "    anonima: '" + ids[3] + "',\n" +
    "    nome: '" + ids[4] + "',\n" +
    "    email: '" + ids[5] + "'\n" +
    "  }\n" +
    "};";

  Logger.log('Formulário (para editar): ' + form.getEditUrl());
  Logger.log('Formulário (público): ' + form.getPublishedUrl());
  Logger.log('Planilha de respostas: ' + planilha.getUrl());
  Logger.log('Cole no site, em src/config/googleForm.ts (substituindo o objeto GOOGLE_FORM):\n\n' + config);
}
