// ===== CONFIGURAÇÃO DO VÍDEO (botão "🎬 Vídeo") — edite só este arquivo =====
window.EDICAO_CFG = {
  // --- Vídeo ---
  altura: 1080,                      // 1080 (Full HD) ou 720 (mais leve para celulares fracos)
  fps: 30,
  corFundo: '#FF6EBD',               // rosa do fundo/margem (partitura e violão)
  corDestaque: '#e10600',            // vermelho da barra do título, dos avisos e do botão final

  // --- Título animado no começo ({n} = número do hino) ---
  titulo: ['Hino {n}', 'Fingerstyle CCB', 'por Wesley Capucho'],
  tituloSeg: 4.5,                    // quantos segundos fica na tela

  // --- CTAs (avisos) ao longo do vídeo, um de cada vez, em ciclo ---
  primeiroCtaSeg: 12,                // quando aparece o 1º aviso
  intervaloSeg: 22,                  // de quanto em quanto tempo aparece um novo
  duracaoCtaSeg: 5,                  // quanto tempo cada aviso fica
  posicaoCta: 'baixo-direita',       // 'baixo-direita' | 'baixo-esquerda' | 'topo-direita' | 'topo-esquerda'
  ctas: [
    { icone: '🔔', texto: 'Inscreva-se no canal!' },
    { icone: '👍', texto: 'Deixe seu like!' },
    { icone: '↗️', texto: 'Compartilhe com a igreja!' },
    { icone: '💬', texto: 'Peça seu hino nos comentários!' }
  ],

  // --- Marca d'água (logo) em todo o vídeo ---
  marca: {
    ativo: true,
    arquivo: 'marca.png',            // logo preto — usado na partitura (fundo bege)
    arquivoEscuro: 'marca-escura.png', // logo branco — usado no violão e na tela final (fundo escuro)
    mostrarNa: ['partitura', 'violao', 'final'],  // onde aparece
    x: 0.585, y: 0.03,              // posição (fração da largura/altura do vídeo) — igual ao quadro de referência
    altura: 0.12,                   // altura do logo (fração da altura do vídeo)
    tamanho: 1,                      // multiplicador: 0.8 menor, 1.3 maior
    opacidade: 1
  },

  // --- Final do hino: tela de venda + seu áudio (audio/venda.mp3) ---
  audioFinal: 'audio/venda.mp3',
  finalTitulo: 'Quer o aplicativo ou o Hinário em PDF?',
  finalTexto: 'Clique no link da BIO',
  finalSemAudioSeg: 6                // se o áudio não existir, a tela final dura este tempo
};
