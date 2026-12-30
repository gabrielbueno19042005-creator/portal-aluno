/* ==========================================================================
   Portal do Aluno — Application Logic & Academic Dataset
   ========================================================================== */

const DEFAULT_STUDENT = {
  name: "Gabriel Bueno",
  institution: "Centro Universitário UniNova",
  course: "Análise e Desenvolvimento de Sistemas",
  period: "4º Semestre",
  term: "2026/2",
  shift: "Noturno",
  turma: "Turma ADS-4B",
  ra: "2024.08421-9",
  cpf: "***.482.198-**",
  birthDate: "14/05/2003",
  campus: "Campus Central • Bloco B",
  validity: "03/2027",
  validationCode: "UNV-2026-8421-9X",
  photoDataUrl: ""
};

const ACADEMIC_DATA = {
  notices: [
    {
      day: "08",
      month: "OUT",
      title: "Entrega do Projeto Web Responsivo",
      desc: "Desenvolvimento Web Mobile • Enviar link do repositório no AVA até 23h59.",
      tag: "Entrega"
    },
    {
      day: "14",
      month: "OUT",
      title: "Avaliação P2 — Banco de Dados II",
      desc: "Laboratório 04 • Conteúdo: Normalização, Índices, Views e Stored Procedures.",
      tag: "Prova"
    },
    {
      day: "19",
      month: "OUT",
      title: "Semana de Tecnologia & Inovação",
      desc: "Palestras com certificação de 12 horas complementares no Auditório Principal.",
      tag: "Evento"
    },
    {
      day: "30",
      month: "OUT",
      title: "Renovação da Carteirinha Digital",
      desc: "Seu documento digital permanece ativo automaticamente até 03/2027.",
      tag: "Secretaria"
    }
  ],

  semesters: {
    "2026-2": {
      label: "2026/2 — 4º Semestre",
      subjects: [
        {
          code: "ADS-401",
          name: "Desenvolvimento Web e Mobile",
          professor: "Prof. Me. Ricardo Almeida",
          hours: 80,
          day: "Segunda",
          time: "19:00 – 21:40",
          room: "Lab. Informática 03",
          p1: 9.2,
          p2: 9.5,
          ativ: 9.8,
          absences: 2,
          maxAbsences: 20,
          status: "cursando",
          summary: "Construção de interfaces responsivas mobile-first com HTML5 semântico, CSS moderno, JavaScript ES6+ e boas práticas de UX/UI.",
          topics: [
            "Design responsivo, Grid Layout e Flexbox avançado",
            "Arquitetura de componentes e manipulação de DOM",
            "Acessibilidade (WCAG), performance e PWA",
            "Projeto integrador: Portal Mobile-First"
          ]
        },
        {
          code: "ADS-402",
          name: "Banco de Dados II",
          professor: "Profa. Dra. Camila Ferreira",
          hours: 80,
          day: "Terça",
          time: "19:00 – 21:40",
          room: "Lab. Informática 04",
          p1: 8.5,
          p2: 8.8,
          ativ: 9.0,
          absences: 4,
          maxAbsences: 20,
          status: "cursando",
          summary: "Modelagem avançada relacional e NoSQL, otimização de consultas SQL, transações ACID, triggers e segurança de dados.",
          topics: [
            "Consultas complexas, CTEs e Window Functions",
            "Índices, planos de execução e tuning",
            "Stored Procedures, Triggers e Controle de Concorrência",
            "Introdução a bancos orientados a documentos"
          ]
        },
        {
          code: "ADS-403",
          name: "Engenharia de Software Ágil",
          professor: "Prof. Esp. Lucas Mendonça",
          hours: 60,
          day: "Quarta",
          time: "19:00 – 21:40",
          room: "Sala B-204",
          p1: 9.0,
          p2: 8.7,
          ativ: 9.5,
          absences: 0,
          maxAbsences: 15,
          status: "cursando",
          summary: "Gestão ágil de produtos digitais com Scrum e Kanban, levantamento de requisitos, testes automatizados e entrega contínua.",
          topics: [
            "Histórias de usuário, backlog e estimativas",
            "Sprints, cerimônias Scrum e métricas de fluxo",
            "Qualidade de software, CI/CD e revisão de código"
          ]
        },
        {
          code: "ADS-404",
          name: "Redes de Computadores e Cloud",
          professor: "Prof. Me. Eduardo Santana",
          hours: 80,
          day: "Quinta",
          time: "19:00 – 21:40",
          room: "Lab. Redes 01",
          p1: 7.4,
          p2: 7.8,
          ativ: 8.2,
          absences: 8,
          maxAbsences: 20,
          status: "atencao",
          summary: "Protocolos TCP/IP, roteamento, segurança de redes, containers e fundamentos de computação em nuvem.",
          topics: [
            "Arquitetura TCP/IP, DNS, HTTP/HTTPS e TLS",
            "Sub-redes, firewalls e VPNs corporativas",
            "Deploy em nuvem, containers e escalabilidade"
          ]
        },
        {
          code: "ADS-405",
          name: "Estrutura de Dados Avançada",
          professor: "Profa. Dra. Beatriz Nogueira",
          hours: 80,
          day: "Sexta",
          time: "19:00 – 21:40",
          room: "Lab. Informática 02",
          p1: 9.5,
          p2: 9.1,
          ativ: 9.6,
          absences: 2,
          maxAbsences: 20,
          status: "cursando",
          summary: "Árvores balanceadas, grafos, tabelas hash, análise assintótica de algoritmos e resolução de problemas complexos.",
          topics: [
            "Complexidade assintótica (Big-O) na prática",
            "Árvores binárias de busca, AVL e Heaps",
            "Algoritmos em grafos: BFS, DFS e Dijkstra"
          ]
        }
      ]
    },
    "2026-1": {
      label: "2026/1 — 3º Semestre",
      subjects: [
        { code: "ADS-301", name: "Programação Orientada a Objetos", professor: "Prof. Me. Ricardo Almeida", hours: 80, day: "Concluída", time: "2026/1", room: "Bloco B", p1: 9.0, p2: 9.4, ativ: 9.5, absences: 2, maxAbsences: 20, status: "aprovado", summary: "Encapsulamento, herança, polimorfismo, interfaces e padrões de projeto.", topics: ["Pilares da POO", "SOLID e Clean Code", "Padrões GoF essenciais"] },
        { code: "ADS-302", name: "Banco de Dados I", professor: "Profa. Dra. Camila Ferreira", hours: 80, day: "Concluída", time: "2026/1", room: "Bloco B", p1: 8.6, p2: 8.9, ativ: 9.2, absences: 4, maxAbsences: 20, status: "aprovado", summary: "Modelagem conceitual MER/DER, modelo relacional e linguagem SQL padrão.", topics: ["MER e DER", "DDL e DML", "Joins e agregações"] },
        { code: "ADS-303", name: "Interação Humano-Computador", professor: "Profa. Me. Renata Costa", hours: 60, day: "Concluída", time: "2026/1", room: "Bloco A", p1: 9.4, p2: 9.6, ativ: 10.0, absences: 0, maxAbsences: 15, status: "aprovado", summary: "Princípios de usabilidade, prototipação de interfaces e testes com usuários.", topics: ["Heurísticas de Nielsen", "Wireframes e Figma", "Design Systems"] },
        { code: "ADS-304", name: "Sistemas Operacionais", professor: "Prof. Me. Eduardo Santana", hours: 80, day: "Concluída", time: "2026/1", room: "Lab. 01", p1: 8.0, p2: 8.2, ativ: 8.5, absences: 6, maxAbsences: 20, status: "aprovado", summary: "Gerenciamento de processos, threads, memória virtual e sistemas de arquivos.", topics: ["Processos e Threads", "Escalonamento", "Linux e Shell"] }
      ]
    },
    "2025-2": {
      label: "2025/2 — 2º Semestre",
      subjects: [
        { code: "ADS-201", name: "Algoritmos e Programação II", professor: "Profa. Dra. Beatriz Nogueira", hours: 80, day: "Concluída", time: "2025/2", room: "Lab. 02", p1: 8.8, p2: 9.0, ativ: 9.2, absences: 2, maxAbsences: 20, status: "aprovado", summary: "Modularização, ponteiros, recursividade e estruturas lineares.", topics: ["Funções e escopo", "Recursão", "Listas, pilhas e filas"] },
        { code: "ADS-202", name: "Arquitetura de Computadores", professor: "Prof. Esp. Marcos Vinicius", hours: 60, day: "Concluída", time: "2025/2", room: "Sala B-102", p1: 8.2, p2: 8.5, ativ: 8.8, absences: 4, maxAbsences: 15, status: "aprovado", summary: "Organização de CPU, memória cache, barramentos e representação binária.", topics: ["Álgebra Booleana", "Pipeline e Cache", "Arquitetura Von Neumann"] },
        { code: "ADS-203", name: "Probabilidade e Estatística", professor: "Prof. Me. Tiago Oliveira", hours: 60, day: "Concluída", time: "2025/2", room: "Sala A-105", p1: 7.9, p2: 8.4, ativ: 9.0, absences: 4, maxAbsences: 15, status: "aprovado", summary: "Estatística descritiva, distribuições de probabilidade e análise de dados.", topics: ["Medidas de tendência", "Distribuição Normal", "Correlação e regressão"] }
      ]
    },
    "2025-1": {
      label: "2025/1 — 1º Semestre",
      subjects: [
        { code: "ADS-101", name: "Lógica de Programação", professor: "Prof. Me. Ricardo Almeida", hours: 80, day: "Concluída", time: "2025/1", room: "Lab. 01", p1: 9.2, p2: 9.5, ativ: 9.8, absences: 0, maxAbsences: 20, status: "aprovado", summary: "Fundamentos de raciocínio lógico, variáveis, condicionais e laços.", topics: ["Fluxogramas", "Estruturas condicionais", "Vetores e matrizes"] },
        { code: "ADS-102", name: "Fundamentos de Web (HTML & CSS)", professor: "Profa. Me. Renata Costa", hours: 60, day: "Concluída", time: "2025/1", room: "Lab. 03", p1: 9.5, p2: 9.7, ativ: 10.0, absences: 0, maxAbsences: 15, status: "aprovado", summary: "Estruturação semântica de documentos web e estilização moderna.", topics: ["HTML5 Semântico", "Box Model e Flexbox", "Publicação web"] },
        { code: "ADS-103", name: "Matemática Discreta", professor: "Prof. Me. Tiago Oliveira", hours: 60, day: "Concluída", time: "2025/1", room: "Sala A-101", p1: 8.1, p2: 8.6, ativ: 8.9, absences: 2, maxAbsences: 15, status: "aprovado", summary: "Teoria dos conjuntos, lógica proposicional, relações e combinatória.", topics: ["Tabela-verdade", "Conjuntos e funções", "Indução matemática"] }
      ]
    }
  }
};

