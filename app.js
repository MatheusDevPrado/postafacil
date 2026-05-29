const contentMap = {
  manicure: {
    audience: "clientes que querem unhas bonitas e bem cuidadas",
    offer: "agenda da semana",
    topics: ["antes e depois", "cuidados com as unhas", "cores em alta", "depoimento", "horarios livres"],
    hashtags: ["#manicure", "#unhas", "#beleza", "#agendaaberta"]
  },
  barbearia: {
    audience: "homens que querem manter o visual alinhado",
    offer: "corte e barba",
    topics: ["transformacao", "manutencao da barba", "corte da semana", "bastidores", "combo promocional"],
    hashtags: ["#barbearia", "#corte", "#barba", "#visual"]
  },
  personal: {
    audience: "pessoas que querem treinar com orientacao",
    offer: "avaliacao inicial",
    topics: ["exercicio simples", "erro comum", "resultado real", "rotina curta", "chamada para treino"],
    hashtags: ["#personaltrainer", "#treino", "#saude", "#foco"]
  },
  terapeuta: {
    audience: "pessoas que precisam desacelerar e cuidar da mente",
    offer: "sessao de acolhimento",
    topics: ["sinal de alerta", "respiracao", "autocuidado", "mito sobre terapia", "agenda aberta"],
    hashtags: ["#terapia", "#saudemental", "#autocuidado", "#acolhimento"]
  },
  dentista: {
    audience: "familias que querem cuidar melhor do sorriso",
    offer: "avaliacao odontologica",
    topics: ["higiene bucal", "clareamento", "prevencao", "duvida comum", "consulta de rotina"],
    hashtags: ["#dentista", "#sorriso", "#saudebucal", "#odontologia"]
  },
  professor: {
    audience: "alunos que precisam aprender com clareza",
    offer: "aula experimental",
    topics: ["dica de estudo", "erro comum", "mini explicacao", "organizacao", "reforco escolar"],
    hashtags: ["#aulasparticulares", "#estudos", "#aprendizado", "#reforcoescolar"]
  },
  loja: {
    audience: "clientes do bairro que gostam de comprar com praticidade",
    offer: "promocao da semana",
    topics: ["produto destaque", "novidade", "bastidores", "combos", "prova social"],
    hashtags: ["#lojadebairro", "#promocao", "#novidades", "#compras"]
  }
};

const goals = {
  vender: "mostrar valor e chamar para comprar",
  agendar: "levar a pessoa para chamar no WhatsApp",
  autoridade: "ensinar algo util e criar confianca",
  engajamento: "fazer a audiencia responder e compartilhar"
};

const tones = {
  acolhedor: "com linguagem proxima e cuidadosa",
  profissional: "com clareza, autoridade e confianca",
  divertido: "com leveza e energia",
  direto: "com uma chamada objetiva"
};

const days = ["Segunda", "Terca", "Quarta", "Quinta", "Sexta"];

const elements = {
  businessType: document.querySelector("#businessType"),
  goal: document.querySelector("#goal"),
  tone: document.querySelector("#tone"),
  brandName: document.querySelector("#brandName"),
  calendarGrid: document.querySelector("#calendarGrid"),
  mainCaption: document.querySelector("#mainCaption"),
  captionHooks: document.querySelector("#captionHooks"),
  reelList: document.querySelector("#reelList"),
  postCount: document.querySelector("#postCount"),
  captionCount: document.querySelector("#captionCount"),
  reelCount: document.querySelector("#reelCount"),
  artTitle: document.querySelector("#artTitle"),
  artSubtitle: document.querySelector("#artSubtitle"),
  artTheme: document.querySelector("#artTheme"),
  canvas: document.querySelector("#postCanvas")
};

let generated = buildContent();

document.querySelectorAll(".nav-button").forEach((button) => {
  button.addEventListener("click", () => {
    document.querySelectorAll(".nav-button").forEach((item) => item.classList.toggle("active", item === button));
    document.querySelectorAll(".view").forEach((view) => view.classList.toggle("active", view.id === button.dataset.view));
  });
});

document.querySelector("#generateAll").addEventListener("click", () => {
  generated = buildContent();
  render();
});

