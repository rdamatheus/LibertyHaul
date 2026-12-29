# Histórico e evidências — Liberty Haul

Registro cronológico de entregas verificadas e pendências, sem apagar o passado.

| Data (BRT) | Evento | Evidência | Limite ou próximo passo |
|---|---|---|---|
| 04/11/2026 | Fase 1: site e páginas estáticas preparados. | [Documento da Fase 1](../DECISOES_E_VALIDACAO.md). | Era um estado anterior à publicação do site. |
| 08/11/2026 | Domínio GitHub Pages configurado, site público implantado. | Repositório `rdamatheus/LibertyHaul`, arquivo `CNAME` e confirmação do usuário. | Verificar periodicamente HTTPS e links. |
| 08/11/2026 | Fase 2: painel autenticado e catálogo via Supabase. | [PR #1](https://github.com/rdamatheus/LibertyHaul/pull/1), deploy concluído; usuário confirmou uso. | Monitorar limites egress/armazenamento. |
| 08/11/2026 | Fase 3: fila de sugestões, aprovação humana e restrição de acesso. | [PR #2](https://github.com/rdamatheus/LibertyHaul/pull/2), deploy concluído, RLS inspecionado, teste transacional revertido. | Testar nova aba em navegador com Isabelle. |
| 08/11/2026 | Agentes de curadoria diária e revisão semanal criados. | Agendamentos existentes `ISA — Curadoria Liberty` e `ISA — Revisão do site`, habilitados. | Conferir primeiras execuções reais; não confundir agendamento com resultado. |
| 08/11/2026 | Diretório Mestre implantado como ponto de entrada do projeto. | `docs/gestao/` + índice no `README.md`, versionados no repositório. | Configurar agentes e chats para leitura efetiva. |

| 13/11/2026 | ISA-008: página individual, navegação interna da vitrine e copiar link incorporados à `main`. | [PR #5](https://github.com/rdamatheus/LibertyHaul/pull/5) mesclada (commit `0335ce3`); JS validado sintaticamente e simulações de publicado, oculto e ID inválido passaram; arquivos conferidos na `main`. | Validação real do GitHub Pages e do fluxo no navegador ainda não confirmada; acesso automatizado ao domínio falhou. |

| 13/11/2026 | ISA-009: CTA 'Comprar', seleção de destaque no painel e seção Home incorporados à `main`, sem novo catálogo. | [PR #6](https://github.com/rdamatheus/LibertyHaul/pull/6) mesclada (commit `08e8318`); migração Supabase `liberty_home_featured_products` aplicada e verificada; código relido na `main`; JS sintaticamente válido e simulação de Home com 4/0 cards aprovada. | Domínio `libertyhaul.com.br` não acessível nas consultas externas, portanto deploy e navegação reais ainda não validados. Nenhum produto marcado como destaque automaticamente. |

| 14/11/2026 | ISA-009: responsável delegou escolha; quatro produtos existentes ativados como destaques na Home. | UPDATE restrito aos 4 UUIDs no schema `liberty` confirmado por RETURNING; leitura posterior na view resultou exatamente em 4 publicados/destacados; as 4 imagens constam no bucket. Auditoria de catálogo: 10 descrições vazias, 4 produtos sem foto e 9 em categoria `beleza`. | Visualização no domínio não confirmada; recomenda-se correção de classificação/conteúdo e verificação da publicação. Nenhuma dessas outras mudanças foi executada. |

| 14/11/2026 | ISA-010: revisão de conteúdo de 11 produtos publicados. | Atualizados 11 títulos, 9 categorias e 10 descrições pela tabela `liberty.products`; consulta posterior confirmou 0 descrições vazias, 4 imagens ausentes, 4 destaques preservados e 11 publicados. | Textos limitados aos atributos declarados anteriormente; faltam imagens autorizadas e conferência comercial detalhada dos anúncios. |
| 14/11/2026 | ISA-005/ISA-011: integração da página de lives ao campo existente `live_featured`, mais `robots.txt` e `sitemap.xml`, incorporados à `main`. | [PR #7](https://github.com/rdamatheus/LibertyHaul/pull/7) mesclada (commit `a7b48f2`); arquivos relidos na `main`; JS sintaticamente válido; simulações da página com/sem lives e da Home passaram. | Teste real do domínio e deploy não confirmados; 0 produtos efetivamente marcados como live. Sem métricas analíticas ou compartilhamento com OG específico por produto. |

| 29/11/2026 | ISA-012/013: inclusão de registro manual e categorias gerenciáveis no painel Liberty. | [PR #9](https://github.com/rdamatheus/LibertyHaul/pull/9) mesclada (commit `855c384`), arquivos relidos na `main` e JS validado. Migração `liberty_categories_and_internal_feedback_20261129` aplicada: FKs, RLS e views `security_invoker` inspecionados. Testes administrativos em transação revertida e cenários simulados de formulários/filtros passaram; 10 produtos e nenhum dado temporário remanescente. | Acesso automatizado ao domínio público falhou; teste com credenciais reais, aprovação de sugestão e usabilidade móvel ainda pendentes. Nenhuma sugestão real ou outro produto criado nesta tarefa. |

| 29/11/2026 | ISA-003: curadoria diária específica restabelecida e rodada inicial executada. | Tarefa `ISA — Curadoria Liberty` criada e relida como ativa; próxima ocorrência 30/11 ~10h BRT. Fonte de três oportunidades: resultados indexados de Mercado Livre (`MLB28372564`, `MLB73026170`, `MLB51114768`). Após deduplicação, inseridas 3 linhas na `liberty.suggestions` e relidas como `pending`, `affiliate_url=NULL`. | Páginas do marketplace retornaram 403 no acesso direto automatizado; Isabelle precisa conferir anúncio real e gerar os links próprios antes de aprovar. Monitorar próxima execução; não prometer sugestão diária se faltar fonte. |
| 29/11/2026 | ISA-002/008/009/012/013: revisão técnica do fluxo da Liberty e teste de aprovação sem publicação real. | Transação SQL com inserção e aprovação de sugestão executada e revertida, seguida de consulta confirmando 0 dados QA remanescentes. No Supabase: 10 produtos publicados, 3 em destaque, 10 URLs afiliadas HTTPS, 10 imagens cadastradas e categorias válidas. GitHub confirma código dos formulários e da navegação. | Domínio público não acessível pelas ferramentas. Testes manuais com login e celular ainda pendentes; não concluir fluxo completo. |

| 01/12/2026 | ISA-003: duas novas sugestões cadastradas. | 01/12/2026 — ISA-003: 2 novas sugestões pendentes verificadas por releitura SQL (MLBU3849577044, MLB2065631159), total 5 pendentes, 10 produtos publicados e 4 categorias ativas. Fontes: páginas específicas indexadas do Mercado Livre; Shopee sem fonte original suficiente. Links afiliados nulos; nenhuma publicação. Um registro anterior permanece com conteúdo de melhoria em vez de produto; preservado para revisão humana. URLs de origem dos produtos existentes estão nulas, limitando deduplicação por URL. | Revisão humana no painel. |

| 02/12/2026 | ISA-003: duas sugestões novas | 02/12/2026 — ISA-003: duas sugestões novas confirmadas por releitura SQL (MLB1849627377, MLB4126457320), ambas pending e sem link afiliado; total 7 pendentes, 10 publicados, 4 categorias ativas. Anúncios específicos indexados do Mercado Livre consultados nesta data; sem confirmação de disponibilidade atual. Shopee sem fonte específica suficiente. Alternativas semelhantes e anúncios pausados descartados. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado. | Revisão humana no painel. |

| 05/12/2026 | ISA-003: nova sugestão | 05/12/2026 — ISA-003: 1 nova sugestão (MLB65575349, óculos Village Heaven VH20083-C2) inserida e relida no Supabase, UUID 7d4e0bba-251e-48fe-897e-8d90dba34bdf; status pending, affiliate_url NULL; 8 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Nenhum anúncio Shopee suficientemente verificado. Deduplicação por identidade e chave; URLs originais dos produtos existentes ausentes. Nenhum produto alterado. | Revisão humana no painel. |

| 07/12/2026 | ISA-003: nova sugestão | 07/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB41208878, kit Real Techniques Everyday Essentials, UUID 680866a4-9c2b-4bf2-be07-342fd45b2014), pending, affiliate_url NULL; 9 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade e autenticidade não confirmadas. Alternativa de kit semelhante descartada; Shopee sem fonte específica verificável. URLs originais dos produtos existentes ausentes; deduplicação por identidade e chave. Nenhum produto alterado. | Revisão humana no painel. |

| 08/12/2026 | ISA-003: nova sugestão | 08/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB37638746, porta-joias compacto azul, UUID 0be7d060-47ca-4e17-84e1-a94cbf134e9d), pending, affiliate_url NULL; 10 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes descartadas; pesquisa Shopee sem fonte específica verificável. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado. | Revisão humana no painel. |

## Modelo de registro novo

`AAAA-MM-DD · ISA-XXX · evento · ação confirmada · fonte/link · validação · risco/pendência · próximo passo`.

Apenas fatos novos justificam entrada. Histórico nunca deve dizer que houve publicação, teste, cadastro ou gravação se não houve verificação.

## Curadoria de 09/12/2026

- 09/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB1870118113, toalha turbante Natural Banho Luxo, UUID 0195244e-b33f-433f-bb44-bec5e9774658), pending, affiliate_url NULL; 11 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade atual não confirmada. Alternativas semelhantes e anúncio pausado descartados; Shopee sem fonte específica suficiente. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 10/12/2026

- 10/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB24654009, balança digital de bagagem ImportWay IWBBD-001, UUID bfa3e8eb-64fe-40ef-bfc1-68569ea30d72), pending, affiliate_url NULL; 12 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes não cadastradas; pesquisa Shopee sem fonte específica suficiente. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 12/12/2026

- 12/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLBU5166314206, mini seladora portátil Emerix 2 em 1, UUID 4849874d-b0c6-4b90-9333-e103792d2fe3), pending, affiliate_url NULL; 13 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes não cadastradas; pesquisa Shopee sem fonte específica suficiente. URLs originais dos produtos existentes ausentes e produtos sem campo source_key na leitura; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 13/12/2026

- 13/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLBU3636240841, mini ventilador portátil dobrável Western MVT006, UUID 0f5d10b6-aa7c-4831-a406-178c4aae35a0), pending, affiliate_url NULL; 14 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes descartadas; pesquisa Shopee sem fonte específica suficiente. Produtos sem URLs originais preenchidas e sem source_key na leitura; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 15/12/2026

