# Fundo de Investimento 7 CG - TODO

## Banco de Dados
- [x] Criar tabela de participantes (id, nome, email, número de cotas, data de entrada, data de saída)
- [x] Criar tabela de cotas (id, participante_id, quantidade, valor_unitário, data_aquisição)
- [x] Criar tabela de adiantamentos (id, corretor_id, valor, taxa, tipo_imóvel, data_adiantamento, data_previsão_recebimento, data_pagamento_efetivo, status)
- [x] Criar tabela de movimentações financeiras (id, tipo, descrição, valor, data, categoria)
- [x] Criar tabela de formulários de investimento (id, tipo, status, data_criação, assinaturas_necessárias)
- [x] Criar tabela de assinaturas (id, formulário_id, participante_id, assinado, data_assinatura)
- [x] Criar tabela de documentos/anexos (id, formulário_id, nome_arquivo, url_arquivo, tipo_documento)
- [x] Criar tabela de distribuição de lucros (id, ano, valor_total, data_distribuição, status)
- [x] Criar tabela de histórico de cotas (id, participante_id, ação, quantidade, data)

## Autenticação e Controle de Acesso
- [x] Implementar sistema de roles (admin/usuário)
- [x] Criar página de login (integrado com Manus OAuth)
- [x] Implementar proteção de rotas baseada em roles
- [ ] Criar página de gestão de usuários (admin)

## Gestão de Participantes
- [x] Criar página de cadastro de participantes
- [x] Implementar listagem de participantes com filtros
- [x] Criar formulário de edição de participantes
- [ ] Implementar controle de entrada/saída em janeiro
- [ ] Criar sistema de transferência de cotas entre participantes
- [x] Implementar validação de múltiplos de R$ 5.000

## Módulo de Adiantamentos
- [x] Criar página de novo adiantamento
- [x] Implementar cálculo automático de taxas (5% terreno, 15% obra)
- [x] Criar listagem de adiantamentos com filtros por status
- [x] Implementar sistema de atualização de status (em aberto → atrasado → pago)
- [x] Criar formulário de registro de pagamento
- [ ] Implementar validação de data de recebimento vs. data de pagamento

## Formulários de Investimento
- [x] Criar formulário de destino de investimento
- [x] Criar formulário de retorno de investimento
- [ ] Implementar sistema de assinatura digital (checkbox com data/hora)
- [ ] Criar sistema de upload de documentos
- [ ] Implementar validação de assinatura de todos os participantes
- [x] Criar arquivo/histórico de formulários

## Dashboard
- [x] Criar widget de saldo total do fundo
- [x] Criar widget de lista de participantes e cotas
- [x] Criar widget de adiantamentos (em aberto, atrasado, pago)
- [x] Criar widget de movimentações recentes
- [x] Implementar gráficos de distribuição de cotas (Recharts)
- [x] Implementar gráficos de evolução do fundo (gráfico de linha)

## Distribuição de Lucros
- [x] Criar página de gestão de distribuição anual
- [x] Implementar cálculo proporcional de lucros por cota (testes passando)
- [ ] Criar sistema de aprovação de distribuição
- [ ] Implementar registro de distribuição no histórico
- [ ] Criar relatório de distribuição

## Relatórios
- [x] Criar relatório de movimentações financeiras
- [x] Criar relatório de histórico de adiantamentos por corretor
- [x] Criar relatório de cotas por participante
- [ ] Implementar exportação de relatórios (PDF/Excel)
- [ ] Criar relatório de distribuição de lucros

## Painel Administrativo
- [ ] Criar página de gestão de usuários
- [ ] Implementar aprovação/rejeição de formulários
- [ ] Criar página de auditoria de operações
- [ ] Implementar controle de permissões granulares

## Notificações
- [ ] Implementar sistema de alertas para adiantamentos atrasados
- [ ] Criar notificações para formulários pendentes de assinatura
- [ ] Implementar notificações de eventos importantes do fundo
- [ ] Criar centro de notificações

## Interface e Design
- [ ] Definir paleta de cores elegante
- [ ] Criar componentes reutilizáveis
- [ ] Implementar design responsivo
- [ ] Criar layout dashboard com sidebar
- [ ] Implementar dark mode (opcional)

