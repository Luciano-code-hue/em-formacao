window.SITE = {
  nome: "Reabilitação Pulmonar · Fisioterapeutas do Sono",

  whatsapp: {
    numero: "5531983988282", // atendimento da FS (mesmo número do Clube)
    mensagem: "Olá! Quero saber mais sobre o curso Reabilitação Pulmonar.",
  },

  // Checkouts da Hotmart (produto 8786292, checkout personalizado). Só os 2 botões do bloco
  // "Garanta sua vaga" usam estes links; os outros botões da página levam até esse bloco.
  // Se um link ficar vazio, o botão abre o WhatsApp com a mensagem abaixo.
  checkout: {
    cheio: "https://pay.hotmart.com/R108149607W?off=7aue3ylj&checkoutMode=10", // R$ 2.570 (12x de R$ 265,80)
    aluno: "https://pay.hotmart.com/R108149607W?off=mf1b8f77&checkoutMode=10", // R$ 2.300 ex-aluno FS (12x de R$ 237,87)
    mensagemCheio: "Olá! Quero me inscrever no curso Reabilitação Pulmonar (R$ 2.570).",
    mensagemAluno: "Olá! Sou ex-aluno(a) da Fisioterapeutas do Sono e quero me inscrever no curso Reabilitação Pulmonar (R$ 2.300).",
  },

  // Vídeo de vendas (até 5 min, a gravar). Vazio = o bloco fica escondido.
  // Ex.: { url: "assets/vsl/vsl-reabilitacao.mp4", capa: "assets/vsl/vsl-capa.webp" }
  vsl: null,

  frames: {
    total: 160, // quadros gerados por fonte/gerar_frames.py (sem custo)
    desktop: "assets/frames/desktop/f_{n}.webp",
    mobile: "assets/frames/mobile/f_{n}.webp",
  },
};
