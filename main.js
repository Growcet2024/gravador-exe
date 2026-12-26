/* ============ GRAVADOR DE TELA (.exe) - VERSÃO 1 ============ */
/* Este arquivo abre a janela do programa e deixa escolher o que gravar */
const { app, BrowserWindow, session, desktopCapturer, dialog } = require("electron");

function criarJanela() {
  const janela = new BrowserWindow({
    /* TAMANHO DA JANELA: troque os números nas duas linhas de baixo */
    width: 960,
    height: 800,
    autoHideMenuBar: true   /* esconde o menu de cima */
  });

  /* quando você clica em "Escolher tela", mostra a lista de telas e janelas */
  session.defaultSession.setDisplayMediaRequestHandler(async (pedido, responder) => {
    const fontes = await desktopCapturer.getSources({ types: ["screen", "window"] });
    const { response } = await dialog.showMessageBox(janela, {
      /* TEXTOS DA ESCOLHA: troque nas duas linhas de baixo */
      title: "Escolher tela",
      message: "O que você quer gravar?",
      buttons: [...fontes.map(f => f.name), "Cancelar"],
      cancelId: fontes.length
    });
    try {
      if (response >= fontes.length) return responder({});
      /* "loopback" = grava o som do computador (Windows) */
      responder({ video: fontes[response], audio: "loopback" });
    } catch (e) { /* escolha cancelada */ }
  });

  janela.loadFile("index.html");
}

app.whenReady().then(criarJanela);
app.on("window-all-closed", () => app.quit());
