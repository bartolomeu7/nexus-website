import type { ReactNode } from "react";
import { Page } from "@/components/Page";
import { contact, owner } from "@/lib/site";

// Rascunho: descreve o que o site e o app fazem hoje. Ao mudar coleta de dados, login ou provedores, atualize aqui.
const updated = "26 de dezembro de 2026";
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
        <p>Este site é mantido pela {owner}, responsável pelo projeto Nexus QG Mobile. Contato: {email}.</p>
      </S>
      <S title="2. O que o site oferece">
        <p>A apresentação do Nexus QG Mobile (um mapeador de teclado e mouse para jogos no Android), uma demonstração no navegador, o download do aplicativo e a conta usada nele.</p>
        <p>O aplicativo tem regras de uso próprias, mostradas no primeiro acesso. A demonstração é uma ilustração: não é o aplicativo nem um jogo real.</p>
      </S>
      <S title="3. Sua conta">
        <p>Não é preciso ter conta para ver o site ou testar a demonstração. Para usar o aplicativo, é. Ao criar uma, informe dados verdadeiros, proteja sua senha e avise se notar uso indevido.</p>
        <p>O cadastro não é destinado a menores de 13 anos. Quem tem de 13 a 17 anos precisa da autorização dos pais ou responsáveis.</p>
      </S>
      <S title="4. Teste grátis, planos e pagamento">
        <p>O teste grátis dura 15 dias e vale para a primeira conta usada em cada aparelho. Depois dele, o aplicativo precisa de um plano ativo.</p>
        <p>Os preços são os mostrados no aplicativo na hora da compra. O pagamento é por Pix, processado pela MisticPay. Não há renovação automática. Cada conta funciona em um aparelho por vez, e você pode trocar de aparelho 1 vez a cada 30 dias, no aplicativo ou em Minha conta.</p>
        <p>Compras pela internet podem ser desfeitas em até 7 dias, com devolução do valor, como garante o artigo 49 do Código de Defesa do Consumidor. Peça pelo contato acima.</p>
        <p>Podemos enviar mensagens sobre a sua conta e as suas compras. Outros avisos, só se você aceitar, e você pode parar de receber quando quiser.</p>
      </S>
      <S title="5. Jogos e risco de banimento">
        <p>Cada jogo tem as próprias regras. Usar teclado, mouse ou um mapeador pode resultar em punição, inclusive banimento da sua conta no jogo. Consulte as regras antes: o uso é por sua conta e risco.</p>
      </S>
      <S title="6. O que não é permitido">
        <p>Usar o site ou o aplicativo para fraude, usar trapaças junto com o aplicativo, emprestar ou vender o acesso, burlar proteções, sobrecarregar o serviço, acessar contas de outras pessoas ou descumprir a lei.</p>
      </S>
      <S title="7. Marcas">
        <p>Free Fire, PUBG Mobile e Call of Duty Mobile são marcas dos respectivos donos. O Nexus QG Mobile não tem vínculo, patrocínio nem aprovação dessas empresas.</p>
      </S>
      <S title="8. Disponibilidade e responsabilidade">
        <p>O site é oferecido como está e pode mudar, ficar fora do ar ou ser encerrado. Nossa responsabilidade segue a lei brasileira, e nada aqui retira direitos garantidos pelo Código de Defesa do Consumidor.</p>
      </S>
      <S title="9. Encerramento">
        <p>Você pode pedir a exclusão da conta quando quiser. Podemos suspender contas que descumpram estes termos.</p>
      </S>
      <S title="10. Mudanças e foro">
        <p>Se os termos mudarem, atualizamos a data desta página e avisamos por e-mail sobre mudanças importantes. Vale a lei brasileira, no foro do domicílio do consumidor.</p>
        <p>Veja também a <a className="underline underline-offset-4" href="/privacy">Política de Privacidade</a>.</p>
      </S>
    </Doc>
  );
}

