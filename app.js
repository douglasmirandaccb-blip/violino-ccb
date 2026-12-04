let listaAlunos = JSON.parse(localStorage.getItem("ccb_alunos_lista")) || [
  { id: "aluno_1", nome: "Aluno Exemplo (Iniciante)" }
];
let alunoAtual = listaAlunos[0].id;
let filtroAtual = "Todos";
let licaoSelecionada = null;
let chartRadar = null;
let bancoAvaliacoes = JSON.parse(localStorage.getItem("ccb_violino_db")) || {};

// Variáveis do Metrônomo
let metroInterval = null;
let metroTocando = false;
let audioCtx = null;

window.onload = () => {
  atualizarSelectAlunos();
  renderizarLicoes();
};

function atualizarSelectAlunos() {
  const select = document.getElementById("select-aluno");
  select.innerHTML = listaAlunos.map(a => `<option value="${a.id}">${a.nome}</option>`).join("");
  select.value = alunoAtual;
}

function trocarAluno() {
  alunoAtual = document.getElementById("select-aluno").value;
  renderizarLicoes();
  atualizarDashboard();
  atualizarPreviaHistorico();
}

function adicionarNovoAluno() {
  const nome = prompt("Nome completo do aluno de violino:");
  if (nome && nome.trim() !== "") {
    const novoId = "aluno_" + Date.now();
    listaAlunos.push({ id: novoId, nome: nome.trim() });
    localStorage.setItem("ccb_alunos_lista", JSON.stringify(listaAlunos));
    alunoAtual = novoId;
    atualizarSelectAlunos();
    trocarAluno();
  }
}

function removerAluno() {
  if (listaAlunos.length <= 1) {
    alert("Você precisa manter pelo menos um aluno cadastrado.");
    return;
  }
  if (confirm("Deseja remover este aluno e suas avaliações?")) {
    listaAlunos = listaAlunos.filter(a => a.id !== alunoAtual);
    delete bancoAvaliacoes[alunoAtual];
    localStorage.setItem("ccb_alunos_lista", JSON.stringify(listaAlunos));
    localStorage.setItem("ccb_violino_db", JSON.stringify(bancoAvaliacoes));
    alunoAtual = listaAlunos[0].id;
    atualizarSelectAlunos();
    trocarAluno();
  }
}

function mudarAba(abaId, btn) {
  document.querySelectorAll(".tab-section").forEach(sec => sec.classList.remove("active"));
  document.querySelectorAll(".nav-item").forEach(item => item.classList.remove("active"));
  document.getElementById(abaId).classList.add("active");
  btn.classList.add("active");

  if (abaId === "tab-dashboard") atualizarDashboard();
  if (abaId === "tab-relatorios") atualizarPreviaHistorico();
}

function filtrarStatus(status, btn) {
  filtroAtual = status;
  document.querySelectorAll(".filtro-btn").forEach(b => b.classList.remove("active"));
  btn.classList.add("active");
  renderizarLicoes();
}

function getRegistro(licaoId) {
  if (!bancoAvaliacoes[alunoAtual]) bancoAvaliacoes[alunoAtual] = {};
  return bancoAvaliacoes[alunoAtual][licaoId] || null;
}

function renderizarLicoes() {
  const metodo = document.getElementById("select-metodo").value;
  const termoBusca = document.getElementById("input-busca").value.toLowerCase().trim();
  const container = document.getElementById("lista-licoes");
  container.innerHTML = "";

  const lista = CATALOGO_METODOS[metodo] || [];
  let aprovadosCount = 0;

  lista.forEach(item => {
    const reg = getRegistro(item.id);
    const status = reg ? reg.status : "Pendente";
    if (status === "Aprovado") aprovadosCount++;

    if (filtroAtual !== "Todos" && status !== filtroAtual) return;
    if (termoBusca && !item.titulo.toLowerCase().includes(termoBusca) && !String(item.pagina).includes(termoBusca) && !item.detalhe.toLowerCase().includes(termoBusca)) return;

    const card = document.createElement("div");
    card.className = `licao-card status-${status}`;
    card.onclick = () => abrirModal(item);

    const obsHtml = reg && reg.obs ? `<div class="licao-obs-preview">📝 "${reg.obs}"</div>` : "";
    const dataHtml = reg && reg.data ? ` • ${reg.data.split('-').reverse().join('/')}` : "";
    const vozHtml = reg && reg.voz && reg.voz !== "N/A" ? ` [${reg.voz}]` : "";

    card.innerHTML = `
      <div class="licao-info">
        <h4>${item.titulo}${vozHtml}</h4>
        <p>Pág. ${item.pagina} • ${item.detalhe}${dataHtml}</p>
        ${obsHtml}
      </div>
      <span class="status-pill">${status}</span>
    `;
    container.appendChild(card);
  });

  document.getElementById("resumo-metodo").innerHTML = `
    <span>Total: ${lista.length} itens</span>
    <span>🟢 Aprovados: ${aprovadosCount} (${Math.round((aprovadosCount / lista.length) * 100)}%)</span>
  `;
}

function abrirModal(item) {
  licaoSelecionada = item;
  const reg = getRegistro(item.id);
  const metodo = document.getElementById("select-metodo").value;

  document.getElementById("modal-titulo").innerText = `${item.titulo} — Pág. ${item.pagina}`;
  document.getElementById("modal-subtitulo").innerText = item.detalhe;

  document.getElementById("box-voz-hino").style.display = metodo === "HINARIO_5" ? "block" : "none";
  document.getElementById("aval-voz").value = reg ? reg.voz : (metodo === "HINARIO_5" ? "Soprano Natural" : "N/A");

  document.getElementById("aval-data").value = reg ? reg.data : new Date().toISOString().split('T')[0];
  document.getElementById("chk-postura").checked = reg ? reg.postura : false;
  document.getElementById("chk-afinacao").checked = reg ? reg.afinacao : false;
  document.getElementById("chk-arcada").checked = reg ? reg.arcada : false;
  document.getElementById("chk-dedilhado").checked = reg ? reg.dedilhado : false;
  document.getElementById("chk-divisao").checked = reg ? reg.divisao : false;
  document.getElementById("aval-status").value = reg ? reg.status : "Aprovado";
  document.getElementById("aval-obs").value = reg ? reg.obs : "";

  document.getElementById("modal-avaliacao").classList.add("open");
}