- 15/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLBU4263286417, removedor de bolinhas Philips GC026/80, UUID 8d095671-4200-4838-a19f-e88c836b7cb6), pending, affiliate_url NULL; 15 pendentes, 10 publicados e 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade e autenticidade não confirmadas. Pesquisa Shopee sem fonte específica suficiente. Produtos sem URLs originais preenchidas e sem source_key na leitura; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 16/12/2026

- 16/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLBU3852168797, cinto feminino Swisz CINT19, UUID f2470e76-f778-4012-846c-76eca90a3c2f), pending, affiliate_url NULL; 16 pendentes, 0 aprovadas, 10 publicados e 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; divergência de composição entre ficha e descrição registrada para revisão humana; disponibilidade não confirmada. Alternativa semelhante descartada; pesquisa Shopee sem fonte específica suficiente. Produtos sem URLs originais preenchidas e sem source_key; deduplicação também por identidade. Nenhum produto alterado.


## Curadoria de 18/12/2026

- 18/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB59866058, espelho portátil de maquiagem Flash LED Touch, UUID 26c3a1ff-47a1-43bb-ac93-d13ffca76834), pending, affiliate_url NULL; 17 pendentes, 0 aprovadas, 10 publicados e 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; abertura direta indisponível, disponibilidade não confirmada. Candidato de 17/12 revalidado; alternativas semelhantes não cadastradas. Pesquisa web Shopee sem fonte específica suficiente. Produtos sem URLs originais preenchidas e sem source_key; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 22/12/2026

