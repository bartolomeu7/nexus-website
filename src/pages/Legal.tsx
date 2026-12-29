import type { ReactNode } from "react";
import { Page } from "@/components/Page";
import { FIRST, RENEWAL } from "@/lib/influencer.mjs";
import { contact, owner } from "@/lib/site";

// Rascunho: descreve o que o site e o app fazem hoje. Ao mudar coleta de dados, login ou provedores, atualize aqui.
const updated = "29 de dezembro de 2026";
const email = contact ? (
  <a className="underline underline-offset-4" href={`mailto:${contact}`}>{contact}</a>
) : (
  <span>o e-mail será publicado aqui em breve</span>
);

const S = ({ title, children }: { title: string; children: ReactNode }) => (
  <section className="space-y-3">
    <h2 className="pt-6 text-xl text-foreground">{title}</h2>
    {children}
  </section>
);
const List = ({ items }: { items: ReactNode[] }) => (
  <ul className="list-disc space-y-2 pl-5">
    {items.map((item, i) => (
      <li key={i}>{item}</li>
    ))}
  </ul>
);
const Doc = ({ title, lead, children }: { title: string; lead: string; children: ReactNode }) => (
  <Page title={title} lead={lead}>
    <div className="space-y-3 leading-relaxed text-muted-foreground">
      <p className="text-sm">Última atualização: {updated}.</p>
      {children}
    </div>
  </Page>
);

export function Terms() {
  return (
    <Doc title="Termos de Uso" lead="As regras para usar este site, o aplicativo e a sua conta.">
      <S title="1. Quem somos">
        <p>Este site e o aplicativo Nexus QG Mobile são mantidos pela {owner}. Contato: {email}.</p>
        <p>Ao criar uma conta ou usar o aplicativo, você aceita estes termos. O aplicativo também mostra as regras de uso no primeiro acesso.</p>
      </S>
      <S title="2. O que oferecemos">
        <p>O Nexus QG Mobile transforma o teclado e o mouse em toques na tela do Android. No site, você conhece o aplicativo, baixa, compra um plano e cuida da sua conta. As telas mostradas no site são ilustrações.</p>
      </S>
      <S title="3. Sua conta">
        <p>Ver o site não exige conta. Comprar um plano ou usar o aplicativo exige. Informe dados verdadeiros, proteja a sua senha e avise se notar uso indevido. A conta é pessoal: não empreste nem venda o acesso.</p>
        <p>Menores de 13 anos não podem usar. Quem tem de 13 a 17 anos precisa da autorização dos pais ou responsáveis.</p>
      </S>
      <S title="4. Teste grátis, planos e pagamento">
        <List
          items={[
            "O teste grátis dura 15 dias e vale para a primeira conta usada em cada aparelho. Depois dele, o aplicativo precisa de um plano ativo.",
            "O preço é o mostrado no site ou no aplicativo na hora da compra. O pagamento é por Pix, processado pela MisticPay ou pela SyncPay, e o plano fica na conta usada na compra.",
            "Não há renovação automática. Quem compra antes de o acesso acabar soma os dias novos aos que faltam.",
            "Cada conta funciona em um aparelho por vez. Você pode trocar de aparelho 1 vez a cada 30 dias, no aplicativo ou em Minha conta.",
            "Você pode desistir da compra em até 7 dias e receber o valor de volta, como garante o artigo 49 do Código de Defesa do Consumidor. Peça pelo contato acima.",
          ]}
        />
      </S>
      <S title="5. O que depende de você">
        <p>O funcionamento muda conforme o celular, a versão do Android, o jogo, o teclado e o mouse. Use os dias grátis para conferir no seu aparelho antes de comprar.</p>
        <p>A ativação usa a Depuração sem fio, uma opção do próprio Android. Ligue só no seu celular, não passe o código de pareamento a ninguém e desligue quando não estiver jogando.</p>
        <p>Você escolhe as teclas, os macros e o lugar de cada botão. Confira a sua HUD no treinamento do jogo antes de uma partida.</p>
      </S>
      <S title="6. HUDs, macros e códigos">
        <List
          items={[
            "As HUDs e os macros que você monta são seus. A partir da versão 2.5 do aplicativo, eles também ficam guardados na sua conta, e você nos autoriza a guardar essa cópia para devolver a você.",
            "Se o plano acabar, eles continuam guardados.",
            "Ao compartilhar uma HUD, criamos um código com uma cópia dela, dos macros e da HUD de veículo. Quem tiver o código pode usar, mudar e passar adiante.",
            "Mudar ou apagar a sua HUD depois não muda a cópia que já foi compartilhada.",
            "Não coloque dados pessoais, ofensas ou conteúdo ilegal no nome de HUDs e macros. Podemos apagar códigos que descumpram esta regra.",
            "Uma HUD recebida foi feita por outra pessoa. Confira as teclas e os macros antes de jogar.",
          ]}
        />
      </S>
      <S title="7. Jogos e risco de banimento">
        <p>Cada jogo tem as próprias regras. Usar teclado, mouse, macro ou mapeador pode resultar em punição, inclusive banimento da sua conta no jogo. Não prometemos que o uso passe despercebido. Leia as regras antes: a decisão de usar é sua.</p>
      </S>
      <S title="8. O que não é permitido">
        <List
          items={[
            "Usar trapaças junto com o aplicativo, como aimbot, wallhack e anti-recuo, inclusive dentro de macros.",
            "Tentar burlar a proteção de um jogo ou do Nexus QG.",
            "Cometer fraude, repetir o teste grátis de forma indevida ou acessar a conta de outra pessoa.",
            "Sobrecarregar ou atacar o serviço, ou descumprir a lei.",
          ]}
        />
      </S>
      <S title="9. Marcas">
        <p>Free Fire, PUBG Mobile e Call of Duty Mobile são marcas dos respectivos donos. O Nexus QG Mobile não tem vínculo, patrocínio nem aprovação dessas empresas.</p>
      </S>
      <S title="10. Disponibilidade e responsabilidade">
        <p>O site e o aplicativo podem mudar, receber correções ou ficar fora do ar. Uma atualização de um jogo ou do Android também pode exigir ajustes. Nossa responsabilidade segue a lei brasileira, e nada aqui retira direitos garantidos pelo Código de Defesa do Consumidor.</p>
      </S>
      <S title="11. Encerramento da conta">
        <p>Você pode excluir a conta quando quiser: aqui no site, entre, toque na sua foto e abra Gerenciar conta, Segurança, Excluir conta. A exclusão não pode ser desfeita e encerra o acesso ao plano, mesmo com dias sobrando. O direito de desistir da compra em 7 dias continua valendo.</p>
        <p>Podemos bloquear contas que descumpram estes termos.</p>
      </S>
      <S title="12. Mudanças e foro">
        <p>Se os termos mudarem, atualizamos a data desta página. Mudanças importantes são avisadas no aplicativo ou por e-mail. Vale a lei brasileira, no foro do domicílio do consumidor.</p>
        <p>Veja também a <a className="underline underline-offset-4" href="/privacy">Política de Privacidade</a>.</p>
      </S>
    </Doc>
  );
}

