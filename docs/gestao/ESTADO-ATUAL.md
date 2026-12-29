# Estado atual — Liberty Haul

**Última verificação:** 29/12/2026 (ISA-003), Brasil. Retrato obtido de GitHub e Supabase; deploy público exige validação separada.

## Implantado

- Domínio público `libertyhaul.com.br` e GitHub Pages implantados.
- `/admin/` com login Supabase, CRUD de produtos e imagem; usuário confirmou acesso e cadastro.
- `/achadinhos/` consulta `liberty.products` e mostra somente produtos publicados.
- Aba **Sugestões da ISA** implantada; `liberty.suggestions` isolada com RLS e leitura restrita. A função de aprovação cria produto e registra aprovação numa mesma transação.
- Automação diária `ISA — Curadoria Liberty` recriada e ativa em 29/11/2026 (próxima execução 30/11, aproximadamente 10h de Brasília). A antiga revisão semanal específica da Liberty **não foi encontrada** entre as automações acessíveis; não assumir que está executando.
- `/lives/` usa o catálogo existente, filtrando `published=true` e `live_featured=true` (confirmado no código); nenhum produto foi marcado como live nesta verificação.

## Código incorporado em 13/11/2026 (ISA-008)

- [PR #5](https://github.com/rdamatheus/LibertyHaul/pull/5) mesclada à `main`: nova página pública `/produto/?id=<uuid>`, cards internos de vitrine e **Copiar link** no painel.
- Foram verificados os arquivos na branch principal, sintaxe JavaScript e cenários simulados de item publicado, não publicado e ID inválido.
- **Pendente:** confirmação do deploy pelo GitHub Pages e teste real no domínio/navegador. A ferramenta de acesso à URL pública não conseguiu retornar a página; não declarar validação pública concluída.
- Nenhuma modificação de banco, DNS, dados de produto ou integração realizada nesta etapa.

## Evolução ISA-009 — 13/11/2026

- Campo `featured boolean not null default false` integrado à tabela `liberty.products` e à view pública existente, preservando `security_invoker=true` e as políticas RLS; sem novas tabelas.
- Consulta após a migração: 11 produtos cadastrados, 11 publicados, 0 em destaque. Os destaques dependem de marcação pela Isabelle no `/admin/`.
- [PR #6](https://github.com/rdamatheus/LibertyHaul/pull/6) mesclada à `main`: seção Home, checkbox no painel e CTA "Comprar" conferidos no código. Publicação e teste público não confirmados, pois o domínio não respondeu às consultas externas.

## Consulta do catálogo em 14/11/2026 — ISA-009

- Existem **11 produtos publicados**, sendo **4 com `featured=true`**, confirmados novamente pela view `public.liberty_products`; nenhuma nova tabela ou produto foi criado.
- Destaques selecionados por delegação expressa do responsável: Taças Diamond (ID `a97124f4-9553-47c1-b68b-88f46e567846`); Espelho Orgânico (ID `fbf07019-e134-4d66-be3d-8e696ff656d1`); Microfone Kaidi (ID `8a247420-1f8c-467a-a6e6-43a7de642219`); Body feminino (ID `74ec7cb5-d7ab-4e74-b0ec-b626c2cf57ae`).
- Os quatro possuem imagem registrada no bucket `liberty-product-images`; as URLs de afiliado não foram alteradas.
- **Diagnóstico factual para revisão:** 10 de 11 produtos sem descrição, 4 sem imagem; 9 classificados como `beleza`, incluindo itens de informática, fotografia, utilidades e vestuário. `liberty.suggestions` tem 0 registros; `live_featured` em 0 produtos; `data/content.json` continua sem lives.
- **Não verificado:** apresentação e navegação no domínio público; o navegador de consulta não acessou `libertyhaul.com.br` e o ambiente de terminal também não resolveu domínios públicos externos (não é evidência conclusiva de falha de DNS específica da Liberty).

## Revisão adicional do catálogo e do site — 14/11/2026

- Consulta posterior ao UPDATE: 11 produtos publicados, 4 destacados, **0 descrições vazias**, **4 imagens ausentes**, **0 produtos marcados como live**.
- Foram corrigidos 11 títulos, 9 classificações em `category` e preenchidas 10 descrições curtas usando somente dados dos nomes cadastrados. Categorias atuais: 6 `tech`, 3 `casa`, 2 `estilo`. Nem os links afiliados, nem `published` ou `featured` foram alterados.
- [PR #7](https://github.com/rdamatheus/LibertyHaul/pull/7) integrada à `main` (commit `a7b48f2`): página `/lives/` consulta `liberty_products` usando `live_featured=true` e reaproveita cards internos; `robots.txt` e `sitemap.xml` criados e verificados no GitHub.
- Não foram criadas tabelas/integrações, nem instalados rastreadores. Links individuais seguem com prévias sociais genéricas. Quatro imagens comerciais faltantes requerem fornecimento/validação.
- Testes de JS simulados passaram; a validação de navegação no domínio público permanece pendente devido à limitação de acesso ao site pelas ferramentas.

## ISA-012/013 — funcionalidades de registros e categorias em 29/11/2026

- Migração `liberty_categories_and_internal_feedback_20261129` aplicada e inspecionada: categorias `liberty.categories` (4 códigos originais preservados), vínculos de produtos e sugestões por FK sem órfãos; `liberty.feedback` para ideias/reclamações/melhorias internas. Ambas as views públicas usam `security_invoker=true`, com RLS no schema e sem leitura anônima de feedback.
- Foram confirmados **10 produtos**, **4 categorias**, **0 sugestões** e **0 registros internos** nesta verificação; não criar conteúdo fictício em produção.
- Teste SQL da escrita administrativa em transação revertida: inserção de categoria, proposta pendente e ideia; atualização de situação e desativação de categoria. Verificação posterior encontrou 0 itens temporários e 10 produtos preservados.
- [PR #9](https://github.com/rdamatheus/LibertyHaul/pull/9) integrada à `main` (commit `855c384`): botão **+ Novo registro**, fluxo manual de propostas, lista de registros internos, gestão de categorias no formulário, categorias dinâmicas em produtos, sugestões e filtros públicos. Arquivos relidos na `main` com checagem de sintaxe.
- Passaram testes de sintaxe e simulações da página pública para nova categoria (incluindo links internos), além das simulações de chamadas de criação no painel. Domínio público não acessível pelas ferramentas de verificação; teste navegador com credenciais reais continua pendente.

## Verificação e rodada inicial de curadoria — 29/11/2026

- Banco consultado após a execução: **10 produtos publicados**, **3 destaques ativos**, **4 categorias existentes**, 10 URLs de afiliado HTTPS, 10 caminhos de imagem registrados, 10 vínculos de categoria válidos.
- **3 sugestões reais foram inseridas e relidas** em `liberty.suggestions` com `status=pending` e `affiliate_url=NULL`: suporte de notebook (`MLB28372564`), luminária Discove (`MLB73026170`) e kit de organizadores Amobox (`MLB51114768`). URL original HTTPS registrada para cada uma a partir de resultados indexados do Mercado Livre; o acesso automatizado direto às páginas retornou 403, portanto é necessária conferência humana dos anúncios e dos links afiliados.
- Automação `ISA — Curadoria Liberty` confirmada ativa, execução diária por volta das 10h (Brasília), próximo acionamento 30/11. Instrução limita a cinco sugestões novas por rodada, verifica fontes/deduplicação, exige categorias existentes e não publica produtos.
- Foi realizado teste SQL de inserção e aprovação da sugestão com credencial simulada de administrador em transação revertida; após o teste foram confirmados 0 produtos ou sugestões temporárias remanescentes. O fluxo real no navegador autenticado segue pendente.
- Conferência de código no GitHub confirmou rota `/produto/`, botão `Comprar`, links internos nos cards, filtro e Home dinâmicos; o domínio `https://libertyhaul.com.br` não pôde ser aberto via ferramentas (falhas de acesso/DNS no ambiente de teste). Isso não comprova falha externa do site.
- Não foi localizada tarefa específica ativa para a revisão semanal da Liberty; a agenda ISA-004 continua aberta.

## Curadoria de 01/12/2026

- 01/12/2026 — ISA-003: 2 novas sugestões pendentes verificadas por releitura SQL (MLBU3849577044, MLB2065631159), total 5 pendentes, 10 produtos publicados e 4 categorias ativas. Fontes: páginas específicas indexadas do Mercado Livre; Shopee sem fonte original suficiente. Links afiliados nulos; nenhuma publicação. Um registro anterior permanece com conteúdo de melhoria em vez de produto; preservado para revisão humana. URLs de origem dos produtos existentes estão nulas, limitando deduplicação por URL.

## Curadoria de 02/12/2026

- 02/12/2026 — ISA-003: duas sugestões novas confirmadas por releitura SQL (MLB1849627377, MLB4126457320), ambas pending e sem link afiliado; total 7 pendentes, 10 publicados, 4 categorias ativas. Anúncios específicos indexados do Mercado Livre consultados nesta data; sem confirmação de disponibilidade atual. Shopee sem fonte específica suficiente. Alternativas semelhantes e anúncios pausados descartados. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 05/12/2026

- 05/12/2026 — ISA-003: 1 nova sugestão (MLB65575349, óculos Village Heaven VH20083-C2) inserida e relida no Supabase, UUID 7d4e0bba-251e-48fe-897e-8d90dba34bdf; status pending, affiliate_url NULL; 8 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Nenhum anúncio Shopee suficientemente verificado. Deduplicação por identidade e chave; URLs originais dos produtos existentes ausentes. Nenhum produto alterado.

## Curadoria de 07/12/2026

- 07/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB41208878, kit Real Techniques Everyday Essentials, UUID 680866a4-9c2b-4bf2-be07-342fd45b2014), pending, affiliate_url NULL; 9 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade e autenticidade não confirmadas. Alternativa de kit semelhante descartada; Shopee sem fonte específica verificável. URLs originais dos produtos existentes ausentes; deduplicação por identidade e chave. Nenhum produto alterado.

## Curadoria de 08/12/2026

- 08/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB37638746, porta-joias compacto azul, UUID 0be7d060-47ca-4e17-84e1-a94cbf134e9d), pending, affiliate_url NULL; 10 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes descartadas; pesquisa Shopee sem fonte específica verificável. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 09/12/2026

- 09/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB1870118113, toalha turbante Natural Banho Luxo, UUID 0195244e-b33f-433f-bb44-bec5e9774658), pending, affiliate_url NULL; 11 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade atual não confirmada. Alternativas semelhantes e anúncio pausado descartados; Shopee sem fonte específica suficiente. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Curadoria de 10/12/2026

- 10/12/2026 — ISA-003: 1 nova sugestão confirmada por consulta independente (MLB24654009, balança digital de bagagem ImportWay IWBBD-001, UUID bfa3e8eb-64fe-40ef-bfc1-68569ea30d72), pending, affiliate_url NULL; 12 pendentes, 10 publicados, 4 categorias ativas. Fonte específica indexada do Mercado Livre consultada nesta data; disponibilidade não confirmada. Alternativas semelhantes não cadastradas; pesquisa Shopee sem fonte específica suficiente. URLs originais dos produtos existentes ausentes; deduplicação também por identidade. Nenhum produto alterado.

## Evidência do Supabase em 08/11/2026

| Dado | Quantidade |
|---|---:|
| Produtos totais | 2 |
| Produtos publicados | 2 |
| Sugestões | 0 |
| Sugestões pendentes | 0 |
| Administradores Liberty | 1 |

Projeto Supabase: `croma-hub`, ID `xtlubocepsbqanrjabog`; somente schema `liberty` e componentes associados são da Liberty. Não modificar outros sistemas.

## Validação conhecida

- GitHub Pages da Fase 3 terminou com sucesso.
- Teste SQL da aprovação, inserção de produto e registro de revisão validado numa transação revertida; nenhum registro fictício permaneceu.
- Usuário confirmou que a primeira versão do painel funciona.
- **Não confirmado ainda:** teste de ponta a ponta da aba de sugestões no navegador pela Isabelle e resultados das primeiras execuções dos agentes.

## Aviso de segurança observado em 14/11/2026

- Supabase Advisors reportou **Leaked Password Protection Disabled** no Auth do projeto compartilhado. Nenhuma configuração foi alterada, pois o escopo afeta também os outros sistemas hospedados no mesmo Supabase. Avaliar ativação de proteção contra senhas comprometidas antes de alterar configurações globais.

## Limitações e riscos

- Pesquisa automática pode não conseguir inserir sugestões se ferramentas/conexões falharem; nunca dizer "cadastrado" sem consulta posterior.
- A ISA não converte automaticamente URL comum em link de comissão.
- Fotos encontradas são referências, não licença de uso comercial.
- Monitorar custos e tráfego do Supabase gratuito.
- A aparência da marca ainda usa símbolo provisório.
- Documentos da Fase 1 continuam no repositório apenas por rastreabilidade; seu estado operacional tornou-se obsoleto.

Para ações pendentes: [AGENDA.md](AGENDA.md). Para decisões: [MANUAL.md](MANUAL.md).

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


## Curadoria de 28/12/2026 — ISA-003

- Consulta restrita a `liberty.categories`, `liberty.products` e `liberty.suggestions`: 10 produtos, 4 categorias ativas, 21 sugestões pendentes e 0 aprovadas após a rodada.
- 1 nova sugestão inserida e confirmada por leitura independente: bolsa organizadora de sapatos para mala e viagem, anúncio Mercado Livre `MLBU4324399967`, UUID `fc014ca0-0703-4a68-a036-a6177933a858`; categoria `casa`, `status=pending`, `affiliate_url=NULL`, `discovery_source=ISA Curadoria Liberty`, `source_key=isa:mercadolivre:MLBU4324399967`.
- Anúncio consultado em 28/12/2026: poliéster, três compartimentos, fechamento por zíper, compartimento telado e dimensões declaradas de 31 × 23 × 15 cm. Disponibilidade não foi tratada como garantia. Shopee retornou resultados de organizadores, mas sem URL original específica verificável para cadastro.
- Deduplicação: nenhum registro com identidade equivalente, URL ou chave correspondente encontrado nas tabelas consultadas. Produtos existentes continuam sem `source_url` preenchida; comparação por identidade permanece necessária. Nenhum produto publicado ou alterado.


## Curadoria de 29/12/2026 — ISA-003

- Consulta restrita a `liberty.categories`, `liberty.products` e `liberty.suggestions`: 10 produtos, 4 categorias ativas, 22 sugestões pendentes e 0 aprovadas após a rodada.
- 1 nova sugestão inserida e confirmada por leitura independente: estojo organizador Ugreen 50147 para cabos e acessórios (Mercado Livre `MLB38393090`, UUID `c5917fc0-a6c0-4bf0-8dbc-04e655355b0d`); categoria `tech`, `status=pending`, `affiliate_url=NULL`, `discovery_source=ISA Curadoria Liberty`, `source_key=isa:mercadolivre:MLB38393090`.
- Anúncio específico indexado consultado em 29/12/2026: duas camadas, 12 compartimentos, bolsos de malha e material em poliéster; descrição menciona cabos, fones, cartões e pequenos acessórios. Abertura direta da página não foi acessível pela ferramenta; disponibilidade atual não confirmada.
- Pesquisa Shopee por organizador de cabos e Ugreen não retornou anúncios específicos. Deduplicação por URL, identidade e chave: nenhum correspondente encontrado nas tabelas consultadas. Produtos existentes continuam sem `source_url` preenchida. Nenhum produto publicado ou alterado.
