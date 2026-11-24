# Auditoria — T5 · Proposta de valor e oferta: preço, garantia e bônus sem enganar

Auditado em 2026-11-24 contra o dossiê `t05-proposta-de-valor-e-oferta.md` (fontes lidas no texto: CDC e Decreto 7.962 no Planalto,
AgênciaGov/Senacon 26/11/2024, Consumidor Moderno 30/11/2017, Meta "Prohibited Commercial Practices", resumo oficial da Strategyzer,
Sebrae PR, PLANO_ACESSO_E_PAGAMENTO.md e o site do Emaús). Script auditado: `backend/_criar_t05_vendas.py` → `_t05_vendas_final.json`.

**Resultado: APROVADO — 0 pendências** (depois de 5 correções feitas durante a auditoria, abaixo).

## 1. Fato — afirmação → fonte → status

| Slide | Afirmação | Fonte (#dossiê) | Status |
|---|---|---|---|
| s1 | Oferta = promessa + preço + condições + garantia + bônus | Definição de trabalho do curso, **declarada como didática e não legal** | ok |
| s2 | Sebrae PR: proposta de valor é ferramenta (design thinking) de criação e posicionamento em torno do que o cliente deseja e precisa | 7 | ok |
| s2 | Perfil do cliente = tarefas, dores, ganhos; lado da oferta = aliviadores de dor e criadores de ganho; encaixe; "fit, not features"; propostas de maior sucesso não são as mais cheias de funções | 6 (resumo oficial lido) | ok — **corrigido**: a frase "escolher poucas dores…" vinha só de um resultado de busca e foi trocada pelo trecho lido |
| s3 | Frase do site: "Cursos de Bíblia e vida cristã para entender de verdade: no seu ritmo, sem viés de denominação e com um tutor que acompanha." | 8 (código lido no T4) | ok |
| s3 | Preço/garantia/bônus do Emaús não decididos; assinatura não existe | 8 (PLANO, Fase F: "Decidir: preço…, e se terá período grátis"; faixas "ainda NÃO decidido") | ok |
| s5 | Art. 31: "informações corretas, claras, precisas, ostensivas e em língua portuguesa" sobre características, qualidades, preço, garantia, prazos | 1 | ok |
| s5 | Decreto art. 2º: seis informações em local de destaque (CNPJ/CPF, contato, características, despesas adicionais no preço, condições integrais, restrições) | 2 | ok |
| s5 | Decreto art. 4º: sumário do contrato; confirmação imediata; contrato guardável; atendimento eletrônico (dúvida, reclamação, suspensão, cancelamento) | 2 | ok |
| s6 | Art. 37 §1º ("inteira ou parcialmente falsa… mesmo por omissão… preço") | 1 | ok |
| s6 | Art. 39, X: "elevar sem justa causa o preço" é prática abusiva | 1 | ok |
| s6 | Senacon: "dobro da metade" = aumentar o preço pouco antes do desconto; fere princípios do CDC (26/11/2024) | 3 | ok |
| s6 | Art. 38: ônus da prova é de quem patrocina | 1 | ok |
| s6 | Art. 4º "caminho eficaz para cancelar" | 2 | **corrigido** para "atendimento eletrônico adequado e eficaz que permita… cancelar" (texto do art. 4º, V) |
| s8 | Art. 49: 7 dias, assinatura ou recebimento, fora do estabelecimento; devolução "de imediato, monetariamente atualizados" | 1 | ok |
| s8 | Art. 50: complementar à legal, termo escrito, conteúdo do termo | 1 | ok |
| s8 | Decreto art. 5º: informar meios de forma clara e ostensiva; mesma ferramenta; confirmação imediata; cartão (não lançar/estornar); contratos acessórios sem ônus | 2 | ok |
| s8 | "Sem precisar justificar" | 3 (Senacon: "sem necessidade de justificativa") | ok |
| s8 | Divergência sobre contagem em serviço digital/uso parcial | Blogs de advogados divergentes (dossiê, "Divergências") | ok — **não escolhe lado**, remete a profissional |
| s9 | Art. 30: informação suficientemente precisa obriga e integra o contrato | 1 | ok |
| s9 | Art. 35: três opções do consumidor | 1 | ok |
| s9 | Art. 39, I: condicionar um produto/serviço a outro é vedado | 1 | ok — **corrigido**: a frase "bônus deve ser algo que vem junto, não obrigação" afirmava mais que o artigo; reescrita separando bônus de condicionamento |
| s9 | Art. 67: detenção de 3 meses a 1 ano e multa; "faz ou promove" | 1 | ok — **corrigido**: removido "o que você publica também é responsabilidade sua" (não sustentado); agora cita "faz ou promove" e remete a profissional |
| s10 | Folha: 719 produtos, 48% de promoções falsas (out/2017); Senacon abriu investigação | 4 | ok |
| s10 | Via Varejo: grande parte não fazia parte da promoção, inclusive parceiros de marketplace | 4 | ok — contestação incluída |
| s10 | Procon-SP: 171 estabelecimentos, 13 cidades, 23–24/11, 89 com problemas; irregularidades mais comuns | 4 | ok |
| s10 | Nenhuma condenação afirmada | 4 (reportagem fala de investigação) | ok |
| s10 | Meta lista "deceptive pricing" entre práticas comerciais proibidas | 5 | ok — só a visão geral |
| s13 | Resumo: Senacon/art. 37 e art. 39, X | 1, 3 | ok — **corrigido** para não atribuir o art. 39, X à Senacon |
| s6/ck | "R$ 997 / R$ 97", "R$ 30 por mês", "restam 3 vagas", "turma de 30" | Exemplos **inventados e marcados** ("exemplo inventado", "simulado") | ok |

## 2. Alto risco (busca independente)
- **Texto legal** (arts. 6º, 30, 31, 35, 36–39, 49, 50, 67 do CDC; Decreto 7.962 inteiro) lido letra a letra no Planalto por `firecrawl`, e não pelo resumo de blog.
- **Prazo de arrependimento:** a busca independente trouxe blogs que divergem sobre o marco inicial e sobre uso parcial → o tópico **não decide**; fica no texto do art. 49 e cita a Senacon.
- **Números do caso 2017:** conferidos na reportagem e na contestação; percentuais de reclamação do Procon-SP (via reportagem, PDF não lido) **não entraram**; valor de multa "até R$ 9,5 milhões" **não entrou**.
- **Meta:** a página lida não traz data de versão; o tópico não afirma nada além da frase "deceptive pricing".

## 3. Pedagogia
- Ordem do simples ao complexo: o que é oferta → promessa → o que o Emaús diz hoje → o dever legal → preço → garantia → bônus/escassez → caso real → tarefa.
- Toda pergunta é respondível com o que foi ensinado: ck1 (dor×ganho, encaixe, estado do Emaús), ck2 (artigos × conteúdo; "de/por"), ck3 (escassez verdadeira, caso de 2017, art. 50), ck4 (preço claro, art. 50, 2 abertas).
- Exemplos antes da abstração: "de/por" ✕ × ✔ e fluxo do arrependimento aparecem com exemplo.

## 4. Direito autoral
- Citações curtas e atribuídas (lei e decreto são textos oficiais; Meta e Strategyzer em paráfrase ou trecho curto). Nenhum bloco longo copiado de material moderno. Imagens geradas (sem imagem de terceiros).

## 5. Continuidade
- Retoma a persona-hipótese do T4 e o funil do T3; não repete segmentação por religião (T4). Não invade o T6 (copy/AIDA/PAS) nem a aula 141 (página/checkout) nem o Módulo 4 (políticas completas da Meta). Fecha com `proximo_topico_label` = T6 correto.

## 6. Estrutura
- `validar_topico()` vazio · 0 `None` no render (tema menta-grafite, 216 KB) · ids de pergunta e de item únicos · 16 slides, 8 imagens, 12 perguntas (classify 1, mc 5, tf 3, associar 1, open 2) · Reflexão + Resumo (`variante: summary`, bullets autônomos) · `duracao_estimada_min` = 20 · 2 `fluxo`, nenhum `diagrama`.

## 7. Checklist do curso (vendas.md)
- [x] Nenhum número de taxa/comissão/renda sem fonte primária (só preços simulados e marcados)
- [x] Nenhuma afirmação sobre o Emaús que não seja verdade hoje (só a frase do site e "não decidido")
- [x] Passo a passo de ferramenta: **nenhum** neste tópico (não se aplica)
- [x] Publicidade/afiliado com regra de identificação (CONAR): **não tratado** — o tópico não faz afirmação sobre CONAR (fica para o T6)

## Correções feitas na auditoria
1. s2: removida frase de heurística não lida; trocada pelo trecho da Strategyzer realmente lido.
2. s6: art. 4º descrito pelo que o inciso V diz.
3. s9: separado "bônus" de "condicionar produto" (art. 39, I).
4. s9: removida afirmação de responsabilidade do profissional de tráfego não sustentada.
5. s13: não atribuir o art. 39, X à Senacon.

## Pendências
**Nenhuma.** A conferir por humano quando houver: política de garantia/reembolso real do Emaús × arrependimento (advogado); regras de preço da Meta (Módulo 4).
