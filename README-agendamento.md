# Pré-agendamento — Barbearia Rafael Toledo

Fluxo de solicitação de horário integrado ao site institucional.

## Arquivos
- agendamento.html: estrutura da experiência.
- assets/css/agendamento.css: estilos isolados e responsivos.
- assets/js/agendamento.js: etapas, calendário, horários e mensagem do WhatsApp.

## Fluxo
1. Seleção do serviço.
2. Seleção da unidade.
3. Escolha de uma data.
4. Escolha de horário, quando o funcionamento estiver cadastrado.
5. Revisão e envio da solicitação pelo WhatsApp.

## Configuração obrigatória
No início de assets/js/agendamento.js, edite CONFIG para confirmar:
- duração de cada serviço;
- dias e horários de funcionamento cadastrados para cada unidade;
- número de WhatsApp correto por unidade;
- antecedência máxima permitida.

O Passo da Mangueira usa o funcionamento cadastrado de segunda a sábado, das 09h às 20h. Na matriz, o cliente informa a data de preferência e combina o horário com a equipe. A solicitação identifica a unidade escolhida e usa o WhatsApp principal publicado no site.

Os links do site podem iniciar o fluxo com o serviço (`?servico=barba`) ou a unidade (`?unidade=pedras`) selecionados.

## Limitação desta versão
Esta é uma primeira versão de frontend. O calendário gera opções com base no horário cadastrado, mas não consulta uma agenda compartilhada. Portanto, não sabe quais horários já foram ocupados, não bloqueia reservas concorrentes, não grava agendamentos em banco de dados e não confirma horários automaticamente.

A mensagem aberta no WhatsApp é uma solicitação. A equipe precisa confirmar a disponibilidade.

Para oferecer disponibilidade real, impedir conflitos e permitir gestão de agenda, a próxima etapa é integrar um backend (por exemplo, Supabase/PostgreSQL), criar reservas de forma atômica e desenvolver um painel administrativo.

## Publicação
https://gusdias-coder.github.io/barbearia-rafael-toledo/agendamento.html

O site institucional aponta para `agendamento.html`. As propostas de planos mensais têm um fluxo separado de consulta pelo WhatsApp.

## Personalizar o modelo

- Edite os serviços, preços e planos em `index.html`. Mantenha os serviços com as mesmas chaves, durações e preços em `assets/js/agendamento.js` para que os links e o resumo do pré-agendamento reflitam o catálogo.
- Ao mudar os planos, confira também as combinações de serviço e frequência em `assets/js/site.js`.
- Troque o logotipo em `images/logo.webp` e os retratos em `images/cortes/`. Atualize os textos alternativos e as legendas da galeria para descrever as novas imagens.
- Atualize os links do WhatsApp, Instagram e Google Maps, os endereços e os horários com os dados aprovados pelo cliente. Use os avisos de catálogo e preço demonstrativos enquanto a tabela for de exemplo.