export function Privacy() {
  return (
    <Doc title="Política de Privacidade" lead="Quais dados tratamos, para quê e como você controla isso.">
      <S title="1. Quem é responsável">
        <p>A {owner} é a controladora dos dados, nos termos da Lei Geral de Proteção de Dados (LGPD, Lei 13.709/2018). Contato para privacidade: {email}.</p>
      </S>
      <S title="2. Dados que tratamos">
        <List
          items={[
            "Ao visitar: endereço IP, navegador, aparelho, páginas e horários, registrados pelos serviços de hospedagem e de login (o serviço de login carrega em todas as páginas).",
            "Ao criar conta: e-mail, senha e, se você informar, nome e sobrenome. A senha é guardada de forma protegida pelo provedor de login; não temos acesso a ela.",
            "Ao entrar com Google ou Microsoft: nome, e-mail e foto de perfil fornecidos por eles.",
            "No aplicativo: o identificador do aparelho (Android ID), usado para o teste grátis e para vincular a conta a um aparelho, a data da última troca de aparelho e a assinatura do aplicativo instalado. As teclas, os toques e a tela não são enviados a nós.",
            "Na compra: plano, valor, data e situação do pagamento. O nome completo e o CPF que você digita são repassados à MisticPay para gerar o Pix e não ficam no nosso banco de dados.",
            "Se você for influenciador parceiro e autorizar: nome público, foto da conta, descrição e links das suas redes, mostrados neste site até você pedir para tirar.",
            "Para segurança: sessões, aparelhos usados e tentativas de acesso.",
          ]}
        />
        <p>A demonstração da página inicial funciona no seu navegador: as teclas e os movimentos não são enviados a nós.</p>
      </S>
      <S title="3. Para que usamos e com que base legal">
        <List
          items={[
            "Criar e manter sua conta, liberar o teste grátis e o plano e receber pagamentos: execução do contrato (art. 7º, V).",
            "Enviar novidades: seu consentimento (art. 7º, I), que você pode retirar.",
            "Proteger o site, evitar abusos e cumprir a lei: legítimo interesse (art. 7º, IX) e obrigação legal (art. 7º, II).",
          ]}
        />
      </S>
      <S title="4. Cookies">
        <p>Usamos apenas os cookies e o armazenamento do navegador necessários para o login e a segurança. Não usamos publicidade nem ferramentas de análise de audiência.</p>
      </S>
      <S title="5. Com quem compartilhamos">
        <p>Com a Clerk (login e contas), a Vercel (hospedagem), a Supabase (banco de dados e arquivo do aplicativo) e os fornecedores delas; com a MisticPay, quando você compra um plano; e com o Google ou a Microsoft, se você escolher entrar por eles. Esses serviços podem tratar dados fora do Brasil, inclusive nos Estados Unidos (art. 33). Não vendemos dados.</p>
        <p>Pessoas autorizadas da {owner} veem nome, e-mail, datas, plano e aparelho vinculado das contas em um painel restrito.</p>
      </S>
      <S title="6. Por quanto tempo guardamos">
        <p>Enquanto a conta existir. Se você pedir a exclusão, apagamos a conta, exceto o que a lei mandar guardar, como os registros de acesso previstos no Marco Civil da Internet e os dados de pagamento.</p>
      </S>
      <S title="7. Seus direitos">
        <p>Você pode pedir para confirmar o tratamento, acessar, corrigir, anonimizar, bloquear, eliminar ou transferir seus dados, saber com quem foram compartilhados, retirar o consentimento e se opor ao tratamento (art. 18). Peça pelo contato acima; respondemos nos prazos da lei. Você também pode reclamar à Autoridade Nacional de Proteção de Dados (ANPD).</p>
      </S>
      <S title="8. Crianças e adolescentes">
        <p>O cadastro não é destinado a menores de 13 anos. Se você é responsável e percebeu que uma criança criou conta, fale conosco para apagarmos.</p>
      </S>
      <S title="9. Segurança e mudanças">
        <p>Usamos conexão cifrada (HTTPS) e acesso restrito, mas nenhum sistema é totalmente seguro. Em caso de incidente relevante, avisamos você e a ANPD como a lei determina. Se esta política mudar, atualizamos a data no topo.</p>
        <p>Veja também os <a className="underline underline-offset-4" href="/terms">Termos de Uso</a>.</p>
      </S>
    </Doc>
  );
}