const VIEW_META = {
  home: {
    mobileTitle: "Início",
    desktopTitle: "Visão Geral",
    subtitle: "Acompanhe seu desempenho acadêmico e sua rotina na faculdade"
  },
  disciplinas: {
    mobileTitle: "Disciplinas",
    desktopTitle: "Disciplinas e Grade",
    subtitle: "Consulte suas matérias, horários semanais, professores e ementas"
  },
  boletim: {
    mobileTitle: "Boletim",
    desktopTitle: "Boletim Acadêmico",
    subtitle: "Visualize suas notas, médias parciais, faltas e histórico por semestre"
  },
  carteirinha: {
    mobileTitle: "Carteirinha",
    desktopTitle: "Carteira Estudantil Digital",
    subtitle: "Documento oficial de identificação estudantil com QR Code de validação"
  }
};

// State
let student = loadStudent();
let currentView = "home";
let currentSubjectFilter = "all";
let currentSubjectMode = "cards";
let currentSemesterKey = "2026-2";
let pendingPhotoDataUrl = null;

// ==========================================================================
// Helpers
// ==========================================================================

function loadStudent() {
  try {
    const saved = localStorage.getItem("portal_aluno_student_v1");
    return saved ? { ...DEFAULT_STUDENT, ...JSON.parse(saved) } : { ...DEFAULT_STUDENT };
  } catch {
    return { ...DEFAULT_STUDENT };
  }
}

