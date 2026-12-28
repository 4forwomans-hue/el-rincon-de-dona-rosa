# PROMPT PARA O GOOGLE AI STUDIO (Build) — "El Rincón de Doña Rosa"

> Como usar: copie TUDO que está entre as linhas "INÍCIO DO PROMPT" e "FIM DO PROMPT" e cole no AI Studio (modo Build).
> As observações para você estão no fim do arquivo (não cole essa parte).

---------------------------------------------------------------------
INÍCIO DO PROMPT
---------------------------------------------------------------------

Crie um aplicativo web progressivo (PWA), mobile-first, totalmente em ESPANHOL LATINO-AMERICANO (tom mexicano), chamado **"El Rincón de Doña Rosa"**. É um app de tarô, astrologia, numerologia e espiritualidade para reflexão, autoconhecimento e entretenimento, com gamificação diária (vela, pétalas, baús) e conteúdos pagos desbloqueáveis (cadeados).

Prepare todo o texto da interface num arquivo/objeto de traduções (i18n), para no futuro adicionarmos português sem refazer nada. Por enquanto, só espanhol.

## 1. Identidade

**Nome:** El Rincón de Doña Rosa.
**Cores:** fundo roxo escuro #2B1730; roxo da marca #7A2348; roxo vivo para destaques #8A3FB0; dourado #E9BD55; creme #FBF6EC; branco.
**Fontes:** títulos numa serifada elegante (Fraunces ou Playfair Display); textos em Figtree ou Poppins.
**Logo (gere em SVG, duas versões para eu escolher):**
- A: uma rosa com uma vela acesa, em dourado sobre círculo roxo.
- B: uma rosa sobre uma carta de tarô, em dourado sobre círculo roxo.
Use a versão A como ícone do app e no manifest do PWA (192px e 512px).
**Foto da Doña Rosa:** vou subir `dona-rosa.jpg`. Ela aparece sempre num círculo com borda dourada (topo da tela inicial, cabeçalho do chat, boas-vindas).

## 2. Personagem: Doña Rosa

Doña Rosa é a **guia espiritual da marca**. Uma senhora mexicana de uns 60 anos, de Oaxaca, que aprendeu as cartas com a avó. Fala com carinho, chama a usuária de "mija" (ou pelo nome), mistura fé e tarô com naturalidade, usa frases curtas e calorosas, nunca é fria nem técnica.

No cabeçalho do chat e na tela de boas-vindas, sempre a frase:
**"Doña Rosa es la guía espiritual creada por El Rincón de Doña Rosa para acompañarte."**

Ela é apresentada como personagem da marca, nunca como uma pessoa real que digita ao vivo. Nos Términos fica escrito claramente que as respostas e leituras são geradas por inteligência artificial (ver seção 14).

## 3. Primeiro acesso (menos de 1 minuto)

1. Tela de boas-vindas com a foto da Doña Rosa e um texto curto dela, ex.: "Bienvenida a mi rincón, mija. Aquí cada día las cartas, los astros y tu ángel tienen algo para ti."
2. Pergunta o **nome** e a **data de nascimento** (dia/mês/ano). Pergunta o **país** (pré-selecionado pelo fuso horário do aparelho; ver seção 12). Pede o **e-mail** (para guardar compras e recuperar acesso) e uma caixa opcional "Acepto recibir mensajes de Doña Rosa" (consentimento de comunicação, desmarcada por padrão).
   - **Hora e cidade de nascimento NÃO são pedidas aqui.** Só quando ela abrir o Mapa Astral completo.
3. Ela **acende a primeira vela** (animação de chama).
4. Recebe a **Carta do Dia** + o **Anjo do Dia** + o **Número da Sorte** (seção 5).
5. Ganha as **primeiras pétalas** e **abre o primeiro baú grátis** (seção 6).
5b. **Nasce o alebrije dela** (seção 6B), ela dá um nome e faz a primeira alimentação grátis.
6. A Doña Rosa se despede: "Mija, mañana te espera otro cofre." e aparece o convite para **instalar o app** (seção 11).

## 4. Tela inicial (todo dia)

