// Modelo de questionário de segurança para fornecedores: [tema, pergunta, evidência, referência].
// Gera a tabela da matéria e a planilha /assets/docs/modelo-questionario-fornecedores.csv.
// Referências: controles do Anexo A da ISO/IEC 27001:2022 e artigos da LGPD (Lei 13.709/2018).
exports.PERGUNTAS = [
  ['Governança', 'A empresa tem política de segurança da informação aprovada pela direção e revisada periodicamente?', 'Política com data e aprovação', 'ISO 5.1'],
  ['Governança', 'Há uma pessoa responsável pela segurança da informação?', 'Nome, cargo e contato', 'ISO 5.2'],
  ['Governança', 'A segurança passa por avaliação independente, como certificação ou auditoria?', 'Certificado ISO 27001 com o escopo ou relatório SOC 2', 'ISO 5.35'],
  ['Pessoas', 'Os colaboradores recebem treinamento de segurança e privacidade?', 'Registro de treinamento do último ano', 'ISO 6.3'],
  ['Acessos', 'O acesso aos dados do cliente segue o menor privilégio e é revisado periodicamente?', 'Registro da última revisão de acessos', 'ISO 5.15 e 5.18'],
  ['Acessos', 'A autenticação em múltiplos fatores é exigida em acessos remotos e administrativos?', 'Print da configuração', 'ISO 8.2 e 8.5'],
  ['Proteção de dados', 'Os dados são criptografados em trânsito e armazenados?', 'Descrição técnica ou print da configuração', 'ISO 8.24'],
  ['Proteção de dados', 'Os dados do cliente são excluídos ou devolvidos ao fim do contrato?', 'Procedimento e prazo de exclusão', 'ISO 8.10 e LGPD art. 16'],
  ['Operação', 'Há cópias de segurança com teste de restauração?', 'Relatório do último teste', 'ISO 8.13'],
  ['Operação', 'As vulnerabilidades são identificadas e corrigidas em prazos definidos?', 'Relatório recente e prazos por severidade', 'ISO 8.8'],
  ['Operação', 'As atividades em sistemas críticos são registradas e monitoradas?', 'Exemplo de registro e tempo de retenção', 'ISO 8.15 e 8.16'],
  ['Operação', 'O desenvolvimento de software segue práticas de segurança?', 'Procedimento ou resultado de teste de intrusão', 'ISO 8.25 e 8.29'],
  ['Continuidade', 'Existe plano de continuidade para os serviços prestados, com testes?', 'Plano e registro do último teste', 'ISO 5.29 e 5.30'],
  ['Incidentes', 'Há processo de resposta a incidentes, com prazo definido para avisar o cliente?', 'Procedimento e prazo em horas', 'ISO 5.24 e LGPD art. 48'],
  ['Incidentes', 'Houve incidente relevante nos últimos 24 meses?', 'Resumo do incidente e das correções', 'ISO 5.27'],
  ['Subcontratados', 'Quais subcontratados acessam os dados do cliente e como são avaliados?', 'Lista de subcontratados e critério de avaliação', 'ISO 5.19 e 5.21'],
  ['Nuvem', 'Em quais provedores e países os dados ficam armazenados?', 'Lista de provedores e regiões', 'ISO 5.23 e LGPD art. 33'],
  ['Privacidade', 'A empresa mantém registro das operações de tratamento de dados pessoais?', 'Trecho do registro referente ao serviço', 'LGPD art. 37'],
  ['Privacidade', 'Há um encarregado ou canal de contato para assuntos de privacidade?', 'Nome ou canal de contato', 'LGPD art. 41'],
  ['Privacidade', 'Os dados pessoais são tratados só conforme as instruções do cliente?', 'Cláusula contratual ou política', 'LGPD art. 39'],
];

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
exports.tabela = () => `<div class="tabela" role="region" aria-label="Modelo de questionário de segurança para fornecedores" tabindex="0"><table>
<thead><tr><th scope="col">#</th><th scope="col">Tema</th><th scope="col">Pergunta</th><th scope="col">Evidência a pedir</th><th scope="col">Referência</th></tr></thead>
<tbody>
${exports.PERGUNTAS.map((l, i) => `<tr><td>${i + 1}</td>${l.map(c => `<td>${esc(c)}</td>`).join('')}</tr>`).join('\n')}
</tbody></table></div>`;

// Separador ";" e BOM para abrir direto no Excel em português
exports.csv = () => '\ufeff' + [['Nº', 'Tema', 'Pergunta', 'Evidência a pedir', 'Referência', 'Resposta (Atende / Parcial / Não atende / Não se aplica)', 'Evidência recebida', 'Observações'],
  ...exports.PERGUNTAS.map((l, i) => [i + 1, ...l, '', '', ''])].map(l => l.map(c => `"${String(c).replace(/"/g, '""')}"`).join(';')).join('\r\n') + '\r\n';