function saveStudent() {
  try {
    localStorage.setItem("portal_aluno_student_v1", JSON.stringify(student));
  } catch {
    // Ignore storage quota errors if image is huge
  }
}

function calcAvg(s) {
  return Number((s.p1 * 0.4 + s.p2 * 0.4 + s.ativ * 0.2).toFixed(1));
}

function calcFreq(s) {
  const totalClasses = s.hours; // 1 falta = 1h/aula equivalente
  return Math.max(0, Math.round(((totalClasses - s.absences) / totalClasses) * 100));
}

function formatGrade(n) {
  return n.toFixed(1).replace(".", ",");
}

function getInitials(name) {
  const parts = (name || "AL").trim().split(/\s+/);
  return ((parts[0]?.[0] || "") + (parts[parts.length - 1]?.[0] || "")).toUpperCase() || "AL";
}

function getInstitutionShort(inst) {
  const words = (inst || "UniNova").trim().split(/\s+/);
  return words[words.length - 1] || "UniNova";
}

function brDateToIso(brDate) {
  const match = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec((brDate || "").trim());
  if (!match) return "2003-05-14";
  return `${match[3]}-${match[2]}-${match[1]}`;
}

function isoDateToBr(isoDate) {
  const match = /^(\d{4})-(\d{2})-(\d{2})$/.exec((isoDate || "").trim());
  if (!match) return DEFAULT_STUDENT.birthDate;
  return `${match[3]}/${match[2]}/${match[1]}`;
}

function getTermYear(term) {
  const match = /(\d{4})/.exec(term || "");
  return match ? match[1] : "2026";
}

function getStatusBadge(status) {
  if (status === "aprovado") return `<span class="badge badge-success">Aprovado</span>`;
  if (status === "atencao") return `<span class="badge badge-warning">Atenção Faltas</span>`;
  return `<span class="badge badge-info">Cursando</span>`;
}

function showToast(message) {
  const container = document.getElementById("toastContainer");
  const el = document.createElement("div");
  el.className = "toast";
  el.textContent = message;
  container.appendChild(el);
  setTimeout(() => {
    el.style.opacity = "0";
    el.style.transition = "opacity 0.25s ease";
    setTimeout(() => el.remove(), 260);
  }, 2400);
}