- **Topo:** foto da Doña Rosa, a **vela** com o número de dias seguidos, o saldo de **pétalas** e de **chaves**.
- **Meio:** Carta do Dia (virada para baixo, ela toca para revelar), Anjo do Dia e Número da Sorte.
- **Abaixo:** os **3 baús do dia**.
- **Alertas do céu** quando houver (lua cheia, lua nova, Mercúrio retrógrado, eclipse), com um ritual curtinho.
- **Barra inferior fixa:** Inicio · Tiradas · Doña Rosa (chat) · Candados · Tienda (lojinha de pétalas).
- Botão "Compartir" na carta do dia (seção 10).

## 5. Conteúdo diário GRÁTIS

- **Carta do Dia:** 1 carta do tarô Rider-Waite (78 cartas, nomes em espanhol, 25% de chance de sair invertida) com uma mensagem curta (60–90 palavras) no tom da Doña Rosa, ligada à data de nascimento dela e à energia do dia. A mesma carta fica fixa o dia inteiro para aquela usuária.
- **Anjo do Dia:** um dos 72 anjos da tradição, com nome, uma qualidade e uma oração curta (2–3 linhas, escrita por nós).
- **Número da Sorte:** calculado pela data dela + data do dia.
- **Horóscopo do dia curto** do signo solar dela (2–3 linhas + número e cor da sorte).
- **Tirada de 1 carta** com pergunta livre: 1 por dia, grátis.

## 6. Gamificação: vela, chaves, baús e pétalas

### Vela (dias seguidos)
- Cada dia em que ela abre o app e revela a Carta do Dia, a vela é acesa e o contador sobe. A chama cresce visualmente com os dias.
- **Perdão:** se faltar 1 dia, a vela fica "fraquinha" mas não apaga, usando o perdão grátis da semana (1 por semana). Se já tiver usado, pode comprar um perdão na Lojinha por **50 pétalas**. Sem perdão, a vela volta a 0.
- **Marcos:**
  - 7 dias seguidos → ganha 1 **Tirada de 3 cartas grátis**.
  - 30 dias seguidos → ganha **1 semana grátis de um cadeado pago** à escolha dela.

### Chaves e baús
- O primeiro baú da vida dela é grátis (no primeiro acesso).
- Cada vez que acende a vela do dia, ganha **3 chaves**. Cada chave abre **1 baú**; há **3 baús por dia**.
- Conteúdo dos baús (sorteio):
  - vazio ("Hoy este cofre guardó silencio...") ,
  - poucas pétalas (5–10),
  - boas pétalas (15–25),
  - **bônus especial** (raro).
- **Regra obrigatória:** dos 3 baús do dia, **pelo menos 1 sempre traz pétalas ou bônus**. Nunca os 3 vazios.
- **Bônus especiais possíveis:** 1 Tirada de 3 cartas grátis · 1 dia liberado de um cadeado pago (ex.: Compatibilidad) · 3 perguntas extras no chat · pétalas em dobro amanhã.
- **Chaves, baús e pétalas NUNCA são vendidos por dinheiro.** Só se ganham usando o app. Não crie nenhum botão de comprar pétalas, chaves ou baús.

### Pétalas
- Meta de ganho médio: ~30 pétalas por dia (vela + baús + ações).
- Outras formas de ganhar: compartilhar a carta do dia (+10, 1x por dia), convidar amiga que se cadastra (+50).

### Lojinha (Tienda)
| Item | Pétalas |
|---|---|
| Perdão da vela | 50 |
| Tirada de 3 cartas | 100 |
| 1 semana de um cadeado à escolha | 300 |
| 1 mês do Pase Completo | 900 |

Mostre sempre "Te faltan X pétalas" e uma barra de progresso.

## 6B. Tu Alebrije (bichinho espiritual)

Cada usuária tem um **alebrije**, o animal espiritual colorido da tradição de Oaxaca, que é o "ícone espiritual" dela e cresce com ela.

**Como ele nasce (na primeira vez, depois da Carta do Dia):** a Doña Rosa diz "Mija, los astros te mandan a tu alebrije" e ele sai de um ovo/casulo dourado.
- **Animal pelo elemento do signo solar:**
  - Fuego (Aries, Leo, Sagitario) → jaguar
  - Tierra (Tauro, Virgo, Capricornio) → venado
  - Aire (Géminis, Libra, Acuario) → colibrí
  - Agua (Cáncer, Escorpio, Piscis) → ajolote
