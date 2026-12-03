let alunoAtual = "aluno_1";
let filtroAtual = "Todos";
let licaoSelecionada = null;
let chartRadar = null;

// Banco de dados salvo localmente no celular/navegador
let bancoAvaliacoes = JSON.parse(localStorage.getItem("ccb_violino_db")) || {};

// Inicialização ao abrir o app
window.onload = () => {
  renderizarLicoes();
};

function trocarAluno() {
  alunoAtual = document.getElementById("select-aluno").value;
  renderizarLicoes();
  atualizarDashboard();
  atualizarPreviaHistorico();
}

function adicionarNovoAluno() {
  const nome = prompt("Digite o nome do novo aluno de violino:");
  if (nome && nome.trim() !== "") {
    const select = document.getElementById("select-aluno");
    const novoId = "aluno_" + Date.now();
    const opt = document.createElement("option");
    opt.value = novoId;
    opt.text = nome;
    select.add(opt);
    select.value = novoId;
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
  const container = document.getElementById("lista-licoes");
  container.innerHTML = "";

  const lista = CATALOGO_METODOS[metodo] || [];

  lista.forEach(item => {
    const reg = getRegistro(item.id);
    const status = reg ? reg.status : "Pendente";

    if (filtroAtual !== "Todos" && status !== filtroAtual) return;

    const card = document.createElement("div");
    card.className = `licao-card status-${status}`;
    card.onclick = () => abrirModal(item);

    const obsHtml = reg && reg.obs ? `<div class="licao-obs-preview">📝 "${reg.obs}"</div>` : "";
    const dataHtml = reg && reg.data ? ` • Data: ${reg.data.split('-').reverse().join('/')}` : "";

    card.innerHTML = `
      <div class="licao-info">
        <h4>${item.titulo}</h4>
        <p>Pág. ${item.pagina} • ${item.detalhe}${dataHtml}</p>
        ${obsHtml}
      </div>
      <span class="status-pill">${status}</span>
    `;
    container.appendChild(card);
  });
}

// Modal de Avaliação
function abrirModal(item) {
  licaoSelecionada = item;
  const reg = getRegistro(item.id);

  document.getElementById("modal-titulo").innerText = `${item.titulo} (Pág. ${item.pagina})`;
  document.getElementById("modal-subtitulo").innerText = item.detalhe;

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
  const metodoNome = document.getElementById("select-metodo").options[document.getElementById("select-metodo").selectedIndex].text;

  bancoAvaliacoes[alunoAtual][licaoSelecionada.id] = {
    metodo: metodoNome.split("—")[0].trim(),
    titulo: licaoSelecionada.titulo,
    pagina: licaoSelecionada.pagina,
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

// Dashboard e Gráfico de Radar do Violino
function atualizarDashboard() {
  const registros = Object.values(bancoAvaliacoes[alunoAtual] || {});
  const total = registros.length;

  let somas = { postura: 0, afinacao: 0, arcada: 0, dedilhado: 0, divisao: 0 };
  registros.forEach(r => {
    if (r.postura) somas.postura++;
    if (r.afinacao) somas.afinacao++;
    if (r.arcada) somas.arcada++;
    if (r.dedilhado) somas.dedilhado++;
    if (r.divisao) somas.divisao++;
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
      labels: ["Postura/Empunhadura", "Afinação", "Arcada/Sonoridade", "Dedilhado/Posição", "Divisão/Solfejo"],
      datasets: [{
        label: "Aproveitamento Técnico (%)",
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

  // Diagnóstico automático
  const diagBox = document.getElementById("texto-diagnostico");
  if (total === 0) {
    diagBox.innerHTML = "<p>Nenhuma lição avaliada ainda para este aluno.</p>";
    return;
  }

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
    <div class="diag-item">🟢 <strong>Pontos Fortes:</strong> ${fortes.length ? fortes.join(", ") : "Em construção inicial."}</div>
    <div class="diag-item">🟡 <strong>Pontos a Desenvolver:</strong> ${melhorar.length ? melhorar.join(", ") : "Excelente equilíbrio técnico em todos os fundamentos!"}</div>
  `;
}

// Prévia e Exportação PDF / Excel
function atualizarPreviaHistorico() {
  const registros = Object.values(bancoAvaliacoes[alunoAtual] || {});
  const box = document.getElementById("previa-historico");
  if (registros.length === 0) {
    box.innerHTML = "<p style='font-size:0.85rem; color:#6b7280;'>Nenhum registro salvo ainda.</p>";
    return;
  }
  box.innerHTML = registros.map(r => `
    <div style="border-bottom:1px solid #eee; padding:8px 0; font-size:0.85rem;">
      <strong>${r.metodo}</strong> • ${r.titulo} (Pág. ${r.pagina}) — <strong>${r.status}</strong><br>
      <span style="color:#6b7280;">Data: ${r.data.split('-').reverse().join('/')} | Obs: ${r.obs || '-'}</span>
    </div>
  `).join("");
}

function exportarPDF() {
  const { jsPDF } = window.jspdf;
  const doc = new jsPDF();
  const nomeAluno = document.getElementById("select-aluno").options[document.getElementById("select-aluno").selectedIndex].text;
  const registros = Object.values(bancoAvaliacoes[alunoAtual] || {});

  doc.setFontSize(14);
  doc.text("Relatório de Desempenho Musical — CCB (Violino)", 14, 18);
  doc.setFontSize(10);
  doc.text(`Aluno: ${nomeAluno}`, 14, 25);

  const linhas = registros.map(r => [
    r.data.split('-').reverse().join('/'),
    r.metodo,
    `${r.titulo} (Pág. ${r.pagina})`,
    [
      r.postura ? "Postura" : "",
      r.afinacao ? "Afinação" : "",
      r.arcada ? "Arcada" : "",
      r.dedilhado ? "Dedilhado" : "",
      r.divisao ? "Divisão" : ""
    ].filter(Boolean).join(", "),
    r.status,
    r.obs || "-"
  ]);

  doc.autoTable({
    startY: 32,
    head: [["Data", "Método", "Lição / Pág.", "Critérios OK", "Status", "Observações"]],
    body: linhas,
    styles: { fontSize: 8 }
  });

  doc.save(`Relatorio_Violino_${nomeAluno.split(" ")[0]}.pdf`);
}

function exportarExcel() {
  const nomeAluno = document.getElementById("select-aluno").options[document.getElementById("select-aluno").selectedIndex].text;
  const registros = Object.values(bancoAvaliacoes[alunoAtual] || {});

  const dadosPlanilha = registros.map(r => ({
    "Aluno": nomeAluno,
    "Data": r.data.split('-').reverse().join('/'),
    "Método": r.metodo,
    "Lição / Hino": r.titulo,
    "Página": r.pagina,
    "Postura": r.postura ? "Sim" : "Não",
    "Afinação": r.afinacao ? "Sim" : "Não",
    "Arcada": r.arcada ? "Sim" : "Não",
    "Dedilhado": r.dedilhado ? "Sim" : "Não",
    "Divisão/Solfejo": r.divisao ? "Sim" : "Não",
    "Status": r.status,
    "Observações do Instrutor": r.obs
  }));

  const ws = XLSX.utils.json_to_sheet(dadosPlanilha);
  const wb = XLSX.utils.book_new();