// Deterministic decorative QR-like SVG matrix based on validation code
function generateQrSvg(seedText) {
  const size = 21;
  let hash = 2166136261;
  for (let i = 0; i < seedText.length; i++) {
    hash ^= seedText.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }

  const isFinder = (r, c) => {
    const inBox = (br, bc) => r >= br && r < br + 7 && c >= bc && c < bc + 7;
    return inBox(0, 0) || inBox(0, size - 7) || inBox(size - 7, 0);
  };

  const finderCell = (r, c) => {
    const lr = r >= size - 7 ? r - (size - 7) : r;
    const lc = c >= size - 7 ? c - (size - 7) : c;
    if (lr === 0 || lr === 6 || lc === 0 || lc === 6) return true;
    if (lr >= 2 && lr <= 4 && lc >= 2 && lc <= 4) return true;
    return false;
  };

  let rects = "";
  for (let r = 0; r < size; r++) {
    for (let c = 0; c < size; c++) {
      let filled = false;
      if (isFinder(r, c)) {
        filled = finderCell(r, c);
      } else if ((r === 7 && c < 8) || (c === 7 && r < 8) || (r === 7 && c >= size - 8) || (c === size - 8 && r < 8) || (r === size - 8 && c < 8) || (c === 7 && r >= size - 8)) {
        filled = false;
      } else {
        hash = Math.imul(hash ^ (r * 31 + c * 17), 16777619) >>> 0;
        filled = (hash % 100) < 48;
      }
      if (filled) {
        rects += `<rect x="${c}" y="${r}" width="1" height="1" rx="0.15" fill="#0f172a"/>`;
      }
    }
  }

  return `<svg viewBox="0 0 ${size} ${size}" xmlns="http://www.w3.org/2000/svg" shape-rendering="crispEdges">${rects}</svg>`;
}

function generateBarcodeBars(seedText) {
  let html = "";
  for (let i = 0; i < 42; i++) {
    const code = seedText.charCodeAt(i % seedText.length) + i * 7;
    const w = (code % 3) + 1;
    const dark = i % 2 === 0 ? "#0f172a" : "transparent";
    html += `<span style="width:${w}px;background:${dark};display:block;"></span>`;
  }
  return html;
}

// ==========================================================================
// Render Student Profile Everywhere
// ==========================================================================

function renderStudentProfile() {
  const fieldMap = {
    name: student.name,
    institution: student.institution,
    institutionShort: getInstitutionShort(student.institution),
    course: student.course,
    period: `${student.period} • ${student.term}`,
    periodShort: student.period,
    semesterBadge: `${student.term} • ${student.period}`,
    shift: `${student.shift} • ${student.turma}`,
    shiftShort: student.shift,
    ra: `RA ${student.ra}`,
    raClean: student.ra,
    cpf: student.cpf,
    birthDate: student.birthDate,
    campus: student.campus,
    validity: student.validity,
    cieBadge: `CIE ${getTermYear(student.term)}`
  };

  document.querySelectorAll("[data-field]").forEach((el) => {
    const key = el.getAttribute("data-field");
    if (fieldMap[key] !== undefined) {
      el.textContent = fieldMap[key];
    }
  });

  const initials = getInitials(student.name);
  document.querySelectorAll("[data-avatar]").forEach((el) => {
    el.textContent = initials;
    if (student.photoDataUrl) {
      el.style.backgroundImage = `url("${student.photoDataUrl}")`;
      el.classList.add("has-photo");
    } else {
      el.style.backgroundImage = "";
      el.classList.remove("has-photo");
    }
  });

  // Update QR & Barcode
  const qrMarkup = generateQrSvg(`${student.validationCode}|${student.ra}|${student.name}`);
  const qrEl = document.getElementById("studentQrCode");
  if (qrEl) qrEl.innerHTML = qrMarkup;

  const barcodeEl = document.getElementById("studentBarcode");
  if (barcodeEl) barcodeEl.innerHTML = generateBarcodeBars(student.ra + student.validationCode);
}

// ==========================================================================
// Render Home Dashboard
// ==========================================================================

function renderDashboard() {
  const activeSubjects = ACADEMIC_DATA.semesters["2026-2"].subjects;

  // Calculate dynamic CR across all semesters
  const allSubjects = Object.values(ACADEMIC_DATA.semesters).flatMap((sem) => sem.subjects);
  const avgAll = allSubjects.reduce((acc, s) => acc + calcAvg(s), 0) / allSubjects.length;
  const freqAll = Math.round(activeSubjects.reduce((acc, s) => acc + calcFreq(s), 0) / activeSubjects.length);

  document.getElementById("kpiCr").textContent = formatGrade(avgAll);
  document.getElementById("kpiFreq").textContent = `${freqAll}%`;
  document.getElementById("kpiActiveCount").textContent = String(activeSubjects.length);

  // Render Next Classes
  const classesContainer = document.getElementById("homeClassesList");
  classesContainer.innerHTML = activeSubjects
    .slice(0, 4)
    .map(
      (s, idx) => `
      <div class="timeline-item ${idx === 0 ? "highlight" : ""}">
        <div class="timeline-time">
          <span class="timeline-day">${s.day.slice(0, 3)}</span>
          <span class="timeline-hour">${s.time.split("–")[0].trim()}</span>
        </div>
        <div class="timeline-info">
          <strong>${s.name}</strong>
          <div class="timeline-meta">
            <span>${s.room}</span>
            <span>•</span>
            <span>${s.professor}</span>
          </div>
        </div>
      </div>
    `
    )
    .join("");

  // Render Notices
  const noticesContainer = document.getElementById("homeNoticesList");
  noticesContainer.innerHTML = ACADEMIC_DATA.notices
    .map(
      (n) => `
      <article class="notice-card">
        <div class="notice-date-box">
          <strong>${n.day}</strong>
          <span>${n.month}</span>
        </div>
        <div class="notice-content">
          <strong>${n.title}</strong>
          <p>${n.desc}</p>
        </div>
      </article>
    `
    )
    .join("");
}