document.querySelector("#copyCalendar").addEventListener("click", () => {
  copyText(generated.calendar.map((item) => `${item.day}: ${item.title} - ${item.caption}`).join("\n\n"));
});

document.querySelector("#copyCaption").addEventListener("click", () => {
  copyText(generated.caption);
});

document.querySelector("#downloadArt").addEventListener("click", downloadArt);

[elements.businessType, elements.goal, elements.tone, elements.brandName].forEach((input) => {
  input.addEventListener("change", () => {
    generated = buildContent();
    render();
  });
});

[elements.artTitle, elements.artSubtitle, elements.artTheme, elements.brandName].forEach((input) => {
  input.addEventListener("input", drawCanvas);
});

render();

function buildContent() {
  const niche = contentMap[elements.businessType.value];
  const goal = goals[elements.goal.value];
  const tone = tones[elements.tone.value];
  const brand = clean(elements.brandName.value || "Seu Negocio");

  const calendar = days.map((day, index) => {
    const topic = niche.topics[index % niche.topics.length];
    return {
      day,
      title: titleForTopic(topic, niche),
      format: index % 2 === 0 ? "Post carrossel" : "Reel curto",
      caption: makeCaption(brand, niche, topic, goal, tone),
      tags: niche.hashtags.slice(0, 3)
    };
  });

  return {
    calendar,
    caption: makeCaption(brand, niche, niche.topics[0], goal, tone),
    hooks: makeHooks(niche),
    reels: makeReels(niche, brand),
    hashtags: niche.hashtags
  };
}

function titleForTopic(topic, niche) {
  const readable = topic.charAt(0).toUpperCase() + topic.slice(1);
  return `${readable} para ${niche.audience.split(" que ")[0]}`;
}

function makeCaption(brand, niche, topic, goal, tone) {
  return `${brand}: hoje o conteudo e sobre ${topic}.\n\nSe voce atende ${niche.audience}, esse tipo de post ajuda a ${goal}, ${tone}.\n\nMostre um exemplo real, fale do beneficio e termine com uma chamada simples: \"Me chama no WhatsApp para saber os horarios\".\n\nOferta da vez: ${niche.offer}.\n\n${niche.hashtags.join(" ")}`;
}

function makeHooks(niche) {
  return [
    `Voce sabia que ${niche.offer} pode lotar com uma chamada simples?`,
    `3 sinais de que esta na hora de cuidar disso hoje.`,
    `Antes de escolher, veja essa dica rapida.`,
    `Salve este post para lembrar depois.`
  ];
}

function makeReels(niche, brand) {
  return [
    {
      title: "Antes e depois",
      script: `Mostre o resultado final, explique em uma frase o que mudou e finalize com: agenda aberta no ${brand}.`,
      duration: "12s"
    },
    {
      title: "Erro comum",
      script: `Comece com \"pare de fazer isso\" e ensine uma correcao simples para ${niche.audience}.`,
      duration: "18s"
    },
    {
      title: "Bastidor rapido",
      script: `Grave 3 cortes: preparando, executando e resultado. Coloque texto curto na tela.`,
      duration: "10s"
    },
    {
      title: "Pergunta do cliente",
      script: `Responda uma duvida comum e chame para conversa no WhatsApp no final.`,
      duration: "20s"
    }
  ];
}

function render() {
  renderCalendar();
  renderCaption();
  renderReels();
  renderMetrics();
  drawCanvas();
}

function renderCalendar() {
  elements.calendarGrid.innerHTML = generated.calendar.map((item) => `
    <article class="day-card">
      <span>${item.day}</span>
      <h3>${escapeHtml(item.title)}</h3>
      <p>${escapeHtml(item.caption.split("\\n")[0])}</p>
      <strong>${item.format}</strong>
      <div class="tag-row">
        ${item.tags.map((tag) => `<small class="tag">${escapeHtml(tag)}</small>`).join("")}
      </div>
    </article>
  `).join("");
}

function renderCaption() {
  elements.mainCaption.textContent = generated.caption;
  elements.captionHooks.innerHTML = generated.hooks.map((hook) => (
    `<div class="hook">${escapeHtml(hook)}</div>`
  )).join("");
}

