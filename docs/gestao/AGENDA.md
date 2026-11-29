# Agenda — Liberty Haul

**Conferida em:** 29/11/2026 (BRT), após execução inicial da curadoria. Estados refletem evidências verificadas; não são sincronização em tempo real.

## Quadro operacional

| ID | Prioridade | Atividade | Situação | Responsável | Próxima ação e critério de conclusão |
|---|---|---|---|---|---|
| ISA-001 | Alta | Painel de produtos e vitrine | **Concluído** | Administração Liberty | Usuário confirmou uso; consulta Supabase verificou 2 produtos publicados. Reabrir apenas com erro comprovado. |
| ISA-002 | Alta | Revisão de sugestões pela Isabelle | **Aguardando teste real de aprovação no navegador** | Isabelle | Teste SQL de aprovação com rollback passou em 29/11; há 3 sugestões reais pendentes. No `/admin/` conferir anúncios, criar link afiliado na própria conta e aprovar um item verdadeiro; rejeição/edição também exigem teste no navegador. |
| ISA-003 | Alta | Curadoria e cadastro de propostas | **Curadoria diária ativa e primeira execução confirmada** | Agente ISA — Curadoria Liberty | Automação específica `ISA — Curadoria Liberty` criada e ativa em 29/11, próxima execução 30/11 por volta das 10h (Brasília). Foram gravadas e conferidas 3 sugestões `pending` com URL de origem; acompanhar próximas rodadas, deduplicação e aprovação humana. |
| ISA-004 | Média | Auditoria periódica do site | **Sem automação ativa identificada nesta verificação** | Agente ISA — Revisão do site | Não foi localizada tarefa específica de auditoria Liberty na lista disponível em 29/11; avaliar reativação em escopo separado, preservando análise sem merge/deploy automáticos. |

| ISA-008 | Alta | Páginas individuais e links Liberty compartilháveis | **Aguardando validação pública** | Tecnologia Liberty | Conferir PR/deploy e testar no domínio produto publicado, ID inválido, rascunho, botão afiliado e cópia no painel; sem mudar Supabase ou DNS. |

| ISA-009 | Alta | Destaques na Home e botão Comprar | **4 destaques ativados; aguardando validação pública** | Tecnologia Liberty / Isabelle | Em 14/11 foram marcados 4 produtos existentes com imagens verificadas no bucket; conferir visualização real da Home → perfil → Comprar e comportamento em dispositivos móveis antes de concluir. |

| ISA-005 | Média | Exibir produtos de lives pelo cadastro existente | **PR #7 integrada; validar em produção** | Tecnologia Liberty / Isabelle | A página /lives/ consulta produtos publicados marcados com `live_featured`; validar no domínio e fazer teste real com produto que efetivamente apareceu em live, sem marcar itens fictícios. |
| ISA-010 | Alta | Revisão de títulos, categorias e descrições | **Verificação comercial pendente** | Catálogo Liberty | Consulta de 29/11 aponta 10 publicados, 10 caminhos de imagem, 10 links afiliados HTTPS e categorias válidas. Conferir anúncios reais, autoria/licenças das imagens e divergência com a fotografia histórica de 11 produtos. |
| ISA-011 | Média | SEO básico do site | **PR #7 integrada; validar em produção** | Tecnologia Liberty | Publicar e verificar `robots.txt` e `sitemap.xml`; revisar indexação; não prometer prévia individual de produto sem pré-renderização. |

| ISA-012 | Alta | Novo registro: produtos, ideias, reclamações e melhorias | **PR #9 integrada; validar no navegador** | Tecnologia Liberty / Isabelle | Testar criação de sugestão pendente e de registro interno no painel autenticado; conferir aprovações e situação, sem publicar automaticamente. |
| ISA-013 | Alta | Cadastro e vínculo de categorias | **PR #9 integrada; validar no navegador** | Tecnologia Liberty / Isabelle | Testar categoria nova, filtros da vitrine, editar/renomear/desativar categoria e preservação dos produtos vinculados no navegador móvel. |

## Backlog que NÃO é autorização de implementação

| ID | Tema | Estado | Próxima decisão |
|---|---|---|---|

| ISA-006 | Identidade visual definitiva | Pendente | Confirmar logo/ícone antes de substituir a arte provisória. |
| ISA-007 | Gerar links de afiliado via integração | Não confirmado | Verificar suporte das APIs e regras comerciais antes de propor solução. |

## Como atualizar

- Estados válidos: planejado, agendado, em andamento, bloqueado, aguardando aprovação, aguardando validação, concluído, cancelado.
- Preservar IDs, decisões anteriores e tarefas abertas. Nunca transformar silêncio em aprovação nem apagar uma pendência por estar antiga.
- Para cada mudança relevante, anotar responsável, próxima ação, data, dependência e referência da evidência no [HISTORICO.md](HISTORICO.md).
- Só concluir com validação ou confirmação explícita. Novos prazos, compromissos, prioridades estratégicas e tarefas fora do escopo exigem autorização.