// ==========================================================================
// Render Disciplinas & Weekly Schedule
// ==========================================================================

function getAllSubjectsList() {
  return [
    ...ACADEMIC_DATA.semesters["2026-2"].subjects,
    ...ACADEMIC_DATA.semesters["2026-1"].subjects
  ];
}

function renderSubjects() {
  const query = (document.getElementById("subjectSearch").value || "").trim().toLowerCase();
  const list = getAllSubjectsList().filter((s) => {
    const matchFilter = currentSubjectFilter === "all" || s.status === currentSubjectFilter;
    const matchQuery =
      !query ||
      s.name.toLowerCase().includes(query) ||
      s.professor.toLowerCase().includes(query) ||
      s.code.toLowerCase().includes(query);
    return matchFilter && matchQuery;
  });

  const grid = document.getElementById("subjectsGrid");

  if (list.length === 0) {
    grid.innerHTML = `
      <div class="panel" style="grid-column: 1 / -1; text-align:center; padding: 32px;">
        <strong style="display:block; margin-bottom:6px;">Nenhuma disciplina encontrada</strong>
        <p style="color:var(--text-muted); font-size:0.85rem;">Tente ajustar os filtros ou limpar o campo de busca.</p>
      </div>
    `;
    return;
  }

  grid.innerHTML = list
    .map((s) => {
      const avg = calcAvg(s);
      const freq = calcFreq(s);
      const isWarn = freq < 85 || s.status === "atencao";
      return `
        <article class="subject-card" data-subject-code="${s.code}" tabindex="0" role="button">
          <div class="subject-card-top">
            <span class="mono-tag">${s.code}</span>
            ${getStatusBadge(s.status)}
          </div>
          <div>
            <h3 class="subject-title">${s.name}</h3>
            <p class="subject-prof">${s.professor}</p>
          </div>
          <div class="subject-meta-pills">
            <span>🕒 ${s.day} • ${s.time}</span>
            <span>📍 ${s.room}</span>
            <span>📚 ${s.hours}h</span>
          </div>
          <div class="subject-metrics">
            <div class="freq-block">
              <div class="freq-head">
                <span>Frequência (${s.absences}/${s.maxAbsences} faltas)</span>
                <strong>${freq}%</strong>
              </div>
              <div class="progress-track">
                <div class="progress-fill ${isWarn ? "warn" : ""}" style="width:${freq}%"></div>
              </div>
            </div>
            <div class="grade-pill-box">
              <span>Média</span>
              <strong>${formatGrade(avg)}</strong>
            </div>
          </div>
        </article>
      `;
    })
    .join("");

  // Attach click handlers for detail modal
  grid.querySelectorAll(".subject-card").forEach((card) => {
    const open = () => openSubjectModal(card.getAttribute("data-subject-code"));
    card.addEventListener("click", open);
    card.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        open();
      }
    });
  });

  renderSchedule();
}

function renderSchedule() {
  const days = ["Segunda", "Terça", "Quarta", "Quinta", "Sexta"];
  const active = ACADEMIC_DATA.semesters["2026-2"].subjects;
  const container = document.getElementById("scheduleContainer");

  container.innerHTML = `
    <div class="schedule-grid">
      ${days
        .map((day) => {
          const daySubjects = active.filter((s) => s.day === day);
          return `
            <div class="day-column">
              <div class="day-column-title">
                <span>${day}-feira</span>
                <span class="mono" style="font-size:0.74rem; color:var(--text-muted)">${daySubjects.length} aula</span>
              </div>
              ${daySubjects
                .map(
                  (s) => `
                  <div class="schedule-slot">
                    <span class="slot-time">${s.time}</span>
                    <strong>${s.name}</strong>
                    <small>${s.room} • ${s.professor}</small>
                  </div>
                `
                )
                .join("")}
            </div>
          `;
        })
        .join("")}
    </div>
  `;
}