## Testes
- [x] Escrever testes para cálculo de taxas (16 testes passando)
- [x] Escrever testes para validação de cotas (16 testes passando)
- [x] Escrever testes para distribuição de lucros (18 testes passando)
- [x] Escrever testes para autenticação e autorização (1 teste passando)
- [x] Total: 35 testes passando com sucesso

## Deploy e Documentação
- [ ] Criar documentação de uso
- [ ] Criar guia de administração
- [ ] Testar em produção
- [ ] Criar manual do usuário


## Novos Itens - Distribuição de Lucros e Gráficos
- [ ] Criar página de gestão de distribuição anual com cálculo automático
- [ ] Implementar aprovação de distribuição com validação
- [ ] Criar sistema de notificação para distribuição em janeiro
- [ ] Adicionar gráficos de evolução do fundo no dashboard
- [ ] Implementar gráfico de distribuição de cotas por participante
- [ ] Criar gráfico de adiantamentos por status
- [ ] Adicionar gráfico de receitas vs despesas


## Assinatura Digital
- [x] Implementar sistema de assinatura digital nos formulários
- [x] Adicionar validação de assinatura de todos os participantes
- [x] Registrar data/hora de assinatura automaticamente
- [x] Criar histórico de assinaturas por formulário

## Notificações
- [x] Criar sistema de notificações para adiantamentos atrasados
- [x] Implementar notificações para formulários pendentes de assinatura
- [x] Adicionar notificações para eventos importantes do fundo
- [x] Criar página de histórico de notificações

## Exportação de Relatórios em PDF
- [x] Implementar exportação de relatórios financeiros em PDF
- [x] Adicionar gráficos nos PDFs exportados
- [x] Criar exportação de relatório de adiantamentos
- [x] Implementar exportação de relatório de distribuição de lucros

## Gestão de Usuários
- [x] Criar página de configurações
- [x] Implementar cadastro de usuários (admin/usuário simples)
- [x] Adicionar sistema de permissões granulares
- [x] Criar página de edição de usuários
- [x] Implementar exclusão de usuários (admin only)
- [x] Adicionar validação de permissões em todas as rotas
- [x] Criar interface de gestão de usuários (admin only)


## Melhorias Solicitadas - Fase Final
- [x] Integrar geração real de PDF com pdfkit/jsPDF (20 testes)
- [x] Implementar autenticação local com hash bcrypt (5 testes)
- [x] Adicionar sistema de auditoria de ações (7 testes)
- [x] Corrigir widget "Valor Total de Cotas" (mostrar valor de cotas, não adiantamentos)
- [x] Melhorar design do dashboard com cores dinâmicas (gradientes, cards coloridos)
- [x] Criar e adicionar logo 7CG em verde escuro (header com logo)
- [x] Implementar obrigatoriedade de trocar senha no primeiro acesso (mustChangePassword flag)
- [x] Criar página de alteração de senha para usuários (ChangePassword.tsx)


## Implementação de PDF com Visualização e Download
- [ ] Instalar biblioteca pdfkit para geração de PDF no servidor
- [ ] Criar endpoint tRPC para gerar PDF de relatórios
- [ ] Implementar diálogo de escolha (visualizar/salvar)
- [ ] Adicionar funcionalidade de download com escolha de local
- [ ] Implementar visualização de PDF em modal/nova aba
- [ ] Testar geração de PDF com dados reais


## Login com Email e Senha
- [x] Criar página de login com email e senha
- [x] Implementar autenticação local contra banco de dados
- [x] Adicionar validação de credenciais
- [x] Redirecionar para dashboard após login bem-sucedido
- [ ] Proteger todas as rotas com autenticação
- [x] Implementar logout com limpeza de sessão

## Módulo Financeiro Melhorado
- [x] Adicionar cotas como tipo de receita no financeiro
- [x] Criar filtro para visualizar apenas cotas
- [x] Criar filtro para visualizar apenas adiantamentos
- [x] Criar filtro para visualizar apenas pagamentos de adiantamentos
- [x] Implementar cálculo de lucro (adiantamento recebido - adiantamento pago)
- [x] Criar filtro para visualizar apenas lucros dos adiantamentos
- [x] Exibir resumo de cada filtro com totalizações