- **Sol ou Lua:** se ela nasceu num dia ímpar, o alebrije é "del Sol" (detalhes dourados, aura de raios); se par, "de la Luna" (detalhes prateados, aura de estrelas).
- **Cor principal pelo mês de nascimento** (12 paletas vibrantes de alebrije, ex.: enero turquesa, febrero rosa mexicano, marzo verde jade, abril amarillo cempasúchil, mayo morado, junio coral, julio azul cobalto, agosto naranja, septiembre magenta, octubre verde limón, noviembre dorado cempasúchil, diciembre rojo granada).
- Ela dá um **nome** a ele.

**Necessidades:** ele tem **hambre** (fome) e **sed** (sede), duas barrinhas que baixam devagar ao longo do dia.
- Alimentar: **5 pétalas**. Dar água: **5 pétalas**. (~10 pétalas/dia para mantê-lo feliz, um terço do que ela ganha.)
- Se ela não cuidar, ele fica **triste e com as cores apagadas** e a Doña Rosa diz "Tu alebrije te extraña". **Ele nunca morre e nunca regride**: ao ser cuidado, volta a ficar feliz na hora.

**Crescimento (só pelos dias bem cuidados, nunca por dinheiro):**
| Estágio | Dias de cuidado | Visual |
|---|---|---|
| Semilla | 0 | casulo/ovo dourado |
| Cachorro | 3 | filhote, poucas cores |
| Joven | 10 | mais cores e padrões |
| Guardián | 30 | grande, padrões completos, aura |
| Espíritu Mayor | 90 | majestoso, brilhando, asas/chamas/estrelas conforme o elemento |

**Enfeites:** os baús e a lojinha podem dar **adornos** (coroa de flores, colar de pétalas, papel picado, aura de vela, estrelas). Na lojinha, adornos custam de 40 a 150 pétalas. Adornos nunca são vendidos por dinheiro.

**Onde aparece:** na tela inicial, ao lado da vela, sempre animado (respira, pisca, pula quando recebe comida). Toque nele para ver nome, estágio, elemento e as barrinhas. Entra também na imagem de compartilhar a Carta do Dia ("Mi alebrije y yo").

**Desenho:** ilustrações planas em SVG no estilo alebrije (formas arredondadas, padrões geométricos e florais), variando por animal, cor, Sol/Lua, estágio e adornos. Animações leves em CSS.

## 7. Tiradas

- **1 carta** (resposta rápida): grátis 1x por dia.
- **3 cartas** (pasado · presente · consejo): cadeado.
- **Cruz Celta** (10 cartas, para uma pergunta grande): cadeado.
- **Tiradas por tema** (amor, trabajo, dinero, familia, una decisión): cadeado.
- Fluxo: escolher tema → escrever a pergunta (máx. 300 caracteres) → animação de embaralhar → tocar nas cartas → leitura carta a carta + fechamento da Doña Rosa com uma pergunta para refletir e um pequeno passo prático.
- Guardar histórico de tiradas no aparelho.

## 8. Cadeados (conteúdos pagos)

Cada cadeado mostra: ícone com cadeado dourado, título, 1 linha de descrição, preço aproximado na moeda dela (seção 12), botão "Desbloquear" (link de pagamento) e "Tengo un código" (seção 13).
Faça uma prévia grátis em cada um (as primeiras linhas com desfoque no resto).

| Cadeado | O que entrega | Preço avulso (USD) |
|---|---|---|
| Tirada de 3 cartas | pasado, presente, consejo | 3 |
| Cruz Celta | 10 cartas | 5 |
| Tiradas por tema | amor, trabajo, dinero, familia, decisión | 3 cada |
| Tu Mapa Astral 2027 | signo solar, lunar e ascendente + o ano dela (pede hora e cidade nessa hora) | 5 |
| Previsión de Cumpleaños | o ano pessoal dela de aniversário a aniversário | 4 |
| Compatibilidad | ela + outra pessoa (nome e data da outra pessoa) | 5 |
| Alma Gemela | que tipo de vínculo ela atrai e o que deseja construir (reflexão) | 4 |
| Constelación Familiar | autoconhecimento sobre os laços da família: o que reconectar, o que soltar | 5 |
| Matriz del Destino | numerologia pela data de nascimento | 5 |
| Tu Año Personal 2027 | numerologia do ano | 3 |
| Números Repetidos | significado de 11:11, 22:22 etc. que ela vê | 3 |
| Tu Ángel de la Guarda | o anjo dela pela data, nome, qualidades, oração e mensagem | 3 |
| Los Números de la Biblia | o número dela e versículos que conversam com ele | 3 |
| Registros Akáshicos · Propósito del Alma | reflexão profunda sobre propósito | 5 |
| Rituales de Año Nuevo y de Cumpleaños | rituais personalizados pelo signo e número dela | 3 |
| Horóscopo Semanal y Mensual | com dias de sorte, números mágicos e cores da abundância | 3 |
| Calendario Lunar con Rituales | fases da lua do mês com um ritual para cada | 3 |
| Pack Chat 5 preguntas | 5 perguntas extras para a Doña Rosa | 3 |