function renderReels() {
  elements.reelList.innerHTML = generated.reels.map((reel, index) => `
    <article class="reel-card">
      <div class="reel-number">${index + 1}</div>
      <div>
        <h3>${escapeHtml(reel.title)}</h3>
        <p>${escapeHtml(reel.script)}</p>
      </div>
      <strong>${reel.duration}</strong>
    </article>
  `).join("");
}

function renderMetrics() {
  elements.postCount.textContent = generated.calendar.length;
  elements.captionCount.textContent = generated.calendar.length + 1;
  elements.reelCount.textContent = generated.reels.length;
}

function drawCanvas() {
  const canvas = elements.canvas;
  const ctx = canvas.getContext("2d");
  const theme = getTheme(elements.artTheme.value);
  const brand = clean(elements.brandName.value || "Seu Negocio");
  const title = clean(elements.artTitle.value || "Agenda aberta");
  const subtitle = clean(elements.artSubtitle.value || "Chame no WhatsApp");

  ctx.fillStyle = theme.bg;
  ctx.fillRect(0, 0, canvas.width, canvas.height);

  ctx.fillStyle = theme.accent;
  ctx.fillRect(0, 0, canvas.width, 170);

  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 56px Arial";
  ctx.fillText(brand, 80, 108);

  ctx.fillStyle = theme.ink;
  ctx.font = "bold 86px Arial";
  wrapText(ctx, title, 80, 390, 880, 98);

  ctx.fillStyle = theme.muted;
  ctx.font = "44px Arial";
  wrapText(ctx, subtitle, 80, 650, 860, 58);

  ctx.fillStyle = theme.accent;
  roundRect(ctx, 80, 850, 520, 96, 24);
  ctx.fillStyle = "#ffffff";
  ctx.font = "bold 40px Arial";
  ctx.fillText("Chame no WhatsApp", 124, 912);

  ctx.fillStyle = theme.accentSoft;
  roundRect(ctx, 720, 760, 250, 250, 36);
  ctx.fillStyle = theme.accent;
  ctx.font = "bold 122px Arial";
  ctx.fillText("IG", 768, 920);
}

function getTheme(theme) {
  const themes = {
    green: { bg: "#f3faf6", accent: "#12785d", accentSoft: "#d9efe6", ink: "#173229", muted: "#64756f" },
    pink: { bg: "#fff5f8", accent: "#d7466f", accentSoft: "#f8d7e1", ink: "#2c1c23", muted: "#765e67" },
    blue: { bg: "#f2f6ff", accent: "#345fa8", accentSoft: "#dbe7ff", ink: "#17243e", muted: "#637087" }
  };
  return themes[theme] || themes.green;
}

function roundRect(ctx, x, y, width, height, radius) {
  ctx.beginPath();
  ctx.moveTo(x + radius, y);
  ctx.lineTo(x + width - radius, y);
  ctx.quadraticCurveTo(x + width, y, x + width, y + radius);
  ctx.lineTo(x + width, y + height - radius);
  ctx.quadraticCurveTo(x + width, y + height, x + width - radius, y + height);
  ctx.lineTo(x + radius, y + height);
  ctx.quadraticCurveTo(x, y + height, x, y + height - radius);
  ctx.lineTo(x, y + radius);
  ctx.quadraticCurveTo(x, y, x + radius, y);
  ctx.fill();
}

function wrapText(ctx, text, x, y, maxWidth, lineHeight) {
  const words = text.split(" ");
  let line = "";
  words.forEach((word) => {
    const testLine = `${line}${word} `;
    if (ctx.measureText(testLine).width > maxWidth && line) {
      ctx.fillText(line, x, y);
      line = `${word} `;
      y += lineHeight;
    } else {
      line = testLine;
    }
  });
  ctx.fillText(line, x, y);
}

function downloadArt() {
  const link = document.createElement("a");
  link.download = "post-instagram.png";
  link.href = elements.canvas.toDataURL("image/png");
  link.click();
}

function copyText(text) {
  navigator.clipboard.writeText(text).then(() => {
    alert("Copiado para a area de transferencia.");
  });
}

function clean(value) {
  return String(value).trim();
}

function escapeHtml(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#039;");
}