## Melhorias - Fase 3

### 1. Geração de PDF com Diálogo Visualizar/Salvar
- [x] Criar diálogo de opções (Visualizar/Salvar)
- [x] Implementar visualização de PDF em modal
- [x] Implementar download de PDF com escolha de local
- [x] Integrar com pdfGenerator.ts
- [x] Testar geração de PDF com dados reais

### 2. Gráficos Interativos no Módulo Financeiro
- [x] Adicionar gráfico de evolução mensal de cotas
- [x] Adicionar gráfico de evolução mensal de adiantamentos
- [x] Adicionar gráfico de evolução mensal de lucros
- [x] Integrar Recharts para visualizações
- [x] Adicionar filtro de período (mensal/anual)

### 3. Exportação em Excel
- [x] Instalar biblioteca xlsx
- [x] Criar função de exportação de dados
- [x] Implementar exportação de cada filtro
- [x] Adicionar formatação nas colunas do Excel
- [x] Testar exportação com dados reais


## Melhorias - Fase 4

### 1. Filtro de Período nos Gráficos
- [x] Adicionar seletor de período (Mensal/Trimestral/Anual)
- [x] Implementar filtro de data inicial e final
- [x] Atualizar gráficos ao mudar período
- [ ] Adicionar comparação com período anterior
- [ ] Exibir variação percentual

### 2. Dashboard de KPIs
- [x] Criar página de KPIs do fundo
- [x] Adicionar widget: Taxa Média de Adiantamentos
- [x] Adicionar widget: Tempo Médio de Pagamento
- [x] Adicionar widget: ROI do Fundo
- [x] Adicionar widget: Margem de Lucro
- [x] Adicionar widget: Número de Participantes Ativos
- [x] Integrar com dados em tempo real

### 3. Relatório Automático Mensal
- [x] Criar serviço de geração de relatório
- [ ] Implementar agendamento mensal (1º dia do mês)
- [x] Adicionar resumo financeiro no relatório
- [x] Incluir gráficos no PDF
- [ ] Implementar envio por email
- [x] Criar página de histórico de relatórios


## Correção de Bugs

- [ ] Corrigir erro de permissão ao fazer login com corretornsr@gmail.com
- [ ] Verificar sistema de autenticação e autorização

## Melhorias - Fase 5

### 1. Agendamento Automático Mensal
- [ ] Implementar cron job para 1º dia do mês
- [ ] Gerar relatório automaticamente
- [ ] Enviar por email para todos os participantes
- [ ] Registrar histórico de envios
- [ ] Adicionar opção de reenvio manual

### 2. Comparação com Período Anterior nos KPIs
- [x] Calcular variação percentual (↑/↓)
- [x] Adicionar badges de tendência nos widgets
- [x] Mostrar comparação mensal vs mês anterior
- [ ] Adicionar comparação anual
- [x] Exibir gráfico de comparação

### 3. Integração com WhatsApp/SMS
- [ ] Integrar API de WhatsApp
- [ ] Integrar API de SMS
- [ ] Notificar adiantamentos atrasados
- [ ] Notificar eventos importantes
- [ ] Criar página de configuração de notificações
- [ ] Adicionar histórico de notificações enviadas


## Correção de Bug - Login com Email/Senha
- [x] Corrigir autenticação com bcrypt (hash de senha)
- [x] Implementar comparação segura de senha
- [x] Testar login com corretornsr@gmail.com

## Melhorias - Fase 6

### 1. Agendamento Automático Mensal
- [ ] Implementar cron job para 1º dia do mês
- [ ] Gerar relatório PDF automaticamente
- [ ] Enviar por email para todos os participantes
- [ ] Registrar histórico de envios
- [ ] Adicionar opção de reenvio manual

### 3. Dashboard de Auditoria
- [x] Criar página de auditoria
- [x] Registrar todas as ações (quem, o quê, quando)
- [x] Exibir histórico de alterações
- [x] Filtrar por usuário, data, tipo de ação
- [x] Exportar relatório de auditoria