export function InfluencerTerms() {
  return (
    <Doc title="Termos do programa de influenciadores" lead="Como funcionam as indicações, as comissões e os pagamentos.">
      <S title="1. Quem pode participar">
        <p>Quem tem 18 anos ou mais, um canal próprio e CPF e conta com Pix no mesmo nome. Analisamos cada pedido e podemos recusar. Participar não cria emprego, sociedade nem exclusividade.</p>
      </S>
      <S title="2. O que conta como indicação">
        <List
          items={[
            "A pessoa entrou na conta dela pelo seu link ou usou o seu código antes da primeira compra. O link vale por 30 dias no navegador em que foi aberto.",
            "Cada pessoa conta para um influenciador só: o primeiro link ou código ligado à conta dela.",
            "Não contam a sua própria conta, outras contas suas ou do mesmo aparelho e quem já tinha comprado um plano antes.",
          ]}
        />
      </S>
      <S title="3. Comissão">
        <List
          items={[
            `Primeira compra do indicado: ${FIRST}% do valor pago, em qualquer plano.`,
            `Cada compra seguinte da mesma pessoa: ${RENEWAL}% do valor pago, enquanto você estiver no programa.`,
            "O teste grátis não gera comissão. O valor é arredondado para baixo, no centavo.",
            "Se a compra for devolvida ou contestada, a comissão dela é cancelada. Se já tiver sido paga, o valor é descontado dos próximos pagamentos.",
          ]}
        />
      </S>
      <S title="4. Fechamento e pagamento">
        <List
          items={[
            "Cada mês soma as compras confirmadas do dia 26 do mês anterior ao dia 25, no horário de Brasília. As compras a partir do dia 26 entram no mês seguinte.",
            "O Pix sai no dia 30, ou no último dia de fevereiro. O valor de um mês fechado não muda.",
            "O Pix só vai para uma chave no seu nome e CPF. Com dados errados ou faltando, o valor fica guardado até você corrigir.",
            "A previsão mostrada no painel é uma conta de quanto pode entrar. Não é promessa de pagamento.",
            "Os impostos sobre o que você recebe são de sua responsabilidade. Se a lei mandar reter algum valor, ele é descontado e informado.",
          ]}
        />
      </S>
      <S title="5. Como divulgar">
        <List
          items={[
            "Diga sempre, de forma visível, que é publicidade.",
            "Mostre só o que o aplicativo faz. Não prometa vantagem garantida nem que ninguém será punido pelo jogo.",
            "Não mande spam, não compre anúncios com o nome Nexus QG sem combinar antes e não se passe por nós.",
            "Não crie contas falsas e não ofereça dinheiro para alguém comprar pelo seu link.",
          ]}
        />
      </S>
      <S title="6. Saída do programa">
        <p>Você pode sair quando quiser. Podemos encerrar a sua participação ou o programa. As comissões já confirmadas são pagas no fechamento seguinte, menos as que vierem de fraude ou de quebra destes termos.</p>
        <p>Se a comissão ou as datas mudarem, avisamos antes no seu painel. A mudança vale só para compras feitas depois do aviso.</p>
      </S>
      <S title="7. Seus dados">
        <p>Pedimos CPF e chave Pix só depois da aprovação, para pagar você. A <a className="underline underline-offset-4" href="/privacy">Política de Privacidade</a> explica como eles são guardados. Os <a className="underline underline-offset-4" href="/terms">Termos de Uso</a> também valem para o programa.</p>
      </S>
    </Doc>
  );
}