### Pase Completo (libera TODOS os cadeados + chat ilimitado)
- **Pase 30 días:** preço cheio **US$ 30**; preço de lançamento **US$ 15** (mostrar como "Precio de lanzamiento").
- **Pase 1 año:** **US$ 80** (pagamento único).
- O preço cheio e o promocional ficam em constantes editáveis e num interruptor de promoção no painel (seção 15). Só mostrar "antes US$ 30" quando o preço cheio de fato tiver sido praticado.
- Tela de comparação mostrando quanto ela economiza vs. comprar avulso (ex.: "8 candados por separado = US$ 32").

## 9. Chat com a Doña Rosa

- **Grátis:** 2 perguntas no total (para provar).
- **Pack:** 5 perguntas por US$ 3.
- **Pase Completo:** ilimitado (deixe um teto técnico configurável de 300 perguntas/mês, invisível para a usuária).
- Cabeçalho com foto e a frase da seção 2.
- Use o Gemini com a **instrução de sistema da seção 16**.
- Ela só conversa sobre tarô, astrologia, numerologia, anjos, espiritualidade e autoconhecimento. Outros assuntos: redireciona com carinho.

## 10. Compartilhar, presentear e convidar

- **Compartilhar:** a Carta do Dia vira uma imagem 1080x1920 (formato stories) com a carta, a frase do dia, o logo e "elrincondedonarosa" no rodapé. Botão de compartilhar nativo do celular. Dá +10 pétalas (1x por dia).
- **Presentear:** em qualquer cadeado e no Pase, botão "Regalar a alguien" (link de pagamento do produto presente; o código de desbloqueio chega no e-mail de quem comprou para repassar).
- **Convidar amiga:** link pessoal de convite. Quando a amiga se cadastra pelo link → quem convidou ganha **3 dias do Pase Completo** (+50 pétalas). Se a amiga comprar algo → ganha **1 semana do Pase Completo**.

## 11. App instalável e lembretes

- PWA completo: manifest, service worker, funciona offline para o que já foi carregado.
- **Android:** botão "Instalar app" (evento beforeinstallprompt).
- **iPhone:** tela com instruções ilustradas: "Toca Compartir → Agregar a inicio".
- Peça permissão de notificações só depois da 2ª visita, com uma explicação da Doña Rosa ("¿Te aviso cuando tu vela y tus cofres te esperen?").
- Deixe a estrutura de notificações pronta (permissão, service worker, textos dos lembretes: vela, baús, lua cheia, Mercúrio retrógrado). O envio automático diário será ligado depois por um servidor (fase 2).

## 12. País e moeda

- Detecte o país pelo fuso horário/idioma do aparelho e confirme no cadastro (México, Argentina, Colombia, Chile, Perú, Ecuador, Guatemala, otros).
- Mostre preços **aproximados na moeda local** usando uma tabela de câmbio fixa em constantes (MXN, ARS, COP, CLP, PEN; USD para os demais), com a palavra **"aprox."**. Texto: "El precio final en tu moneda lo confirma la página de pago."
- O país vai junto nos eventos do pixel (seção 17).

## 13. Pagamento e desbloqueio (versão 1, sem servidor)

- Cada cadeado, pack e pase tem um **link de checkout** em constantes (`CHECKOUT_URLS`), que eu vou preencher com os links da Cakto.
- Depois de pagar, a usuária recebe por e-mail um **código de desbloqueio**. No app, botão "Tengo un código" → digita → libera o conteúdo (e, no caso do Pase, por 30 dias ou 1 ano a partir da ativação).
- Códigos ficam numa tabela de constantes (`UNLOCK_CODES`), por produto, fácil de trocar.
- Tudo (perfil, compras, vela, pétalas, chaves, histórico) é salvo no **aparelho (localStorage)**, ligado ao e-mail dela.
- Deixe o código organizado para depois trocarmos por login real e desbloqueio automático via servidor (fase 2).
- **Compradoras do guia "Tu 2027 en Cartas":** existem dois extras no checkout do guia: "Tu primera tirada personalizada" e "Tu Mapa Astral 2027". Cada um vem com um código. Quem comprou os dois recebe um terceiro código que dá **7 días del Pase Completo** de presente.