- 22/12/2026 — ISA-003: 2 novas sugestões confirmadas por consulta independente: Luuk Young Q6E (MLB34152966, UUID 3229c030-45f3-4272-963f-0d81cce127d3) e bolsa de praia Amelina (MLBU4934471372, UUID 235609c1-e49b-4d0d-a3a8-a27a55070b12). Ambas pending, affiliate_url NULL; 19 pendentes, 10 publicados, 4 categorias ativas. Fontes específicas indexadas do Mercado Livre consultadas nesta data; disponibilidade não confirmada. Pesquisa web Shopee sem fonte específica suficiente. Produtos sem URLs originais preenchidas e sem source_key; comparação também por identidade. Nenhum produto alterado.

## Curadoria de 23/12/2026

- 23/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB5048351704, kit organizador de mala Depbag 7 peças, UUID b74070f9-103f-4bc6-ad8b-b2374a51630b), pending, affiliate_url NULL; 20 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre; disponibilidade não confirmada. Pesquisa web Shopee sem resultados específicos. Produtos sem URLs originais preenchidas e sem source_key; comparação também por identidade. Alternativas de nécessaire semelhantes à existente não cadastradas. Nenhum produto alterado.


## Curadoria de 28/12/2026

- 28/12/2026 — ISA-003: 1 nova sugestão inserida e confirmada por consulta independente em `liberty.suggestions`: bolsa organizadora de sapatos para mala e viagem (Mercado Livre `MLBU4324399967`, UUID `fc014ca0-0703-4a68-a036-a6177933a858`), categoria `casa`, `pending`, `affiliate_url=NULL`, origem `ISA Curadoria Liberty`, chave `isa:mercadolivre:MLBU4324399967`. Anúncio específico consultado nesta data informa poliéster, três compartimentos, zíper, compartimento telado e dimensões 31 × 23 × 15 cm. Total após inserção: 21 pendentes, 0 aprovadas, 10 produtos e 4 categorias ativas. Pesquisa Shopee retornou candidatos, mas não forneceu URL original específica verificável; nenhum item Shopee cadastrado. Produtos existentes sem `source_url` preenchida; deduplicação complementada por identidade. Nenhum produto publicado ou alterado.


## Curadoria de 29/12/2026

- 29/12/2026 — ISA-003: 1 nova sugestão inserida e confirmada por leitura independente em `liberty.suggestions`: estojo organizador Ugreen 50147 para cabos e acessórios (Mercado Livre `MLB38393090`, UUID `c5917fc0-a6c0-4bf0-8dbc-04e655355b0d`), categoria `tech`, `pending`, `affiliate_url=NULL`, origem `ISA Curadoria Liberty`, chave `isa:mercadolivre:MLB38393090`. Anúncio específico indexado informa duas camadas, 12 compartimentos, bolsos de malha e material em poliéster; abertura direta indisponível e disponibilidade não confirmada. Consulta posterior confirmou 22 pendentes, 0 aprovadas, 10 produtos e 4 categorias ativas. Busca Shopee sem anúncio específico verificável. Deduplicação por URL, identidade e chave sem correspondência. Nenhum produto publicado ou alterado.
