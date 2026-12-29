import type { ReactNode } from "react";

// Corpo de cada texto do blog. Título, descrição e datas ficam em src/lib/seo-data.json, na rota de mesmo nome.
// Padrão de cada texto (a montagem do site recusa fora disso, ver scripts/seo-build.mjs): 2.000 a 6.000 caracteres, 4 subtítulos
// ou mais, 2 links para outras páginas do site ou mais, título de 40 a 60 e descrição de 110 a 155.
// Título e subtítulos usam as palavras que a pessoa digita no Google. Faltou tamanho? Responda outra dúvida, não repita.
// Só entra aqui o que o app faz ou o que a documentação do Android confirma. Nada de promessa sobre banimento.
export const posts: Record<string, ReactNode> = {
  "/blog/free-fire-com-teclado-e-mouse-no-celular": (
    <>
      <p>Jogar Free Fire com teclado e mouse no celular pede mais do que ligar uma tecla em cada botão. O gelo precisa sair rápido, o kit abre uma roda e a mira pode tremer quando você atira. A versão 2.7 do Nexus QG Mobile traz um editor com controles só para o Free Fire e o Free Fire MAX.</p>

      <h2>O que veio de novo na versão 2.7</h2>
      <ul>
        <li><strong>Gelo em uma tecla:</strong> pega, agacha, joga e volta para a arma, do jeito que você escolher.</li>
        <li><strong>Kit e Granada:</strong> a roda abre pela tecla e o mouse escolhe.</li>
        <li><strong>Pegar itens:</strong> um aperto toca em três linhas da lista de itens.</li>
        <li><strong>Olhar livre:</strong> segure a tecla e olhe em volta com o mouse.</li>
        <li><strong>Compra rápida:</strong> na loja, pare a seta no item e aperte a tecla.</li>
        <li><strong>Recentralizar a mira:</strong> uma tecla para quando a mira travar ou puxar para o lado.</li>
        <li><strong>Sensibilidade ao atirar:</strong> outro valor enquanto o tiro está apertado.</li>
        <li><strong>Mirar segurando:</strong> a mira abre ao apertar o botão direito e fecha ao soltar.</li>
        <li><strong>Toque rápido:</strong> um toque curto, mesmo segurando a tecla, em uma ou em todas.</li>
        <li><strong>Nitro no carro:</strong> entrou nas teclas de veículo do Free Fire.</li>
      </ul>

      <h2>Como configurar o Free Fire com teclado e mouse</h2>
      <ol>
        <li>Abra o Free Fire pelo Nexus QG e entre no treinamento.</li>
        <li>Toque no botão flutuante e em <strong>Editar</strong>.</li>
        <li>Na lista à esquerda, toque em <strong>Free Fire</strong> e escolha o controle.</li>
        <li>Arraste ele para cima do botão do jogo. Para trocar a tecla, toque nele e aperte a nova no teclado.</li>
        <li>Toque em <strong>Salvar</strong>.</li>
      </ol>

      <h2>Teclas do Free Fire que o app sugere</h2>
      <table>
        <thead><tr><th scope="col">Tecla</th><th scope="col">Controle</th></tr></thead>
        <tbody>
          <tr><td>Q</td><td>Gelo</td></tr>
          <tr><td>4</td><td>Kit e inalador</td></tr>
          <tr><td>5</td><td>Granada</td></tr>
          <tr><td>B</td><td>Pegar itens da lista</td></tr>
          <tr><td>T</td><td>Olhar livre</td></tr>
          <tr><td>V</td><td>Compra rápida na loja</td></tr>
          <tr><td>X</td><td>Recentralizar a mira</td></tr>
        </tbody>
      </table>

      <h2>Gelo rápido no Free Fire com uma tecla</h2>
      <p>No modo simples, a tecla só pega o gelo. Ao adicionar o controle, você pode marcar mais três ações: agachar ao apertar, jogar o gelo ao soltar e voltar para a arma depois. O app cria um botão para cada uma, e você arrasta cada um para o lugar dele.</p>
      <p>Se o jogo mostrar "localização inválida", aumente o <strong>Tempo do gelo</strong> em <strong>Ajustes</strong>. É a espera entre pegar e jogar.</p>

      <h2>Kit, inalador e granada com o mouse</h2>
      <p>Segure a tecla, leve o mouse até o item da roda e solte. Se a seta correr ou demorar demais, mude a velocidade da roda em <strong>Ajustes</strong>. Ela não mexe na sensibilidade da mira.</p>

      <h2>Mira tremendo ao atirar: sensibilidade separada</h2>
      <p>Em <strong>Ajustes</strong>, marque <strong>Usar outra sensibilidade ao atirar</strong> e digite dois números: um para os lados e outro para a altura. Eles só valem enquanto o tiro do mouse está apertado. Se a mira treme ou puxa para o lado, comece com os lados bem baixos e suba aos poucos.</p>
      <p>No mesmo lugar, você escolhe mirar só enquanto segura o botão direito do mouse. Use se, no seu jogo, a mira abre com um toque e fecha com outro.</p>

      <h2>O que ajustar nos controles do Free Fire</h2>
      <ul>
        <li><strong>Controle esquerdo:</strong> escolha Fixo, para o direcional travar menos.</li>
        <li><strong>Direção:</strong> escolha Dirigir com uma mão. O carro anda com W, A, S e D.</li>
        <li><strong>Espaço de arremessáveis:</strong> escolha Duplo, para separar o gelo da granada.</li>
        <li><strong>Botão de correr:</strong> leve para a direita, longe do direcional.</li>
      </ul>
      <p>O editor guarda essa lista em <strong>Dicas</strong>. O passo a passo de cada controle está na <a href="/ajuda#free-fire">Ajuda do Free Fire</a>.</p>

      <h2>Como baixar ou atualizar</h2>
      <p>Abra o Nexus QG com internet: ele avisa quando há versão nova. Você também pode <a href="/#baixar">baixar pelo site</a> e instalar por cima. Suas HUDs, macros e ajustes continuam como estão, e nada muda no Call of Duty Mobile e no PUBG Mobile. Primeira vez? Veja <a href="/blog/teclado-e-mouse-no-celular-sem-root">como jogar com teclado e mouse no celular sem root</a>.</p>
      <p>Teste no treinamento antes de jogar. E vale o lembrete de sempre: cada jogo tem as próprias regras e pode punir o uso de teclado, mouse, macro ou mapeador.</p>
    </>
  ),

  "/blog/dirigir-no-cod-mobile-com-teclado-e-mouse": (
    <>
      <p>Para dirigir no Call of Duty Mobile com teclado e mouse, cada tecla precisa tocar no botão certo do jogo: entrar, trocar de lugar, frear e buzinar. A versão 2.6.1 do Nexus QG Mobile deixa isso mais simples. As teclas de veículo funcionam junto com as de combate, sem trocar de HUD no meio da partida.</p>

      <h2>O que mudou na versão 2.6.1</h2>
      <p>Antes, a tecla de entrar no carro trocava a HUD inteira. Se ela também abrisse portas, a HUD de combate sumia na hora errada. Agora:</p>
      <ul>
        <li><strong>A HUD não troca mais:</strong> a pé ou no carro, suas teclas são as mesmas.</li>
        <li><strong>O F serve para tudo:</strong> a mesma tecla pode entrar, sair e abrir porta.</li>
        <li><strong>O direcional dirige:</strong> o W, A, S e D do personagem também controla o veículo.</li>
        <li><strong>O F9 saiu:</strong> ele ligava e desligava a HUD de veículo, e não é mais preciso.</li>
      </ul>

      <h2>Como configurar as teclas de carro, moto e helicóptero</h2>
      <ol>
        <li>Abra o jogo pelo Nexus QG, toque no botão flutuante e em <strong>Editar</strong>.</li>
        <li>Toque em <strong>Veículo</strong>. Entrar, Sair e Trocar lugar já vêm na tela.</li>
        <li>Arraste cada um para cima do botão do jogo.</li>
        <li>Se quiser, adicione Acelerar, Freio, Buzina, Subir e Descer pela lista à esquerda.</li>
        <li>Toque em <strong>Salvar</strong>.</li>
      </ol>
      <p>As posições iniciais seguem o Call of Duty Mobile. Em outro jogo, como PUBG Mobile ou Free Fire, você só precisa arrastar mais.</p>

      <h2>Teclas de veículo que já vêm prontas</h2>
      <table>
        <thead><tr><th scope="col">Tecla inicial</th><th scope="col">Ação</th></tr></thead>
        <tbody>
          <tr><td>F</td><td>Entrar e sair</td></tr>
          <tr><td>Alt esquerdo</td><td>Trocar de lugar</td></tr>
          <tr><td>W A S D</td><td>Direção, se for o direcional da sua HUD</td></tr>
          <tr><td>Shift</td><td>Acelerar, se você adicionar</td></tr>
          <tr><td>Espaço</td><td>Freio, se você adicionar</td></tr>
          <tr><td>G</td><td>Buzina, se você adicionar</td></tr>
          <tr><td>E e Q</td><td>Subir e descer no helicóptero, se você adicionar</td></tr>
        </tbody>
      </table>
      <p>Para trocar uma tecla, toque no botão e aperte a nova no teclado.</p>

      <h2>Como usar a mesma tecla em vários botões</h2>
      <p>A tecla toca em todos os botões em que ela está, ao mesmo tempo. Isso serve para entrar e sair, que não aparecem juntos no jogo. Se dois botões aparecem ao mesmo tempo, toque na engrenagem em cima da tecla e deixe um no aperto rápido e o outro no aperto longo. A Ajuda explica o <a href="/ajuda#tecla-repetida">tempo de segurar a tecla</a>.</p>

      <h2>O freio ou o acelerador não funciona: o que fazer</h2>
      <p>No jogo, alguns botões de dirigir ficam no mesmo lugar de botões de combate. Se os dois tocassem, frear a pé poderia atirar. Por isso, o app não toca no botão de veículo que está em cima de um botão de combate de outra tecla. Ao salvar, ele diz quais são.</p>
      <p>Para usar esse botão, mude ele de lugar na HUD do próprio jogo e leve a tecla para o lugar novo, em <strong>Veículo</strong>.</p>

      <h2>Quem já usava a HUD de veículo</h2>
      <p>Suas teclas continuam como você deixou e passam a funcionar junto com o combate. Depois de atualizar, abra o editor e toque em <strong>Salvar</strong> para ver se algum botão precisa mudar de lugar.</p>

      <h2>Como atualizar o Nexus QG</h2>
      <p>Abra o app com internet: ele avisa quando há versão nova. Você também pode <a href="/#baixar">baixar pelo site</a> e instalar por cima. Se é a sua primeira vez, veja <a href="/blog/teclado-e-mouse-no-celular-sem-root">como jogar com teclado e mouse no celular sem root</a>. O passo a passo dos veículos também está na <a href="/ajuda#veiculo">Ajuda</a>.</p>
      <p>Teste no treinamento antes de jogar. E vale o lembrete de sempre: cada jogo tem as próprias regras e pode punir o uso de teclado, mouse, macro ou mapeador.</p>
    </>
  ),

  "/blog/nexus-qg-2-6-roda-de-granadas": (
    <>
      <p>Alguns jogos, como o Call of Duty Mobile, abrem uma roda quando você segura o botão da granada. No teclado, a roda abria, mas não dava para escolher sem encostar o dedo na tela. A versão 2.6 do Nexus QG Mobile passa essa escolha para o mouse.</p>

      <h2>Como montar a roda de granadas</h2>
      <ol>
        <li>Abra o jogo pelo Nexus QG e entre no treinamento, com o botão da granada na tela.</li>
        <li>Toque no botão flutuante do Nexus QG e em <strong>Editar</strong>.</li>
        <li>Se já houver uma tecla em cima da granada, apague no X dela.</li>
        <li>Toque em <strong>Mais</strong> e em <strong>Segurar e escolher</strong>.</li>
        <li>Aparece um botão com a tecla 4. Arraste ele para cima da granada do jogo.</li>
        <li>Quer outra tecla? Toque no botão e aperte a nova no teclado.</li>
        <li>Toque em <strong>Salvar</strong>.</li>
      </ol>

      <h2>Como usar na partida</h2>
      <ol>
        <li>Com o mouse preso na mira, segure a tecla até a roda abrir.</li>
        <li>Sem soltar, leve o mouse até a granada que você quer.</li>
        <li>Solte a tecla para escolher.</li>
      </ol>
      <p>Um aperto rápido continua sendo um toque normal no botão. Enquanto você segura, a câmera para, porque o mouse está na roda.</p>

      <h2>A roda não abre: o que conferir</h2>
      <ul>
        <li>O botão precisa estar em cima da granada do jogo. Se você mudou a HUD do jogo, arraste de novo.</li>
        <li>A tecla não pode estar em outro botão ou macro. As duas juntas podem impedir a roda de abrir.</li>
        <li>O mouse precisa estar preso na mira.</li>
      </ul>
      <p>O passo a passo completo está na <a href="/ajuda#granadas">Ajuda</a>.</p>

      <h2>Câmera presa ao entrar no carro</h2>
      <p>Em algumas partidas, a câmera não girava logo depois de entrar no carro ou na moto. O jogo trocava de tela e ignorava o toque da mira que já estava lá. Agora o app encosta esse toque de novo logo depois que você entra.</p>
      <p>Nas teclas da página <a href="/ajuda#veiculo">Veículo</a>, o ajuste já vem ligado. Se você entra com uma tecla da HUD de combate, avise o app qual é:</p>
      <ol>
        <li>No editor, segure o dedo na tecla que entra no carro.</li>
        <li>Marque <strong>Esta tecla entra no carro ou na moto</strong> e toque em <strong>OK</strong>.</li>
        <li>Toque em <strong>Salvar</strong>.</li>
      </ol>

      <h2>Direcional nas diagonais</h2>
      <p>Também ajustamos o começo do movimento, para o boneco não ficar parado ao apertar W + D ou outra diagonal. Você não precisa configurar nada.</p>

      <h2>Como atualizar</h2>
      <p>Abra o Nexus QG com internet: ele avisa quando há versão nova. Você também pode <a href="/#baixar">baixar pelo site</a> e instalar por cima. Suas HUDs, macros e ajustes continuam como estão.</p>
      <p>Teste no treinamento antes de jogar. E vale o lembrete de sempre: cada jogo tem as próprias regras e pode punir o uso de teclado, mouse, macro ou mapeador.</p>
    </>
  ),

  "/blog/nexus-qg-2-5-modo-veiculo": (
    <>
      <p><strong>Mudou na versão 2.6.1:</strong> a HUD não troca mais ao entrar no veículo, e o F9 saiu. <a href="/blog/dirigir-no-cod-mobile-com-teclado-e-mouse">Veja como funciona agora</a>. As partes sobre veículo abaixo valem só para as versões 2.5 e 2.6.</p>
      <p>A pé, o F abre a porta e o Shift corre. Dentro do carro, os botões da tela são outros, e as teclas de combate caem no lugar errado. A versão 2.5 do Nexus QG Mobile resolve isso com uma HUD separada, só para dirigir.</p>

      <h2>Como montar o modo veículo</h2>
      <ol>
        <li>Abra o jogo pelo Nexus QG e entre no editor, com Ctrl + E ou pelo botão flutuante.</li>
        <li>Toque em <strong>Veículo</strong>. Os botões de dirigir já aparecem na tela.</li>
        <li>Arraste cada um para cima do botão do jogo e toque em <strong>Salvar</strong>.</li>
      </ol>
      <p>As posições iniciais seguem o Call of Duty Mobile. Em outro jogo, você só precisa arrastar mais. A sua HUD de combate não muda.</p>
      <table>
        <thead><tr><th scope="col">Tecla inicial</th><th scope="col">Ação</th></tr></thead>
        <tbody>
          <tr><td>J</td><td>Entrar e sair do veículo</td></tr>
          <tr><td>W A S D</td><td>Direção</td></tr>
          <tr><td>Shift</td><td>Acelerar</td></tr>
          <tr><td>Espaço</td><td>Freio</td></tr>
          <tr><td>C</td><td>Trocar de lugar</td></tr>
          <tr><td>G</td><td>Buzina</td></tr>
          <tr><td>E e Q</td><td>Subir e descer, no helicóptero</td></tr>
        </tbody>
      </table>
      <p>Você pode trocar todas. Para entrar no veículo, prefira uma tecla que não usa a pé. Por isso ela vem no J, e não no F.</p>

      <h2>Quando usar o F9</h2>
      <p>O app não enxerga o jogo: ele só sabe qual tecla você apertou. Se o veículo explodir, ou se você entrar como passageiro, a HUD de dirigir continua ligada. Aperte F9 para voltar ao combate. Se apertar de novo, ela liga.</p>

      <h2>Sua HUD agora fica na conta</h2>
      <p>As HUDs e os macros que você monta são salvos na sua conta quando há internet. Trocou de celular ou reinstalou o app? Entre com a mesma conta e espere eles voltarem.</p>

      <h2>Passe a HUD para um amigo</h2>
      <p>Na aba Jogos, abra o jogo e toque em <strong>Compartilhar HUD com um amigo</strong>. O app cria um código curto, que leva a HUD, os macros e o modo veículo. Seu amigo abre o mesmo jogo no app dele, toca em <strong>Usar HUD de um amigo</strong> e digita o código.</p>
      <p>Ele recebe uma cópia, ajustada à tela dele. Peça para conferir as teclas no treinamento antes de jogar.</p>

      <h2>O que mais mudou</h2>
      <ul>
        <li><strong>Macros com nome:</strong> grave o gesto ou marque cada toque na tela e diga quanto esperar entre eles.</li>
        <li><strong>Mesma tecla em dois botões:</strong> uma engrenagem aparece em cima da tecla. Nela você separa o aperto rápido do aperto longo.</li>
        <li><strong>Mochila e mapa:</strong> o editor pergunta se essa tecla deve soltar o mouse.</li>
        <li><strong>Aviso ao salvar:</strong> o app lembra você de revisar as teclas repetidas.</li>
      </ul>

      <h2>Como atualizar</h2>
      <p>Abra o Nexus QG com internet: ele avisa quando há versão nova. Você também pode <a href="/#baixar">baixar pelo site</a>. O passo a passo de cada função está na <a href="/ajuda">Ajuda</a>.</p>
      <p>Vale o lembrete de sempre: cada jogo tem as próprias regras e pode punir o uso de teclado, mouse, macro ou mapeador. Leia as regras antes de jogar.</p>
    </>
  ),

  "/blog/teclado-e-mouse-no-celular-sem-root": (
    <>
      <p>Dá para jogar com teclado e mouse no celular sem root, no Android 11 ou mais novo. Você liga os dois no aparelho e usa um aplicativo mapeador, que transforma cada tecla em um toque na tela. Muita gente chama esse conjunto de mobilador.</p>

      <h2>Primeiro, o risco de ban</h2>
      <p>Cada jogo tem as próprias regras e pode punir o uso de teclado, mouse ou mapeador, inclusive com banimento. Nenhum aplicativo sério pode prometer que isso não vai acontecer. Leia as regras do seu jogo, principalmente antes de ranqueada e campeonato, e não use sua conta principal se não quiser correr esse risco.</p>
      <p>Anti-recuo, mira automática e outras trapaças são outro assunto: são proibidas e não fazem parte do Nexus QG Mobile.</p>

      <h2>O que você precisa</h2>
      <ul>
        <li>Celular com Android 11 ou mais novo. Do 7.1 ao 10 também funciona, mas a ativação pede root ou um computador.</li>
        <li>Teclado e mouse, com fio ou Bluetooth.</li>
        <li>Para os com fio, um adaptador OTG. Para ligar os dois ao mesmo tempo, um hub USB com suporte a OTG.</li>
        <li>Wi-Fi na hora de ativar.</li>
        <li>Um mapeador. Neste guia usamos o nosso, o Nexus QG Mobile.</li>
      </ul>

      <h2>Por que só ligar não basta</h2>
      <p>O Android já entende teclado e mouse: você digita e vê a seta na tela. O jogo, não. Ele espera um dedo no botão de atirar, então apertar W não faz nada. O mapeador fica no meio: lê a tecla e toca no lugar que você definiu.</p>

      <h2>Passo a passo</h2>
      <ol>
        <li><strong>Ligue o teclado e o mouse.</strong> Mexa o mouse: a seta precisa aparecer na tela. Se não aparecer, veja <a href="/blog/teclado-ou-mouse-nao-funciona-no-celular">o que conferir quando o teclado ou o mouse não funciona</a>.</li>
        <li><strong>Instale o app.</strong> Baixe pelo <a href="/#baixar">nosso site</a>, no próprio celular, e autorize a instalação pelo navegador. Depois, crie sua conta. Os primeiros 15 dias são grátis para a primeira conta usada no aparelho.</li>
        <li><strong>Ative sem root.</strong> O app mostra cada passo e marca o que já está pronto. A parte mais chata é achar a <a href="/blog/ativar-depuracao-sem-fio">Depuração sem fio</a>, e só o pareamento é feito uma única vez.</li>
        <li><strong>Teste antes de abrir o jogo.</strong> Na aba Testar, aperte algumas teclas e mexa o mouse. Depois use Testar o toque, que confirma se o Android está aceitando os toques.</li>
        <li><strong>Adicione o jogo.</strong> Free Fire, PUBG Mobile e Call of Duty Mobile já vêm com controles prontos. Nos outros, você cria as teclas no editor.</li>
        <li><strong>Toque em Jogar.</strong> Na partida, a tecla à esquerda do 1 trava a mira no mouse. O botão direito usa a mira da arma. Comece pelo treinamento.</li>
      </ol>

      <h2>A tecla caiu fora do botão?</h2>
      <p>É comum. Os controles prontos seguem a posição padrão dos botões do jogo, e cada celular tem uma tela diferente. As duas correções ficam no botão flutuante do Nexus QG, com o jogo aberto.</p>
      <ul>
        <li><strong>Você não mudou os botões do jogo:</strong> use Ajustar à tela. Você arrasta dois alvos, um no direcional e um no botão de atirar, e o resto se encaixa.</li>
        <li><strong>Você usa HUD personalizada:</strong> abra o editor de HUD do jogo e use Mapear a tela. O app pede um botão por vez e você toca em cada um.</li>
      </ul>
      <p>No Mapear a tela, as teclas são estas. Nem todo jogo tem todos os botões; o que não existir você pula.</p>
      <table>
        <thead><tr><th scope="col">Tecla</th><th scope="col">Ação</th></tr></thead>
        <tbody>
          <tr><td>W A S D</td><td>Andar</td></tr>
          <tr><td>Clique esquerdo</td><td>Atirar</td></tr>
          <tr><td>Clique direito</td><td>Mirar</td></tr>
          <tr><td>Espaço</td><td>Pular</td></tr>
          <tr><td>C e Z</td><td>Agachar e deitar</td></tr>
          <tr><td>R</td><td>Recarregar</td></tr>
          <tr><td>1, 2 e 3</td><td>Armas</td></tr>
          <tr><td>F</td><td>Interagir ou pegar</td></tr>
          <tr><td>G</td><td>Granada ou parede de gel</td></tr>
          <tr><td>H</td><td>Kit médico ou cura</td></tr>
          <tr><td>Tab e M</td><td>Mochila e mapa</td></tr>
        </tbody>
      </table>

      <h2>Com fio ou Bluetooth?</h2>
      <p>Os dois funcionam. O com fio não precisa parear nem carregar, mas ocupa a entrada do celular. O Bluetooth deixa a entrada livre para o carregador, mas depende de bateria. Se a partida for longa e você tiver um hub, escolha um que também aceite o carregador.</p>
    </>
  ),

  "/blog/ativar-depuracao-sem-fio": (
    <>
      <p>A Depuração sem fio é uma opção do Android 11 ou mais novo que fica escondida nas Opções do desenvolvedor. É ela que permite <a href="/blog/teclado-e-mouse-no-celular-sem-root">usar teclado e mouse no celular sem root</a>, com o mapeador ativado direto no aparelho. Em alguns aparelhos o nome é Depuração por Wi-Fi.</p>

      <h2>1. Libere as Opções do desenvolvedor</h2>
      <p>Encontre o número da versão e toque nele 7 vezes seguidas. O celular pode pedir a senha da tela e depois avisa que deu certo.</p>
      <table>
        <thead><tr><th scope="col">Aparelho</th><th scope="col">Onde tocar 7 vezes</th></tr></thead>
        <tbody>
          <tr><td>Samsung Galaxy</td><td>Configurações, Sobre o telefone, Informações do software, Número da versão</td></tr>
          <tr><td>Xiaomi, Redmi e POCO</td><td>Configurações, Sobre o telefone, Versão do SO ou Versão da MIUI</td></tr>
          <tr><td>Google Pixel</td><td>Configurações, Sobre o dispositivo, Número da versão</td></tr>
        </tbody>
      </table>
      <p>Os nomes mudam um pouco de uma versão para outra. Se não achar, procure por “versão” na busca das Configurações.</p>

      <h2>2. Ligue a Depuração sem fio</h2>
      <ol>
        <li>Conecte o celular ao Wi-Fi. Sem Wi-Fi a opção não liga.</li>
        <li>Abra as Opções do desenvolvedor. No Samsung, elas ficam no fim das Configurações. No Xiaomi, em Configurações adicionais. No Pixel, em Sistema.</li>
        <li>Ligue a Depuração sem fio e confirme a rede. Em casa, você pode marcar para sempre permitir nessa rede.</li>
      </ol>

      <h2>3. Pareie com o aplicativo</h2>
      <p>O pareamento é feito só na primeira vez. No Nexus QG Mobile:</p>
      <ol>
        <li>Na tela Ativar sem root, toque em Parear e permita as notificações. É nelas que você digita o código.</li>
        <li>Volte às Opções do desenvolvedor e toque no nome Depuração sem fio, não na chave ao lado. Uma nova tela se abre.</li>
        <li>Toque em Parear dispositivo com código. Aparecem 6 números.</li>
        <li>Sem fechar essa janela, puxe a barra de notificações e digite os 6 números na notificação do Nexus QG.</li>
        <li>Volte ao app e toque em Ativar.</li>
      </ol>
      <p>Reiniciou o celular? Confira se a Depuração sem fio continua ligada e toque em Ativar de novo. Não precisa parear outra vez.</p>

      <h2>No Xiaomi falta mais uma opção</h2>
      <p>Em Xiaomi, Redmi e POCO, ligue também a Depuração USB (configurações de segurança), nas mesmas Opções do desenvolvedor. O celular mostra alguns avisos com contagem antes de aceitar. Sem ela, o app ativa, mas o Android recusa os toques e nada acontece no jogo.</p>

      <h2>Não funcionou?</h2>
      <ul>
        <li><strong>“Não achei a Depuração sem fio”:</strong> confira se o Wi-Fi está conectado e se a opção não desligou sozinha.</li>
        <li><strong>“Ainda não está pareado”:</strong> refaça o passo 3.</li>
        <li><strong>O código não foi aceito:</strong> ele muda cada vez que você abre a janela. Use o que está na tela agora.</li>
        <li><strong>A notificação não apareceu:</strong> permita as notificações do Nexus QG nas configurações do Android e toque em Parear de novo.</li>
        <li><strong>Ativou, mas as teclas não respondem:</strong> veja <a href="/blog/teclado-ou-mouse-nao-funciona-no-celular">o que conferir no teclado e no mouse</a>.</li>
      </ul>

      <h2>É seguro deixar ligada?</h2>
      <p>Quem está pareado consegue controlar boa parte do aparelho, então vale ter cuidado:</p>
      <ul>
        <li>Pareie só com aplicativos em que você confia.</li>
        <li>Não passe o código de 6 números para ninguém.</li>
        <li>Não ligue em Wi-Fi público.</li>
        <li>Desligue quando terminar de jogar. Alguns aplicativos de banco reclamam quando ela está ligada.</li>
      </ul>
      <p>Para desfazer um pareamento, abra a Depuração sem fio, toque no nome em Dispositivos pareados e escolha Esquecer.</p>
      <p className="source">Fonte dos caminhos do Android: <a href="https://developer.android.com/studio/debug/dev-options?hl=pt-br" target="_blank" rel="noopener">documentação oficial do Google</a>.</p>
    </>
  ),

  "/blog/teclado-ou-mouse-nao-funciona-no-celular": (
    <>
      <p>Antes de trocar de cabo ou de celular, descubra onde está o problema. Abra um aplicativo de notas, digite alguma coisa e mexa o mouse.</p>
      <ul>
        <li><strong>Não digita e a seta não aparece:</strong> o problema está na ligação com o celular. Siga a parte do cabo ou a do Bluetooth.</li>
        <li><strong>Digita e a seta aparece:</strong> o celular está certo. Pule para a parte do jogo.</li>
      </ul>

      <h2>Teclado ou mouse com fio</h2>
      <ol>
        <li><strong>Teste sem o hub.</strong> Ligue só o mouse, direto no adaptador. Se funcionar, o problema é o hub.</li>
        <li><strong>Teste o adaptador com um pen drive.</strong> Se o celular também não reconhecer o pen drive, troque o adaptador. Ele precisa ser OTG: alguns só carregam.</li>
        <li><strong>Teste o teclado e o mouse em um computador.</strong> Assim você descarta defeito neles.</li>
        <li><strong>Procure por “OTG” nas Configurações.</strong> Alguns celulares, como os da realme, têm uma chave Conexão OTG que precisa estar ligada.</li>
        <li><strong>Pense na energia.</strong> Teclado com luzes e mouse juntos podem pedir mais do que o celular entrega. Apague as luzes ou use um hub que receba o carregador.</li>
      </ol>

      <h2>Teclado ou mouse Bluetooth</h2>
      <ol>
        <li>Confira a bateria ou as pilhas.</li>
        <li>Veja se ele não se conectou sozinho a outro aparelho, como o computador. Desligue o Bluetooth do outro e tente de novo.</li>
        <li>Nas Configurações do Bluetooth, esqueça o dispositivo, coloque-o em modo de pareamento e conecte outra vez.</li>
        <li>Alguns teclados têm uma chave ou um atalho de modo. Escolha PC ou Android.</li>
      </ol>

      <h2>Funciona no celular, mas não no jogo</h2>
      <p>Isso é esperado: a maioria dos jogos de celular só entende toque na tela. Você precisa de um mapeador ativo, que transforma as teclas em toques. Veja <a href="/blog/teclado-e-mouse-no-celular-sem-root">como jogar com teclado e mouse sem root</a>.</p>
      <p>Se você já usa o Nexus QG Mobile, abra a aba Testar:</p>
      <ul>
        <li><strong>As teclas não acendem:</strong> desligue e ligue a ativação de novo.</li>
        <li><strong>As teclas acendem, mas o Testar o toque falha:</strong> em Xiaomi, Redmi e POCO, ligue a <a href="/blog/ativar-depuracao-sem-fio">Depuração USB (configurações de segurança)</a> e ative de novo. Em qualquer celular, feche janelas flutuantes que estejam por cima.</li>
        <li><strong>Tudo passa no teste, mas o botão errado é apertado:</strong> as teclas estão fora do lugar. No jogo, toque no botão flutuante do Nexus QG e use Ajustar à tela ou Mapear a tela.</li>
      </ul>

      <h2>A mira trava ou o boneco para de andar</h2>
      <p>Mouses de jogo mandam muitos movimentos por segundo, e alguns celulares não acompanham. No menu do app, abra Ajustes e abaixe a Taxa do mouse aos poucos, até ficar liso. Se o seu mouse tiver ajuste de Hz, você também pode baixar nele.</p>
      <p className="source">Fonte sobre a Conexão OTG: <a href="https://www.realme.com/in/support/kw/doc/2107554" target="_blank" rel="noopener">suporte da realme, em inglês</a>.</p>
    </>
  ),
};