function fecharModal() {
  document.getElementById("modal-avaliacao").classList.remove("open");
}

function salvarAvaliacao() {
  if (!bancoAvaliacoes[alunoAtual]) bancoAvaliacoes[alunoAtual] = {};
  const metodoNome = document.getElementById("select-metodo").options[document.getElementById("select-metodo").selectedIndex].text.split("—")[0].trim();

  bancoAvaliacoes[alunoAtual][licaoSelecionada.id] = {
    metodo: metodoNome,
    titulo: licaoSelecionada.titulo,
    pagina: licaoSelecionada.pagina,
    voz: document.getElementById("aval-voz").value,
    data: document.getElementById("aval-data").value,
    postura: document.getElementById("chk-postura").checked,
    afinacao: document.getElementById("chk-afinacao").checked,
    arcada: document.getElementById("chk-arcada").checked,
    dedilhado: document.getElementById("chk-dedilhado").checked,
    divisao: document.getElementById("chk-divisao").checked,
    status: document.getElementById("aval-status").value,
    obs: document.getElementById("aval-obs").value.trim()
  };

  localStorage.setItem("ccb_violino_db", JSON.stringify(bancoAvaliacoes));
  fecharModal();
  renderizarLicoes();
}

function atualizarDashboard() {
  const registros = Object.values(bancoAvaliacoes[alunoAtual] || {});
  const total = registros.length;

  let somas = { postura: 0, afinacao: 0, arcada: 0, dedilhado: 0, divisao: 0 };
  let aprovados = 0, repassar = 0;

  registros.forEach(r => {
    if (r.postura) somas.postura++;
    if (r.afinacao) somas.afinacao++;
    if (r.arcada) somas.arcada++;
    if (r.dedilhado) somas.dedilhado++;
    if (r.divisao) somas.divisao++;
    if (r.status === "Aprovado") aprovados++;
    if (r.status === "Repassar") repassar++;
  });

  const pct = total > 0 ? [
    Math.round((somas.postura / total) * 100),
    Math.round((somas.afinacao / total) * 100),
    Math.round((somas.arcada / total) * 100),
    Math.round((somas.dedilhado / total) * 100),
    Math.round((somas.divisao / total) * 100)
  ] :;

  const ctx = document.getElementById("graficoRadar").getContext("2d");
  if (chartRadar) chartRadar.destroy();

  chartRadar = new Chart(ctx, {
    type: "radar",
    data: {
      labels: ["Postura", "Afinação", "Arcada", "Dedilhado", "Divisão"],
      datasets: [{
        label: "Precisão Técnica (%)",
        data: pct,
        backgroundColor: "rgba(30, 58, 95, 0.25)",
        borderColor: "#1e3a5f",
        pointBackgroundColor: "#10b981"
      }]
    },
    options: {
      scales: { r: { min: 0, max: 100, ticks: { stepSize: 25 } } },
      maintainAspectRatio: false
    }
  });

  const diagBox = document.getElementById("texto-diagnostico");
  if (total === 0) {
    diagBox.innerHTML = "<p style='font-size:0.85rem; color:#6b7280;'>Avalie lições ou hinos na aba Estudos para visualizar o diagnóstico técnico.</p>";
  } else {
    const pilares = [
      { nome: "Postura e Empunhadura", valor: pct[0] },
      { nome: "Afinação e Fôrma de Mão", valor: pct[1] },
      { nome: "Arcada e Ponto de Contato", valor: pct[2] },
      { nome: "Dedilhado e Mudança de Posição", valor: pct[3] },
      { nome: "Divisão Rítmica e Solfejo", valor: pct[4] }
    ];
    const fortes = pilares.filter(p => p.valor >= 75).map(p => `${p.nome} (${p.valor}%)`);
    const melhorar = pilares.filter(p => p.valor < 75).map(p => `${p.nome} (${p.valor}%)`);

    diagBox.innerHTML = `
      <div class="diag-item">🟢 <strong>Pontos Fortes:</strong> ${fortes.length ? fortes.join(", ") : "Em desenvolvimento inicial."}</div>
      <div class="diag-item">🟡 <strong>Pontos a Melhorar:</strong> ${melhorar.length ? melhorar.join(", ") : "Excelente equilíbrio técnico em todos os pilares!"}</div>
    `;
  }

  document.getElementById("stats-gerais").innerHTML = `
    <div class="stat-box"><strong>${total}</strong><span>Itens Avaliados</span></div>
    <div class="stat-box"><strong>${aprovados}</strong><span>🟢 Aprovados</span></div>
    <div class="stat-box"><strong>${repassar}</strong><span>🟡 Para Repassar</span></div>
    <div class="stat-box"><strong>${total > 0 ? Math.round((aprovados/total)*100) : 0}%</strong><span>Taxa de Aprovação</span></div>
  `;
}

// Metrônomo Sonoro Simples
function atualizarBPM(val) {
  document.getElementById("bpm-valor").innerText = `${val} BPM`;
  if (metroTocando) {
    pararMetronomo();
    iniciarMetronomo();
  }
}

function toggleMetronomo() {
