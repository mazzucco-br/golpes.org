// Configuração do Google Form que recebe as denúncias.
// Gere estes valores rodando scripts/criar-google-form.gs no Google Apps Script
// e cole aqui o bloco que ele imprime no registro de execução.
export const GOOGLE_FORM = {
  formId: '1FAIpQLScCDV9ENz_Kogp8E0vR0B7MAObr7g6k-_2-Kd5F__NOD4XPdA',
  entries: {
    categoria: 'entry.1653401069',
    titulo: 'entry.362233722',
    descricao: 'entry.1998037965',
    anonima: 'entry.1171687424',
    nome: 'entry.1399955207',
    email: 'entry.577536359'
  }
};

// Precisam ser idênticas às opções do Google Form.
export const CATEGORIAS: { value: string; label: string }[] = [
  { value: 'pix', label: 'PIX / Transferências' },
  { value: 'whatsapp', label: 'WhatsApp / Redes Sociais' },
  { value: 'cartao', label: 'Cartão de Crédito/Débito' },
  { value: 'romance', label: 'Romance Virtual' },
  { value: 'sequestro', label: 'Falso Sequestro' },
  { value: 'phishing', label: 'Phishing / Sites Falsos' },
  { value: 'telefone', label: 'Golpes por Telefone' },
  { value: 'outros', label: 'Outros' }
];