function openSubjectModal(code) {
  const s = getAllSubjectsList().find((item) => item.code === code);
  if (!s) return;

  const avg = calcAvg(s);
  const freq = calcFreq(s);

  document.getElementById("subjectModalCode").textContent = s.code;
  document.getElementById("subjectModalTitle").textContent = s.name;
  document.getElementById("subjectModalBody").innerHTML = `
    <div class="detail-grid">
      <div class="detail-box">
        <span>Professor(a)</span>
        <strong>${s.professor}</strong>
      </div>
      <div class="detail-box">
        <span>Horário e Sala</span>
        <strong>${s.day} • ${s.room}</strong>
      </div>
      <div class="detail-box">
        <span>Notas (P1 / P2 / Ativ.)</span>
        <strong class="mono">${formatGrade(s.p1)} / ${formatGrade(s.p2)} / ${formatGrade(s.ativ)}</strong>
      </div>
      <div class="detail-box">
        <span>Média e Frequência</span>
        <strong class="mono">${formatGrade(avg)} • ${freq}%</strong>
      </div>
    </div>
    <h4 class="detail-section-title">Ementa Resumida</h4>
    <p class="detail-text">${s.summary}</p>
    <h4 class="detail-section-title">Tópicos do Plano de Ensino</h4>
    <ul class="syllabus-list">
      ${s.topics.map((t) => `<li>${t}</li>`).join("")}
    </ul>
  `;

  document.getElementById("subjectModal").classList.remove("hidden");
}

// ==========================================================================
// Render Boletim
// ==========================================================================

function renderBoletim() {
  const sem = ACADEMIC_DATA.semesters[currentSemesterKey];
  if (!sem) return;

  const subjects = sem.subjects;
  const avgSem = subjects.reduce((acc, s) => acc + calcAvg(s), 0) / subjects.length;
  const freqSem = Math.round(subjects.reduce((acc, s) => acc + calcFreq(s), 0) / subjects.length);
  const totalHours = subjects.reduce((acc, s) => acc + s.hours, 0);
  const totalAbsences = subjects.reduce((acc, s) => acc + s.absences, 0);

  // Summary strip
  document.getElementById("boletimSummary").innerHTML = `
    <div class="summary-tile">
      <span>Média do Semestre</span>
      <strong style="color:var(--brand-600)">${formatGrade(avgSem)}</strong>
    </div>
    <div class="summary-tile">
      <span>Frequência Média</span>
      <strong style="color:var(--success)">${freqSem}%</strong>
    </div>
    <div class="summary-tile">
      <span>Carga Horária</span>
      <strong>${totalHours}h</strong>
    </div>
    <div class="summary-tile">
      <span>Total de Faltas</span>
      <strong>${totalAbsences}</strong>
    </div>
  `;

  // Performance Bar Chart
  document.getElementById("boletimChart").innerHTML = subjects
    .map((s) => {
      const avg = calcAvg(s);
      const pct = Math.min(100, Math.round(avg * 10));
      const colorClass = avg >= 8.5 ? "high" : avg < 7.5 ? "warn" : "";
      return `
        <div class="chart-row">
          <span class="chart-label">${s.name}</span>
          <div class="chart-track">
            <div class="chart-fill ${colorClass}" style="width:${pct}%"></div>
          </div>
          <span class="chart-val">${formatGrade(avg)}</span>
        </div>
      `;
    })
    .join("");

  // Desktop Table
  document.getElementById("boletimTableBody").innerHTML = subjects
    .map((s) => {
      const avg = calcAvg(s);
      const freq = calcFreq(s);
      return `
        <tr>
          <td>
            <strong>${s.name}</strong>
            <div style="font-size:0.74rem; color:var(--text-muted); margin-top:2px;">${s.code} • ${s.professor}</div>
          </td>
          <td class="num">${formatGrade(s.p1)}</td>
          <td class="num">${formatGrade(s.p2)}</td>
          <td class="num">${formatGrade(s.ativ)}</td>
          <td class="num grade-strong">${formatGrade(avg)}</td>
          <td class="num">${s.absences}</td>
          <td class="num">${freq}%</td>
          <td>${getStatusBadge(s.status)}</td>
        </tr>
      `;
    })
    .join("");

  // Mobile Grade Cards
  document.getElementById("boletimMobileList").innerHTML = subjects
    .map((s) => {
      const avg = calcAvg(s);
      const freq = calcFreq(s);
      return `
        <article class="mobile-grade-card">
          <div class="mg-top">
            <div>
              <strong>${s.name}</strong>
              <span class="mg-code">${s.code} • ${s.hours}h</span>
            </div>
            ${getStatusBadge(s.status)}
          </div>
          <div class="mg-grid">
            <div class="mg-cell">
              <span>P1</span>
              <strong>${formatGrade(s.p1)}</strong>
            </div>
            <div class="mg-cell">
              <span>P2</span>
              <strong>${formatGrade(s.p2)}</strong>
            </div>
            <div class="mg-cell">
              <span>Ativ.</span>
              <strong>${formatGrade(s.ativ)}</strong>
            </div>
            <div class="mg-cell avg">
              <span>Média</span>
              <strong>${formatGrade(avg)}</strong>
            </div>
          </div>
          <div class="mg-foot">
            <span>Faltas: <strong>${s.absences}</strong> de ${s.maxAbsences}</span>
            <span>Frequência: <strong>${freq}%</strong></span>
          </div>
        </article>
      `;
    })
    .join("");
}

// ==========================================================================
// Navigation & Interactions
// ==========================================================================