export function Privacy() {
  return (
    <Doc title="Política de Privacidade" lead="Quais dados guardamos, para quê e como você controla isso.">
      <S title="1. O principal">
        <List
          items={[
            "O que você digita, a imagem da sua tela e os seus toques durante o jogo não são enviados a nós.",
            "A partir da versão 2.5 do aplicativo, as HUDs e os macros que você monta ficam guardados na sua conta.",
            "O CPF da compra vai para a MisticPay ou a SyncPay gerar o Pix e não fica no nosso banco de dados.",
            "Não vendemos dados e não mostramos publicidade.",
          ]}
        />
      </S>
      <S title="2. Quem é responsável">
        <p>A {owner} é a controladora dos dados, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Contato para privacidade: {email}.</p>
      </S>
      <S title="3. Dados que tratamos">
        <List
          items={[
            "Ao visitar o site: endereço IP, navegador, aparelho, páginas e horários, registrados pelos serviços de hospedagem e de login. O serviço de login carrega em todas as páginas.",
            "Ao criar conta: e-mail, senha e, se você informar, nome e sobrenome. A senha é guardada de forma protegida pelo provedor de login; não temos acesso a ela.",
            "Ao entrar com Google ou Microsoft: nome, e-mail e foto de perfil fornecidos por eles.",
            "No aplicativo: o identificador do aparelho (Android ID), a data do último uso e da última troca de aparelho, a versão e a assinatura do aplicativo instalado.",
            "HUDs e macros, a partir da versão 2.5: o nome, a posição dos botões, as teclas, os ajustes, o jogo e os toques que você gravou ou posicionou em cada macro. A HUD de veículo entra junto.",
            "Ao compartilhar uma HUD: uma cópia dela, com os macros e a HUD de veículo, ligada a um código. Quem usa o código recebe a cópia sem saber de qual conta ela veio, mas vê os nomes que você deu.",
            "Na compra: plano, valor, data e situação do pagamento. O nome completo e o CPF que você digita são repassados à MisticPay ou à SyncPay, a que estiver em uso, para gerar o Pix. A SyncPay recebe também o e-mail da conta. O CPF e o nome digitados não ficam no nosso banco de dados.",
            "Se você for influenciador parceiro e autorizar: nome público, foto da conta, descrição e links das suas redes, mostrados neste site até você pedir para tirar.",
            "Ao pedir para entrar no programa de influenciadores: nome do canal, links das suas redes, jogos, tamanho do seu público nas lives e no WhatsApp, telefone de contato e o que você contar sobre o canal. Depois de aprovado: nome completo, CPF e chave Pix, guardados com criptografia e usados só para pagar as comissões.",
            "Se você entrou pelo link ou código de um influenciador: qual foi ele e quando. Ele vê as duas primeiras letras do seu nome, a data, a situação do plano e a comissão, e não vê o seu e-mail.",
            "Para segurança: sessões, aparelhos usados e tentativas de acesso.",
          ]}
        />
      </S>
      <S title="4. O que fica só no seu celular">
        <p>O aplicativo lê o teclado e o mouse para transformar em toques, e isso acontece no próprio aparelho. Se você der acesso aos arquivos, os registros de erro são salvos no celular; só chegam a alguém se você enviar.</p>
        <p>O backup do próprio Android, quando ligado, pode copiar os ajustes do aplicativo para a sua conta Google. O login do Nexus QG não entra nessa cópia.</p>
      </S>
      <S title="5. Para que usamos e com que base legal">
        <List
          items={[
            "Criar e manter a sua conta, liberar o teste grátis e o plano, receber pagamentos, guardar as suas HUDs e macros, entregar as que você compartilha e pagar as comissões de influenciador: execução do contrato (art. 7º, V).",
            "Mostrar o perfil de influenciador e enviar novidades: seu consentimento (art. 7º, I), que você pode retirar.",
            "Proteger o serviço, evitar abusos e cumprir a lei: legítimo interesse (art. 7º, IX) e obrigação legal (art. 7º, II).",
          ]}
        />
      </S>
      <S title="6. Cookies">
        <p>Usamos apenas os cookies e o armazenamento do navegador necessários para o login, a segurança, a sua preferência de tema e para lembrar por 30 dias o código do influenciador que indicou você. Não usamos publicidade nem ferramentas de análise de audiência.</p>
      </S>
      <S title="7. Com quem compartilhamos">
        <p>Com a Clerk (login e contas), a Vercel (hospedagem), a Supabase (banco de dados e arquivo do aplicativo) e os fornecedores delas; com a MisticPay ou a SyncPay, quando você compra um plano; e com o Google ou a Microsoft, se você escolher entrar por eles. Esses serviços podem tratar dados fora do Brasil, inclusive nos Estados Unidos (art. 33). Não vendemos dados.</p>
        <p>Pessoas autorizadas da {owner} veem nome, e-mail, datas, plano e aparelho vinculado das contas em um painel restrito. As HUDs e os macros não aparecem nesse painel, mas ficam no banco de dados que administramos.</p>
      </S>
      <S title="8. Por quanto tempo guardamos e como apagar">
        <List
          items={[
            "HUDs e macros: ficam enquanto você quiser. Excluiu no aplicativo, eles saem da conta quando o celular estiver com internet.",
            "Códigos compartilhados: não vencem sozinhos. Apagar a HUD não apaga o código; para isso, peça pelo contato acima.",
            "Conta: você pode excluir aqui no site. Entre, toque na sua foto e abra Gerenciar conta, Segurança, Excluir conta. Isso apaga o seu login.",
            "Antes de excluir a conta, exclua as suas HUDs e os seus macros no aplicativo. O que tiver ficado no nosso banco de dados, como códigos e dados do plano, é apagado quando você pedir pelo contato acima.",
            "Dados de influenciador: CPF e chave Pix ficam enquanto você estiver no programa. Os registros do que foi pago ficam pelo prazo que a lei exige.",
            "Mesmo depois da exclusão, guardamos o que a lei manda, como registros de acesso e de pagamento, e a ligação entre o aparelho e a primeira conta usada nele, para o teste grátis não ser repetido.",
          ]}
        />
      </S>
      <S title="9. Seus direitos">
        <p>Você pode pedir para confirmar o tratamento, acessar, corrigir, anonimizar, bloquear, eliminar ou transferir seus dados, saber com quem foram compartilhados, retirar o consentimento e se opor ao tratamento (art. 18). Peça pelo contato acima; respondemos nos prazos da lei. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
      </S>
      <S title="10. Crianças e adolescentes">
        <p>Menores de 13 anos não podem criar conta. De 13 a 17 anos, só com autorização dos pais ou responsáveis. Se você é responsável e percebeu que uma criança criou conta, fale conosco para apagarmos.</p>
      </S>
      <S title="11. Segurança e mudanças">
        <p>Usamos conexão cifrada (HTTPS) e acesso restrito, mas nenhum sistema é totalmente seguro. Em caso de incidente relevante, avisamos você e a ANPD como a lei determina. Se esta política mudar, atualizamos a data no topo.</p>
        <p>Veja também os <a className="underline underline-offset-4" href="/terms">Termos de Uso</a>.</p>
      </S>
    </Doc>
  );
}