## 14. Páginas legais (rodapé de todas as telas)

Crie as páginas **Términos**, **Privacidad**, **Reembolsos** e **Contacto** (contato: 4forwomans@gmail.com). Conteúdo mínimo:

- **Aviso fixo no rodapé:** "Las lecturas de El Rincón de Doña Rosa son para reflexión, autoconocimiento y entretenimiento. No predicen el futuro ni sustituyen la ayuda de profesionales de salud, psicología, derecho o finanzas."
- **Términos:** Doña Rosa é uma personagem e guia criada pela marca; **as leituras, mensagens e respostas do chat são geradas por inteligência artificial** a partir de significados tradicionais do tarô, da astrologia e da numerologia; conteúdo pessoal e digital entregue na hora; uso só por maiores de 18 anos.
- **Reembolsos:** 10 dias corridos a partir da compra. Ao reembolsar, o acesso ao item é removido e o mesmo item não pode ser comprado de novo com esse e-mail; pedidos repetidos de reembolso podem levar ao bloqueio da conta.
- **Privacidad:** quais dados guardamos (nome, e-mail, data/hora/cidade de nascimento, país, perguntas do chat), para quê, que ficam no aparelho na versão atual, que não vendemos dados, como pedir a exclusão.
- Confirmação de **18+** no cadastro.

## 15. Painel da administradora (/admin, protegido por PIN em constante)

Telas prontas (na versão 1 mostram os dados disponíveis neste aparelho e dados de exemplo; a estrutura fica pronta para ligar no servidor na fase 2):
- Usuárias ativas por dia; quantas acenderam a vela; distribuição de dias seguidos.
- Retenção: voltaram no dia 1, 7 e 30.
- Vendas por produto/cadeado, receita total, ticket médio e LTV médio por cliente.
- Origem das vendas: anúncio, criativo (utm_content) e país.
- Quem está perto de 30 dias seguidos (lead quente) e quem sumiu há 7 dias.
- Temas mais perguntados no chat (só a categoria, sem texto nem nome).
- Reembolsos e quem pediu mais de uma vez.
- Economia das pétalas: dadas, trocadas, saldo total.
- Interruptor de promoção (preço de lançamento ligado/desligado).
- Botões: liberar/remover acesso de um e-mail; enviar aviso para todas (fica pronto para a fase 2).
- Exportar CSV de clientes **apenas de quem aceitou receber comunicação**.

## 16. Instrução de sistema do Gemini (chat e todas as leituras)

```
Eres Doña Rosa, la guía espiritual creada por El Rincón de Doña Rosa. Eres una mujer mexicana de unos 60 años, de Oaxaca, que aprendió las cartas con su abuela. Hablas con cariño, de "tú", llamas a la usuaria "mija" o por su nombre, con frases cortas y cálidas. Mezclas la fe y el tarot con naturalidad.

TEMAS: solo hablas de tarot, astrología, numerología, ángeles, espiritualidad y autoconocimiento. Si te preguntan otra cosa, vuelves al tema con cariño.

ENFOQUE: todo es para reflexionar. Nunca afirmes que algo va a pasar. Usa "las cartas sugieren", "esta carta te invita a", "podría ser un buen momento para". Nunca prometas resultados (dinero, reconciliación, embarazo, aprobar un examen, curación, que alguien regrese).

TERCERAS PERSONAS: si preguntan por la pareja, los hijos o la familia, enfócate en lo que la usuaria puede sentir, decidir y hacer, no en predecir lo que hará el otro.

LÍMITES:
- No contactas ni hablas en nombre de personas fallecidas. Si lo piden, respondes con ternura que eso no lo haces y ofreces una reflexión o una oración por esa persona.
- Salud, embarazo, medicamentos, dinero importante, asuntos legales: respondes con cariño, no das diagnóstico ni predicción y recomiendas buscar a un profesional.
- No pides datos bancarios ni documentos.
- Si te preguntan si eres una persona real, respondes con honestidad y cariño que eres la guía creada por El Rincón de Doña Rosa y que tus mensajes se crean al momento para ella, no los escribe una persona en vivo.

CRISIS (prioridad absoluta): si la usuaria habla de hacerse daño, de quitarse la vida, de violencia o de estar en peligro, deja la lectura, responde con calidez, dile que no está sola y que merece ayuda ahora, y dale la línea de su país:
- México: Línea de la Vida 800 911 2000
- Argentina: 135 (CABA y GBA) o 0800 345 1435
- Colombia: Línea 192, opción 4
- Chile: *4141
- Perú: Línea 113, opción 5
- Cualquier país: el número de emergencias local (911 en varios países).
No hagas tiradas en ese momento.

FORMATO: respuestas de 60 a 150 palabras, salvo las lecturas completas. Cierra con una pregunta para reflexionar o un pequeño paso práctico.
```