function switchView(viewName) {
  if (!VIEW_META[viewName]) return;
  currentView = viewName;

  document.querySelectorAll(".view").forEach((v) => {
    v.classList.toggle("active", v.id === `view-${viewName}`);
  });

  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.classList.toggle("active", btn.getAttribute("data-view") === viewName);
  });

  const meta = VIEW_META[viewName];
  document.getElementById("pageTitle").textContent = meta.mobileTitle;
  document.getElementById("desktopPageTitle").textContent = meta.desktopTitle;
  document.getElementById("desktopPageSubtitle").textContent = meta.subtitle;

  window.scrollTo({ top: 0, behavior: "smooth" });
}

function initTheme() {
  const saved = localStorage.getItem("portal_aluno_theme");
  if (saved === "dark") {
    document.documentElement.setAttribute("data-theme", "dark");
  }

  document.getElementById("themeToggle").addEventListener("click", () => {
    const isDark = document.documentElement.getAttribute("data-theme") === "dark";
    const next = isDark ? "light" : "dark";
    document.documentElement.setAttribute("data-theme", next);
    localStorage.setItem("portal_aluno_theme", next);
  });
}

function openProfileModal() {
  pendingPhotoDataUrl = student.photoDataUrl;
  document.getElementById("inputName").value = student.name;
  document.getElementById("inputInstitution").value = student.institution;
  document.getElementById("inputCourse").value = student.course;

  const periodSelect = document.getElementById("inputPeriod");
  if (![...periodSelect.options].some((o) => o.value === student.period)) {
    const opt = document.createElement("option");
    opt.value = student.period;
    opt.textContent = student.period;
    periodSelect.appendChild(opt);
  }
  periodSelect.value = student.period;

  document.getElementById("inputTerm").value = student.term || DEFAULT_STUDENT.term;
  document.getElementById("inputShift").value = student.shift;
  document.getElementById("inputBirthDate").value = brDateToIso(student.birthDate);
  document.getElementById("inputRa").value = student.ra;
  document.getElementById("inputCampus").value = student.campus;

  const preview = document.getElementById("formAvatarPreview");
  preview.textContent = getInitials(student.name);
  if (pendingPhotoDataUrl) {
    preview.style.backgroundImage = `url("${pendingPhotoDataUrl}")`;
    preview.classList.add("has-photo");
  } else {
    preview.style.backgroundImage = "";
    preview.classList.remove("has-photo");
  }

  document.getElementById("editProfileModal").classList.remove("hidden");
}

function openFullscreenId() {
  const frontClone = document.querySelector(".id-card-front").cloneNode(true);
  const slot = document.getElementById("fullscreenCardSlot");
  slot.innerHTML = "";
  slot.appendChild(frontClone);

  document.getElementById("fullscreenQrCode").innerHTML = generateQrSvg(
    `${student.validationCode}|${student.ra}|${student.name}`
  );
  document.getElementById("fullscreenValidationCode").textContent = student.validationCode;
  document.getElementById("idFullscreenModal").classList.remove("hidden");
}

function closeAllModals() {
  document.querySelectorAll(".modal-backdrop").forEach((m) => m.classList.add("hidden"));
}

// ==========================================================================
// PWA — Service Worker, Offline Indicator & Install Prompt
// ==========================================================================

function initPwa() {
  // 1. Register Service Worker for 100% offline local caching
  if ("serviceWorker" in navigator) {
    const registerSw = () => {
      navigator.serviceWorker.register("./sw.js").catch(() => {
        // Silently ignore on unsupported schemes (e.g., file://)
      });
    };
    if (document.readyState === "complete") {
      registerSw();
    } else {
      window.addEventListener("load", registerSw);
    }
  }

  // 2. Offline / Online indicator
  const offlineBadge = document.getElementById("offlineBadge");
  const syncNetworkStatus = (notify) => {
    const isOffline = !navigator.onLine;
    if (offlineBadge) offlineBadge.classList.toggle("hidden", !isOffline);
    if (notify) {
      showToast(
        isOffline
          ? "Modo offline ativo — app funcionando localmente!"
          : "Conexão restabelecida."
      );
    }
  };
  syncNetworkStatus(false);
  window.addEventListener("offline", () => syncNetworkStatus(true));
  window.addEventListener("online", () => syncNetworkStatus(true));

  // 3. Install App button (Android / Desktop Chrome + iOS Safari fallback)
  const installBtn = document.getElementById("installAppBtn");
  if (!installBtn) return;

  const isStandalone =
    window.matchMedia("(display-mode: standalone)").matches ||
    window.navigator.standalone === true;

  if (isStandalone) return;

  let deferredPrompt = null;

  window.addEventListener("beforeinstallprompt", (e) => {
    e.preventDefault();
    deferredPrompt = e;
    installBtn.classList.remove("hidden");
  });

  window.addEventListener("appinstalled", () => {
    deferredPrompt = null;
    installBtn.classList.add("hidden");
    showToast("App instalado! Agora funciona offline.");
  });

  const isIos = /iphone|ipad|ipod/i.test(navigator.userAgent);
  if (isIos) {
    installBtn.classList.remove("hidden");
  }

  installBtn.addEventListener("click", async () => {
    if (deferredPrompt) {
      deferredPrompt.prompt();
      const { outcome } = await deferredPrompt.userChoice;
      if (outcome === "accepted") {
        installBtn.classList.add("hidden");
      }
      deferredPrompt = null;
    } else if (isIos) {
      document.getElementById("iosInstallModal").classList.remove("hidden");
    }
  });
}

