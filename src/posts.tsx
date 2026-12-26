import type { ReactNode } from "react";

// Corpo de cada texto do blog. Título, descrição e datas ficam em src/lib/seo-data.json, na rota de mesmo nome.
// Só entra aqui o que o app faz ou o que a documentação do Android confirma. Nada de promessa sobre banimento.
export const posts: Record<string, ReactNode> = {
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
      <p>A Depuração sem fio é uma opção do Android 11 ou mais novo que fica escondida nas Opções do desenvolvedor. É ela que permite ativar um mapeador de teclado e mouse sem root, direto no celular. Em alguns aparelhos o nome é Depuração por Wi-Fi.</p>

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
