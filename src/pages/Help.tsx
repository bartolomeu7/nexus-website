import type { ReactNode } from "react";
import { Page } from "@/components/Page";

// Nomes iguais aos do app em português. Mudou um botão no app, muda aqui também.
const topics: { id: string; title: string; body: ReactNode }[] = [
  {
    id: "comecar",
    title: "Começar a jogar",
    body: (
      <ol>
        <li>Ligue o teclado e o mouse no celular, por cabo, adaptador ou Bluetooth.</li>
        <li>Abra o Nexus QG e entre na sua conta.</li>
        <li>Faça a ativação. Depois de reiniciar o celular, é preciso ativar de novo.</li>
        <li>Na aba <strong>Jogos</strong>, toque em <strong>Adicionar jogo</strong> e escolha o seu.</li>
        <li>Toque em <strong>Jogar</strong>. As teclas passam a tocar na tela.</li>
      </ol>
    ),
  },
  {
    id: "ativacao",
    title: "Ativar sem root",
    body: (
      <>
        <p>No Android 11 ou mais novo, a ativação é feita no próprio celular. O app confere cada passo e mostra só o que falta.</p>
        <ol>
          <li>Ligue as <strong>Opções do desenvolvedor</strong>: em Sobre o telefone, toque 7 vezes no Número da versão.</li>
          <li>Conecte o celular ao Wi-Fi.</li>
          <li>Ligue a <strong>Depuração sem fio</strong>.</li>
          <li>Só na primeira vez: toque em <strong>Parear</strong> e digite o código de 6 números na notificação do Nexus QG.</li>
          <li>Toque em <strong>Ativar</strong>.</li>
        </ol>
        <p>Em celulares Xiaomi, Redmi e POCO, ligue também a <strong>Depuração USB (configurações de segurança)</strong>. Sem ela, o toque não funciona.</p>
        <p>Precisa do caminho em cada marca? Veja <a href="/blog/ativar-depuracao-sem-fio">como ativar a Depuração sem fio</a>.</p>
      </>
    ),
  },
  {
    id: "conexao",
    title: "Teclado e mouse",
    body: (
      <>
        <p>Abra a aba <strong>Testar</strong> e aperte uma tecla. Ela mostra na hora cada tecla e cada movimento que o app recebe.</p>
        <p>Se nada aparecer:</p>
        <ul>
          <li>confira o cabo, o adaptador ou o pareamento Bluetooth;</li>
          <li>use um hub USB com suporte a OTG;</li>
          <li>desligue e ligue a ativação;</li>
          <li>se o teclado tiver chave de modo, escolha PC ou Android.</li>
        </ul>
        <p>Na mesma aba, <strong>Testar o toque</strong> confirma se o Android aceita os toques do app. Mais testes em <a href="/blog/teclado-ou-mouse-nao-funciona-no-celular">teclado ou mouse não funciona</a>.</p>
      </>
    ),
  },
  {
    id: "editor",
    title: "Montar e editar os controles",
    body: (
      <>
        <p>Cada tecla do editor é um ponto da tela do jogo. Com o jogo aberto, aperte <strong>Ctrl + E</strong> ou toque no botão flutuante e em <strong>Editar</strong>.</p>
        <ol>
          <li>Toque no controle que você quer na lista à esquerda. Alguns ficam em <strong>Mais</strong>.</li>
          <li>Arraste o controle para cima do botão do jogo.</li>
          <li>Para trocar a tecla, toque nela e aperte a nova no teclado. Para apagar, toque no X.</li>
          <li>Toque em <strong>Salvar</strong>.</li>
        </ol>
        <table>
          <thead><tr><th>Controle</th><th>Para que serve</th></tr></thead>
          <tbody>
            <tr><td>Adicionar Tecla</td><td>Uma tecla do teclado toca em um ponto da tela.</td></tr>
            <tr><td>D-Pad</td><td>O direcional do jogo: anda com W, A, S e D.</td></tr>
            <tr><td>Mira</td><td>O mouse move a câmera a partir deste ponto.</td></tr>
            <tr><td>Clique Esquerdo, em Mais</td><td>O botão esquerdo do mouse atira neste ponto.</td></tr>
            <tr><td>Clique direito, em Mais</td><td>O botão direito do mouse toca neste ponto, como a mira da arma.</td></tr>
            <tr><td>Tecla de Deslize</td><td>Uma tecla faz o dedo deslizar de um ponto ao outro.</td></tr>
            <tr><td>Macro</td><td>Uma tecla dispara vários toques. <a href="#macros">Veja como criar</a>.</td></tr>
            <tr><td>Veículo</td><td>Abre a página com as teclas de carro, moto e helicóptero. <a href="#veiculo">Veja como usar</a>.</td></tr>
            <tr><td>Free Fire, só nesse jogo</td><td>Gelo, kit, granada, olhar livre e outros. <a href="#free-fire">Veja como usar</a>.</td></tr>
            <tr><td>Segurar e escolher, em Mais</td><td>Abre a roda de granadas e escolhe com o mouse. <a href="#granadas">Veja como usar</a>.</td></tr>
            <tr><td>Tecla Shift, em Mais</td><td>Duas teclas dividem um dedo só, que desliza de um ponto ao outro quando você troca de tecla.</td></tr>
            <tr><td>Câmera, em Mais</td><td>Uma letra do teclado passa o mouse para outro ponto da tela, para olhar em volta.</td></tr>
            <tr><td>Movimento do Mouse, em Mais</td><td>O clique direito liga, e o boneco anda na direção da seta do mouse.</td></tr>
            <tr><td>Redefinir, em Mais</td><td>Volta os controles para como estavam quando você abriu o editor.</td></tr>
            <tr><td>Compartilhar, em Mais</td><td>Mostra o código da HUD para copiar ou colar.</td></tr>
          </tbody>
        </table>
        <p>Para mudar o tamanho, puxe a setinha no canto da tecla. Ao salvar, o app lembra você de conferir as teclas repetidas.</p>
        <p><strong>Mochila e mapa:</strong> segure o dedo na tecla até abrir <strong>Opções da tecla</strong> e marque <strong>Soltar o mouse quando eu apertar esta tecla</strong>. Apertar de novo prende o mouse.</p>
      </>
    ),
  },
  {
    id: "free-fire",
    title: "Free Fire",
    body: (
      <>
        <p>Com o Free Fire ou o Free Fire MAX aberto, o editor mostra o botão <strong>Free Fire</strong> na lista à esquerda. Precisa da versão 2.7.</p>
        <h3>Antes, ajuste o jogo</h3>
        <p>No Free Fire, abra Configurações e depois Controles:</p>
        <ul>
          <li><strong>Controle esquerdo:</strong> escolha Fixo.</li>
          <li><strong>Direção:</strong> escolha Dirigir com uma mão.</li>
          <li><strong>Espaço de arremessáveis:</strong> escolha Duplo, para o gelo e a granada ficarem separados.</li>
        </ul>
        <p>Na HUD do jogo, leve o botão de correr para a direita, longe do direcional. O editor guarda essa lista em <strong>Dicas</strong>.</p>
        <h3>Colocar um controle</h3>
        <ol>
          <li>Com o jogo aberto, toque no botão flutuante e em <strong>Editar</strong>.</li>
          <li>Toque em <strong>Free Fire</strong> e escolha o controle.</li>
          <li>Arraste ele para cima do botão do jogo. Para trocar a tecla, toque nele e aperte a nova no teclado.</li>
          <li>Toque em <strong>Salvar</strong>.</li>
        </ol>
        <table>
          <thead><tr><th>Controle</th><th>Tecla inicial</th><th>Onde colocar</th></tr></thead>
          <tbody>
            <tr><td>Gelo</td><td>Q</td><td>No botão do gelo</td></tr>
            <tr><td>Kit</td><td>4</td><td>No botão do kit</td></tr>
            <tr><td>Granada</td><td>5</td><td>No botão de granada</td></tr>
            <tr><td>Pegar itens</td><td>B</td><td>Nas linhas da lista de itens</td></tr>
            <tr><td>Olhar livre</td><td>T</td><td>No botão do olho</td></tr>
            <tr><td>Compra rápida</td><td>V</td><td>No botão de comprar da loja</td></tr>
            <tr><td>Recentralizar a mira</td><td>X</td><td>Em um canto vazio</td></tr>
          </tbody>
        </table>
        <h3>Gelo</h3>
        <p>Aperte a tecla para pegar o gelo. Ao adicionar o controle, o app pergunta o que mais ela faz. Marque o que quiser, e aparece um botão para cada ação:</p>
        <ul>
          <li><strong>Agachar ao apertar:</strong> ponha o botão em cima do agachar do jogo.</li>
          <li><strong>Jogar o gelo ao soltar:</strong> ponha no botão de atirar. O da esquerda é melhor, porque não atrapalha o mouse.</li>
          <li><strong>Voltar para a arma depois:</strong> ponha na arma que você usa.</li>
        </ul>
        <p>Se trocar a tecla, use a mesma em todos. Se o jogo mostrar "localização inválida", aumente o <strong>Tempo do gelo</strong> em <strong>Ajustes</strong>.</p>
        <h3>Kit</h3>
        <p>Segure a tecla até a roda abrir, leve o mouse até o kit ou o inalador e solte. Enquanto você segura, a câmera para, porque o mouse está escolhendo na roda.</p>
        <h3>Granada</h3>
        <p>Funciona como o kit: segure, escolha com o mouse e solte. Para o gelo não ficar na mesma roda, deixe o <strong>Espaço de arremessáveis</strong> do jogo em Duplo.</p>
        <h3>Pegar itens</h3>
        <p>São três botões na mesma tecla. Arraste cada um para uma linha da lista que aparece perto dos itens no chão. Um aperto toca nas três. A rodinha do mouse também serve de tecla.</p>
        <h3>Olhar livre</h3>
        <p>Segure a tecla e mova o mouse para olhar em volta sem virar o personagem. Solte para voltar à mira.</p>
        <h3>Compra rápida</h3>
        <p>Abra a loja, solte o mouse, pare a seta em cima do item e aperte a tecla. O app escolhe o item e toca em comprar.</p>
        <h3>Recentralizar a mira</h3>
        <p>Aperte quando a mira travar ou puxar para o lado. O app solta o toque da mira e encosta de novo. Esta tecla não toca em nenhum botão do jogo.</p>
        <h3>Toque rápido</h3>
        <p>A tecla dá um toque curto, mesmo se você continuar segurando. Vem desligado.</p>
        <ul>
          <li><strong>Em uma tecla:</strong> segure o dedo nela até abrir <strong>Opções da tecla</strong> e marque <strong>Toque rápido</strong>.</li>
          <li><strong>Em todas:</strong> toque em <strong>Free Fire</strong>, em <strong>Toque rápido em todas</strong> e em <strong>Ligar</strong>. No mesmo lugar, <strong>Desligar</strong> volta atrás.</li>
        </ul>
        <p>Não use para atirar nem no que precisa ficar apertado. A tecla em cima do botão de atirar já fica de fora.</p>
        <h3>Ajustes: sensibilidade ao atirar</h3>
        <p>Toque em <strong>Free Fire</strong> e em <strong>Ajustes</strong>. Marque <strong>Usar outra sensibilidade ao atirar</strong> e digite um valor para os lados e outro para a altura, de 0,01 a 5. Eles só valem com o tiro do mouse apertado. Se a mira treme ou puxa para o lado, comece com os lados bem baixos e suba aos poucos.</p>
        <h3>Ajustes: mirar segurando</h3>
        <p>Marque <strong>Mirar só enquanto seguro o botão direito</strong> se, no seu jogo, a mira abre com um toque e fecha com outro. Precisa do <strong>Clique direito</strong>, que fica em <strong>Mais</strong>, em cima do botão de mirar.</p>
        <h3>Ajustes: roda e tempo do gelo</h3>
        <ul>
          <li><strong>Velocidade da roda do kit e da granada:</strong> muda só a seta na roda, sem mexer na mira.</li>
          <li><strong>Tempo do gelo:</strong> a espera entre pegar e jogar. Só vale com <strong>Jogar o gelo ao soltar</strong>.</li>
        </ul>
        <h3>Carro no Free Fire</h3>
        <p>A página <strong>Veículo</strong> começa vazia nesse jogo. Toque em cada botão da lista e arraste para o lugar dele. Além de Entrar, Sair, Trocar lugar, Acelerar, Freio e Buzina, há o <strong>Nitro</strong>, na tecla E. Subir e Descer não aparecem.</p>
      </>
    ),
  },
  {
    id: "tecla-repetida",
    title: "Uma tecla para vários botões",
    body: (
      <>
        <p>A mesma tecla pode ficar em vários botões. Sem ajuste nenhum, ela toca em todos ao mesmo tempo. Isso serve quando só um deles aparece por vez na tela do jogo, como entrar e sair do carro.</p>
        <p>Se os botões aparecem juntos, separe pelo tempo: toque na engrenagem em cima da tecla e escolha o <strong>Tempo segurando a tecla</strong>.</p>
        <p>Exemplo com o F: um aperto rápido abre a porta, e segurar por meio segundo pega o item. Deixe um tempo diferente em cada botão. Com o mesmo tempo, os dois tocam juntos.</p>
        <p>O aperto rápido só toca quando você solta a tecla.</p>
      </>
    ),
  },
  {
    id: "macros",
    title: "Criar um macro",
    body: (
      <>
        <p>No editor, abra <strong>Macro</strong> e escolha um jeito de criar:</p>
        <ul>
          <li><strong>Gravar gesto:</strong> faça os toques na tela e o app repete igual.</li>
          <li><strong>Posicionar toques:</strong> marque cada ponto na tela e diga quanto tempo esperar entre eles.</li>
        </ul>
        <p>Dê um nome ao macro, escolha a tecla e como ele dispara: uma vez, várias vezes, enquanto você segura ou ligando e desligando.</p>
        <p>O app não traz macros prontos. Se a tecla já estiver em um botão, ele avisa, porque os dois tocariam juntos.</p>
      </>
    ),
  },
  {
    id: "veiculo",
    title: "Carro, moto e helicóptero",
    body: (
      <>
        <p>Desde a versão 2.6.1, a HUD não troca mais quando você entra no veículo. As teclas de dirigir funcionam junto com as de combate, e o direcional do personagem também dirige.</p>
        <h3>Montar, uma vez só</h3>
        <ol>
          <li>Com o jogo aberto, toque no botão flutuante e em <strong>Editar</strong>.</li>
          <li>Toque em <strong>Veículo</strong>. Entrar, Sair e Trocar lugar já vêm na tela. No Free Fire, <a href="#free-fire">escolha na lista</a>.</li>
          <li>Arraste cada um para cima do botão do jogo. Para trocar a tecla, toque no botão e aperte a nova no teclado.</li>
          <li>Se quiser mais botões, toque neles na lista à esquerda e arraste também.</li>
          <li>Toque em <strong>Salvar</strong>. Para voltar às teclas de combate no editor, toque em <strong>Combate</strong>.</li>
        </ol>
        <table>
          <thead><tr><th>Botão</th><th>Tecla inicial</th></tr></thead>
          <tbody>
            <tr><td>Entrar e Sair</td><td>F</td></tr>
            <tr><td>Trocar lugar</td><td>Alt esquerdo</td></tr>
            <tr><td>Direção</td><td>A mesma do personagem</td></tr>
            <tr><td>Acelerar, se você adicionar</td><td>Shift</td></tr>
            <tr><td>Freio, se você adicionar</td><td>Espaço</td></tr>
            <tr><td>Buzina, se você adicionar</td><td>G</td></tr>
            <tr><td>Subir e Descer, se você adicionar</td><td>E e Q</td></tr>
          </tbody>
        </table>
        <p>Você pode trocar todas e usar a mesma tecla em vários botões. O F, por exemplo, pode entrar, sair e abrir porta. <a href="#tecla-repetida">Veja como funciona</a>.</p>
        <h3>Já usava a HUD de veículo</h3>
        <p>Seus botões e teclas continuam como você deixou, e passam a funcionar junto com o combate. Abra o editor e toque em <strong>Salvar</strong> para o app conferir se algum ficou em cima de um botão de combate.</p>
        <h3>O freio ou o acelerador não toca</h3>
        <p>O botão está em cima de um botão de combate de outra tecla. O app não toca nele de propósito: a pé, frear poderia atirar. Ao salvar, ele diz quais ficaram assim.</p>
        <p>Para resolver, mude o botão de lugar na HUD do próprio jogo e leve a tecla para o lugar novo, em <strong>Veículo</strong>.</p>
        <h3>A câmera fica presa ao entrar</h3>
        <p>As teclas de Entrar, Sair e Trocar lugar da página <strong>Veículo</strong> já soltam a câmera sozinhas. Se você entra com uma tecla da HUD de combate:</p>
        <ol>
          <li>No editor, segure o dedo nessa tecla até abrir <strong>Opções da tecla</strong>.</li>
          <li>Marque <strong>Esta tecla entra no carro ou na moto</strong> e toque em <strong>OK</strong>.</li>
          <li>Confira se aparece <strong>Entra no carro</strong> embaixo da tecla e toque em <strong>Salvar</strong>.</li>
        </ol>
      </>
    ),
  },
  {
    id: "granadas",
    title: "Roda de granadas",
    body: (
      <>
        <p>Alguns jogos abrem uma roda quando você segura o botão da granada. Com <strong>Segurar e escolher</strong>, você abre essa roda pelo teclado e escolhe com o mouse. Precisa da versão 2.6.</p>
        <p>No Free Fire, use os controles <a href="#free-fire">Kit e Granada</a>, que ficam no lugar deste desde a versão 2.7.</p>
        <h3>Montar, uma vez só</h3>
        <ol>
          <li>Entre no treinamento, com o botão da granada na tela.</li>
          <li>Toque no botão flutuante e em <strong>Editar</strong>.</li>
          <li>Se já houver uma tecla em cima da granada, apague no X dela.</li>
          <li>Toque em <strong>Mais</strong> e em <strong>Segurar e escolher</strong>. Aparece um botão com a tecla 4.</li>
          <li>Arraste o botão para cima da granada do jogo. Para trocar a tecla, toque nele e aperte a nova no teclado.</li>
          <li>Toque em <strong>Salvar</strong>.</li>
        </ol>
        <h3>Usar na partida</h3>
        <ol>
          <li>Com o mouse preso na mira, segure a tecla até a roda abrir.</li>
          <li>Sem soltar, leve o mouse até a granada.</li>
          <li>Solte a tecla para escolher.</li>
        </ol>
        <p>Um aperto rápido continua sendo um toque normal no botão. Enquanto você segura, a câmera para, porque o mouse está escolhendo na roda.</p>
        <p>Se o app avisar que a tecla já está em outro botão ou macro, troque uma das duas. As duas juntas podem impedir a roda de abrir.</p>
      </>
    ),
  },
  {
    id: "encaixar",
    title: "Encaixar a HUD na sua tela",
    body: (
      <ul>
        <li><strong>Ajustar à minha tela:</strong> arraste 2 alvos sobre o direcional e o botão de atirar. O resto se encaixa sozinho.</li>
        <li><strong>Mapear a tela:</strong> toque nos botões do jogo, um por um. Serve para quem mudou a HUD do Free Fire, PUBG ou Call of Duty.</li>
        <li><strong>Espalhar os botões:</strong> cria uma cópia com mais espaço. Depois, mova os botões do próprio jogo para os mesmos lugares.</li>
      </ul>
    ),
  },
  {
    id: "mira",
    title: "Mira e mouse",
    body: (
      <>
        <p>Dentro da partida, aperte a tecla à esquerda do número 1 (<strong>~</strong>) para prender o mouse na mira. Aperte de novo para soltar. Nos Ajustes dá para usar o clique direito no lugar dela.</p>
        <ul>
          <li><strong>Mira rápida ou lenta demais:</strong> abra o jogo na aba Jogos e mude a <strong>Sensibilidade da mira</strong>.</li>
          <li><strong>Mira ou boneco travando:</strong> abaixe a <strong>Taxa do mouse</strong> nos Ajustes. Ela vai de 50 a 1000 Hz.</li>
          <li><strong>Mira esbarrando em outro botão:</strong> limite a <strong>Área do mouse</strong>.</li>
          <li><strong>Movimentos pequenos se perdendo:</strong> desligue o <strong>Toque natural do mouse</strong>.</li>
        </ul>
      </>
    ),
  },
  {
    id: "atalhos",
    title: "Atalhos do teclado",
    body: (
      <>
        <table>
          <thead><tr><th>Atalho</th><th>O que faz</th></tr></thead>
          <tbody>
            <tr><td>Ctrl + E</td><td>Abre o editor</td></tr>
            <tr><td>Ctrl + P</td><td>Pausa ou retoma o mapeador</td></tr>
            <tr><td>Ctrl + S</td><td>Muda de perfil</td></tr>
            <tr><td>Ctrl + H</td><td>Mostra ou esconde o botão flutuante</td></tr>
            <tr><td>Ctrl + End</td><td>Solta ou prende o mouse</td></tr>
            <tr><td>Ctrl + Delete</td><td>Encerra o mapeador</td></tr>
          </tbody>
        </table>
        <p>Você troca qualquer um deles em <strong>Perfil</strong>, <strong>Ajustes</strong>.</p>
      </>
    ),
  },
  {
    id: "perfis",
    title: "Mais de uma HUD por jogo",
    body: (
      <>
        <p>Cada HUD é um perfil. Ao abrir um jogo, o app escolhe sozinho o perfil dele. Se preferir escolher na mão, ligue <strong>Desabilitar perfil automático</strong> nos Ajustes, em Avançado.</p>
        <p>Em <strong>HUD e Sense</strong> (no Perfil ou na barra de baixo, conforme a versão do app) há perfis e sensibilidades prontos. Os de teclado e mouse entram com um toque em <strong>Adicionar</strong>. Os outros você copia e usa dentro do próprio jogo.</p>
      </>
    ),
  },
  {
    id: "compartilhar",
    title: "Compartilhar a HUD com um amigo",
    body: (
      <>
        <ol>
          <li>Na aba <strong>Jogos</strong>, abra o jogo e toque em <strong>Compartilhar HUD com um amigo</strong>.</li>
          <li>Envie o código para ele. O código leva a HUD, os macros e a HUD de veículo.</li>
          <li>Seu amigo abre o mesmo jogo no app dele, toca em <strong>Usar HUD de um amigo</strong> e digita ou cola o código.</li>
        </ol>
        <p>A HUD se adapta à tela de quem recebe. É uma cópia: o que um mudar depois não muda a do outro.</p>
      </>
    ),
  },
  {
    id: "conta-hud",
    title: "HUD salva na conta",
    body: (
      <>
        <p>As HUDs e os macros que você monta ficam salvos na sua conta. Trocou de celular ou reinstalou? Entre com a mesma conta e espere eles voltarem.</p>
        <p>Com internet, isso acontece sozinho. Quando a cópia está em dia, a tela do jogo mostra <strong>salva na sua conta</strong>.</p>
      </>
    ),
  },
  {
    id: "plano",
    title: "Conta e plano",
    body: (
      <>
        <p>Os primeiros 15 dias são grátis, para a primeira conta usada em cada aparelho. A situação do seu acesso e as opções para assinar ficam no <strong>Perfil</strong>, em <strong>Virar Pro</strong> ou <strong>Plano</strong>, conforme a versão do app. Também dá para <a href="/comprar">comprar pelo site</a>, por Pix, com a mesma conta que você usa no aplicativo. Os dias que faltam são somados.</p>
        <p>O acesso vale para um aparelho por vez. A troca é liberada 1 vez a cada 30 dias, no app ou em <a href="/conta">Minha conta</a>.</p>
      </>
    ),
  },
  {
    id: "excluir",
    title: "Excluir a conta",
    body: (
      <>
        <p>Antes, exclua no aplicativo as HUDs e os macros que você não quer deixar guardados. Depois, entre na conta aqui no site, toque na sua foto e abra <strong>Gerenciar conta</strong>, <strong>Segurança</strong>, <strong>Excluir conta</strong>.</p>
        <p>Não dá para desfazer, e o acesso ao plano acaba na hora. Veja o que continua guardado na <a href="/privacy">Política de Privacidade</a>.</p>
      </>
    ),
  },
  {
    id: "seguranca",
    title: "Risco de punição",
    body: (
      <p>Cada jogo tem as próprias regras e pode punir o uso de teclado, mouse ou mapeador. Leia as regras antes, principalmente em ranqueada e campeonato. No app, <strong>Jogar com segurança</strong> reúne os cuidados.</p>
    ),
  },
  {
    id: "novidades",
    title: "O que há de novo",
    body: (
      <>
        <h3>Versão 2.7</h3>
        <ul>
          <li><a href="#free-fire">Controles do Free Fire</a>: gelo, kit, granada, pegar itens, olhar livre, compra rápida e recentralizar a mira.</li>
          <li>Outra sensibilidade ao atirar, mirar segurando e velocidade da roda, em Ajustes do Free Fire.</li>
          <li>Toque rápido, em uma tecla ou em todas, no Free Fire.</li>
          <li>Nitro nas teclas de veículo do Free Fire.</li>
          <li>Nada muda no Call of Duty e no PUBG.</li>
        </ul>
        <h3>Versão 2.6.1</h3>
        <ul>
          <li><a href="#veiculo">Veículo sem troca de HUD</a>: as teclas de dirigir funcionam junto com as de combate.</li>
          <li><a href="#tecla-repetida">A mesma tecla em vários botões</a>, como o F para entrar, sair e abrir porta.</li>
          <li>O atalho F9 saiu, porque não há mais troca de HUD.</li>
        </ul>
        <h3>Versão 2.6</h3>
        <ul>
          <li><a href="#granadas">Segurar e escolher</a>, para usar a roda de granadas com o mouse.</li>
          <li><a href="#veiculo">Ajuste na câmera</a>, para não ficar presa ao entrar no carro ou na moto.</li>
          <li>Ajuste no direcional, para W + D e as outras diagonais não travarem a pé.</li>
        </ul>
        <h3>Versão 2.5</h3>
        <ul>
          <li><a href="#conta-hud">HUDs e macros salvos na sua conta</a>.</li>
          <li><a href="#compartilhar">Código curto para passar a HUD a um amigo</a>, com macros e veículo.</li>
          <li><a href="#macros">Macros com nome</a>, criados por gesto ou posicionando os toques.</li>
          <li><a href="#tecla-repetida">A mesma tecla em dois botões</a>, separados pelo tempo que você segura.</li>
          <li><a href="#veiculo">Teclas de veículo</a>, em uma página só para elas.</li>
          <li>Aviso para revisar teclas repetidas ao salvar.</li>
        </ul>
      </>
    ),
  },
];

export default function Help() {
  return (
    <Page title="Ajuda" lead="Como ativar, ligar o teclado e o mouse, montar seus controles, configurar o Free Fire, dirigir e criar macros.">
      <article className="post">
        <nav aria-label="Assuntos">
          <ul>
            {topics.map((t) => <li key={t.id}><a href={`#${t.id}`}>{t.title}</a></li>)}
          </ul>
        </nav>
        {topics.map((t) => (
          <section key={t.id}>
            <h2 id={t.id} style={{ scrollMarginTop: 90 }}>{t.title}</h2>
            {t.body}
          </section>
        ))}
      </article>
    </Page>
  );
}