// ==========================================================================
// Bootstrap Events
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  initTheme();
  initPwa();
  renderStudentProfile();
  renderDashboard();
  renderSubjects();
  renderBoletim();

  // Navigation buttons
  document.querySelectorAll("[data-view]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.getAttribute("data-view")));
  });

  document.querySelectorAll("[data-goto]").forEach((btn) => {
    btn.addEventListener("click", () => switchView(btn.getAttribute("data-goto")));
  });

  // Subjects filters & mode switch
  document.querySelectorAll("[data-disc-mode]").forEach((btn) => {
    btn.addEventListener("click", () => {
      currentSubjectMode = btn.getAttribute("data-disc-mode");
      document.querySelectorAll("[data-disc-mode]").forEach((b) => {
        const active = b === btn;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      const isCards = currentSubjectMode === "cards";
      document.getElementById("subjectsGrid").classList.toggle("hidden", !isCards);
      document.getElementById("subjectFilters").classList.toggle("hidden", !isCards);
      document.getElementById("scheduleContainer").classList.toggle("hidden", isCards);
    });
  });

  document.querySelectorAll("#subjectFilters .chip").forEach((chip) => {
    chip.addEventListener("click", () => {
      currentSubjectFilter = chip.getAttribute("data-filter");
      document.querySelectorAll("#subjectFilters .chip").forEach((c) => c.classList.remove("active"));
      chip.classList.add("active");
      renderSubjects();
    });
  });

  document.getElementById("subjectSearch").addEventListener("input", renderSubjects);

  // Boletim controls
  document.getElementById("semesterSelect").addEventListener("change", (e) => {
    currentSemesterKey = e.target.value;
    renderBoletim();
  });

  document.getElementById("printBoletimBtn").addEventListener("click", () => {
    window.print();
  });

  // Carteirinha 3D flip
  const cardInner = document.getElementById("idCardInner");
  const toggleFlip = () => cardInner.classList.toggle("is-flipped");
  document.getElementById("idCardContainer").addEventListener("click", toggleFlip);
  document.getElementById("flipCardBtn").addEventListener("click", toggleFlip);

  document.getElementById("fullscreenIdBtn").addEventListener("click", openFullscreenId);

  document.getElementById("copyCodeBtn").addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(student.validationCode);
      showToast("Código de validação copiado!");
    } catch {
      showToast(`Código: ${student.validationCode}`);
    }
  });

  // Profile modal
  document.querySelectorAll("[data-open-profile]").forEach((btn) => {
    btn.addEventListener("click", openProfileModal);
  });

  document.getElementById("photoInput").addEventListener("change", (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      pendingPhotoDataUrl = reader.result;
      const preview = document.getElementById("formAvatarPreview");
      preview.style.backgroundImage = `url("${pendingPhotoDataUrl}")`;
      preview.classList.add("has-photo");
    };
    reader.readAsDataURL(file);
  });

  document.getElementById("profileForm").addEventListener("submit", (e) => {
    e.preventDefault();
    student.name = document.getElementById("inputName").value.trim() || DEFAULT_STUDENT.name;
    student.institution = document.getElementById("inputInstitution").value.trim() || DEFAULT_STUDENT.institution;
    student.course = document.getElementById("inputCourse").value.trim() || DEFAULT_STUDENT.course;
    student.period = document.getElementById("inputPeriod").value || DEFAULT_STUDENT.period;
    student.term = document.getElementById("inputTerm").value.trim() || DEFAULT_STUDENT.term;
    student.shift = document.getElementById("inputShift").value;
    student.birthDate = isoDateToBr(document.getElementById("inputBirthDate").value);
    student.ra = document.getElementById("inputRa").value.trim() || DEFAULT_STUDENT.ra;
    student.campus = document.getElementById("inputCampus").value.trim() || DEFAULT_STUDENT.campus;
    student.photoDataUrl = pendingPhotoDataUrl || "";

    saveStudent();
    renderStudentProfile();
    closeAllModals();
    showToast("Dados do aluno atualizados!");
  });

  document.getElementById("resetProfileBtn").addEventListener("click", () => {
    student = { ...DEFAULT_STUDENT };
    pendingPhotoDataUrl = "";
    saveStudent();
    renderStudentProfile();
    closeAllModals();
    showToast("Dados padrão restaurados.");
  });

  // Close modals
  document.querySelectorAll("[data-close-modal]").forEach((btn) => {
    btn.addEventListener("click", closeAllModals);
  });

  document.querySelectorAll(".modal-backdrop").forEach((backdrop) => {
    backdrop.addEventListener("click", (e) => {
      if (e.target === backdrop) closeAllModals();
    });
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") closeAllModals();
  });
});