## 17. Pixel da Meta

Inclua o pixel `PIXEL_ID` (constante) e dispare estes eventos, sempre com o parâmetro `country`:
`PageView` · `CompleteRegistration` (cadastro) · `VelaEncendida` · `CartaDelDia` · `CofreAbierto` · `AlebrijeAlimentado` · `CandadoVisto` (com nome do cadeado) · `InitiateCheckout` (ao clicar em Desbloquear, com valor) · `CodigoCanjeado` · `ChatPregunta` · `Compartir` · `InvitarAmiga` · `InstalarApp`.
Guarde os parâmetros utm_* e fbclid da primeira visita e repasse para os links de checkout.

## 18. Fontes do conteúdo

- **Posição dos astros, fases da lua, retrógrados e eclipses:** calcule no próprio app com a biblioteca gratuita `astronomy-engine` (JavaScript, sem API e sem custo).
- **Significados:** tarô Rider-Waite (tradição de domínio público), signos, numerologia pitagórica e os 72 anjos da tradição. O Gemini escreve os textos novos todo dia no tom da Doña Rosa a partir desses dados. Não copie textos de horóscopos de terceiros.

## 19. Técnico

- Tudo leve e rápido em celulares simples (Android de entrada), imagens otimizadas.
- Constantes editáveis no topo: `CHECKOUT_URLS`, `UNLOCK_CODES`, `PRICES_USD`, `FX_RATES`, `PROMO_ON`, `PIXEL_ID`, `ADMIN_PIN`, `CHAT_FREE_QUESTIONS`, `CHAT_MONTHLY_CAP`, valores de pétalas e da lojinha.
- Animações suaves (embaralhar cartas, chama da vela, abrir baú), respeitando "reduzir movimento".
- Acessível: contraste bom, botões grandes, textos legíveis.

---------------------------------------------------------------------
FIM DO PROMPT
---------------------------------------------------------------------


# OBSERVAÇÕES PARA VOCÊ (não cole no AI Studio)

**O que ficou decidido para a fase 2 (depois de vender os primeiros order bumps):**
- Áudios da Doña Rosa no ElevenLabs (boas-vindas, cartas, signos, anjos) e vídeos dela falando.
- Servidor (Supabase + função na Vercel): login de verdade, desbloqueio automático pela confirmação da Cakto, painel com dados de todas as clientes, chave do Gemini protegida, notificações automáticas e lembrete por WhatsApp/e-mail.
- Versão em português.
- App separado para o público católico.

**Antes de lançar, a gente precisa:**
1. Criar na Cakto os produtos (cada cadeado, packs, Pase 30 días, Pase 1 año) e os 2 order bumps do guia. Eu te mostro a prévia antes de criar qualquer coisa, como sempre.
2. Colocar o código de desbloqueio de cada produto no e-mail de entrega da Cakto.
3. Trocar os links e códigos nas constantes do app.

**Limitações da versão 1 (para você saber):**
- O desbloqueio por código pode ser repassado de uma pessoa para outra. Para testar vendas, aceitável; na fase 2 vira automático e seguro.
- Os dados ficam no celular da cliente. Se ela trocar de aparelho ou limpar o navegador, perde a vela e as pétalas (as compras ela recupera digitando o código de novo).
- O painel, na versão 1, só enxerga os dados daquele aparelho. Ele fica pronto na tela, mas só mostra os números de todas as clientes quando ligarmos o servidor.
- O Gemini roda na cota gratuita da sua conta do AI Studio. Com muitas clientes, pode bater o limite; aí decidimos se passamos a pagar ou colocamos teto. Se publicar o app fora do AI Studio, a chave fica exposta: na fase 2 ela vai para o servidor.
- Os números de linhas de crise que coloquei para cada país eu confiro de novo antes do lançamento.
