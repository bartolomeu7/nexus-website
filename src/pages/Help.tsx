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
        <p>Cada tecla do editor é um ponto da tela do jogo. Abra o editor com <strong>Ctrl + E</strong> ou pelo botão flutuante, em <strong>Editar controles</strong>.</p>
        <table>
          <thead><tr><th>Controle</th><th>Para que serve</th></tr></thead>
          <tbody>
            <tr><td>Adicionar Tecla</td><td>Uma tecla do teclado toca em um ponto da tela.</td></tr>
            <tr><td>D-Pad</td><td>O direcional do jogo: anda com W, A, S e D.</td></tr>
            <tr><td>Mira</td><td>O mouse move a câmera a partir deste ponto.</td></tr>
            <tr><td>Clique Esquerdo</td><td>O botão esquerdo do mouse atira neste ponto.</td></tr>
            <tr><td>Clique direito</td><td>O botão direito do mouse toca neste ponto, como a mira da arma.</td></tr>
            <tr><td>Tecla de Deslize</td><td>Uma tecla faz o dedo deslizar de um ponto ao outro.</td></tr>
            <tr><td>Macro</td><td>Uma tecla dispara vários toques. <a href="#macros">Veja como criar</a>.</td></tr>
            <tr><td>Veículo</td><td>Abre a HUD usada só para dirigir. <a href="#veiculo">Veja como usar</a>.</td></tr>
          </tbody>
        </table>
        <p>Arraste para mudar o lugar. Para mudar o tamanho, puxe a setinha no canto da tecla. No fim, toque em <strong>Salvar</strong>. O app lembra você de revisar se alguma tecla ficou em dois lugares.</p>
        <p><strong>Mochila e mapa:</strong> nas opções da tecla, marque <strong>Soltar o mouse quando eu apertar esta tecla</strong>. Apertar de novo prende o mouse.</p>
      </>
    ),
  },
  {
    id: "tecla-repetida",
    title: "Uma tecla para dois botões",
    body: (
      <>
        <p>Quando a mesma tecla está em mais de um botão, aparece uma engrenagem em cima dela no editor. Toque nela e escolha o <strong>Tempo segurando a tecla</strong>.</p>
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
    title: "Modo veículo",
    body: (
      <>
        <p>É uma HUD separada, só para dirigir. A sua HUD de combate não muda.</p>
        <ol>
          <li>No editor, toque em <strong>Veículo</strong>. Os botões já vêm na tela.</li>
          <li>Arraste cada um para cima do botão do jogo e toque em <strong>Salvar</strong>.</li>
          <li>Na partida, aperte <strong>J</strong> para entrar no veículo e <strong>J</strong> para sair. A HUD troca junto.</li>
        </ol>
        <p>O <strong>F9</strong> liga e desliga o modo veículo na mão. Use se o veículo explodir ou se você entrar como passageiro, porque o app não enxerga o jogo.</p>
        <p>Todas as teclas podem ser trocadas. Para entrar, prefira uma que você não usa a pé.</p>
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
            <tr><td>F9</td><td>Liga ou desliga o modo veículo</td></tr>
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
    title: "O que há de novo na versão 2.5",
    body: (
      <ul>
        <li><a href="#conta-hud">HUDs e macros salvos na sua conta</a>.</li>
        <li><a href="#compartilhar">Código curto para passar a HUD a um amigo</a>, com macros e veículo.</li>
        <li><a href="#macros">Macros com nome</a>, criados por gesto ou posicionando os toques.</li>
        <li><a href="#tecla-repetida">A mesma tecla em dois botões</a>, separados pelo tempo que você segura.</li>
        <li><a href="#veiculo">Modo veículo</a>, com uma HUD só para dirigir.</li>
        <li>Aviso para revisar teclas repetidas ao salvar.</li>
      </ul>
    ),
  },
];

export default function Help() {
  return (
    <Page title="Ajuda" lead="Como ativar, ligar o teclado e o mouse, montar seus controles, criar macros e compartilhar sua HUD.">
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
