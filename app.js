<<<<<<< HEAD
const GOOGLE_DRIVE_API_URL = "https://script.google.com/macros/s/AKfycbwMAAhs1nHyD4ERxRUAwjetmu5dCJrMgQ3ex0R3gSWA1zl9GYJ2x3LvUOeUDJ7Rr8aNMA/exec";
=======
const GOOGLE_DRIVE_API_URL = "https://script.google.com/macros/s/AKfycby9qndITMXtzo2aJGi4guN57WE4riXwwNm2xpZ1-9kpJlUIoY-oiY20qyYXZ_zwMkgpBg/exec";
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.0.0/firebase-app.js";
import {
  getAuth, signInWithEmailAndPassword, signOut, onAuthStateChanged,
  createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-auth.js";
import {
  getFirestore, collection, doc, getDoc, setDoc, addDoc, updateDoc, deleteDoc,
  onSnapshot, query, orderBy, serverTimestamp, limit
} from "https://www.gstatic.com/firebasejs/12.0.0/firebase-firestore.js";
import { firebaseConfig } from "./firebase-config.js";

const primaryApp = initializeApp(firebaseConfig);
const auth = getAuth(primaryApp);
const db = getFirestore(primaryApp);

const secondaryApp = initializeApp(firebaseConfig, "UserManagementApp");
const secondaryAuth = getAuth(secondaryApp);

const state = {
  user: null,
  profile: null,
  documents: [],
  companies: [],
  logs: [],
  users: [],
  unsubscribers: [],
  confirmAction: null
};

const $ = (id) => document.getElementById(id);
const elements = {
  authScreen: $("authScreen"), application: $("application"), loginForm: $("loginForm"),
  loginEmail: $("loginEmail"), loginPassword: $("loginPassword"), authMessage: $("authMessage"),
  showPassword: $("showPassword"), logoutButton: $("logoutButton"), sidebar: $("sidebar"),
  menuButton: $("menuButton"), themeButton: $("themeButton"), currentPageTitle: $("currentPageTitle"),
  loggedUserName: $("loggedUserName"), loggedUserRole: $("loggedUserRole"), userInitial: $("userInitial"),
  notificationButton: $("notificationButton"), notificationBadge: $("notificationBadge"),
  toast: $("toast"), loadingOverlay: $("loadingOverlay"), loadingText: $("loadingText"),
  confirmModal: $("confirmModal"), confirmTitle: $("confirmTitle"), confirmMessage: $("confirmMessage"),
  cancelConfirm: $("cancelConfirm"), acceptConfirm: $("acceptConfirm")
};

initialize();

function initialize() {
  loadTheme();
  bindStaticEvents();

  onAuthStateChanged(auth, async (user) => {
    clearRealtimeListeners();

    if (!user) {
      state.user = null;
      state.profile = null;
      elements.application.classList.add("hidden");
      elements.authScreen.classList.remove("hidden");
      return;
    }

    try {
      state.user = user;
      state.profile = await loadOrCreateProfile(user);

      if (state.profile.active === false) {
        await signOut(auth);
        showToast("Seu acesso está desativado.");
        return;
      }

      applyProfile();
      elements.authScreen.classList.add("hidden");
      elements.application.classList.remove("hidden");
      startRealtimeListeners();
<<<<<<< HEAD
      if (!sessionStorage.getItem("digitaxi-login-logged")) {
        sessionStorage.setItem("digitaxi-login-logged", "1");
        await createLog("LOGIN", "Usuário entrou no sistema", user.uid, user.email);
      }
=======
      await createLog("LOGIN", "Usuário entrou no sistema", user.uid, user.email);
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
    } catch (error) {
      console.error(error);
      showToast("Não foi possível carregar o perfil do usuário.");
      await signOut(auth);
    }
  });

  configurarCampoData("issueDate");
  configurarCampoData("dueDate");
  configurarCampoData("paymentDate");
  configurarCampoMoeda("documentValue");
}

function bindStaticEvents() {
  elements.loginForm.addEventListener("submit", login);
<<<<<<< HEAD
  elements.logoutButton.addEventListener("click", () => { sessionStorage.removeItem("digitaxi-login-logged"); signOut(auth); });
=======
  elements.logoutButton.addEventListener("click", () => signOut(auth));
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  elements.showPassword.addEventListener("click", togglePassword);
  elements.menuButton.addEventListener("click", () => elements.sidebar.classList.toggle("open"));
  elements.themeButton.addEventListener("click", toggleTheme);
  elements.notificationButton.addEventListener("click", requestNotifications);

  document.querySelectorAll(".nav-button").forEach((button) => {
<<<<<<< HEAD
    button.addEventListener("click", () => { if (button.dataset.page === "novo-documento") resetDocumentForm(); openPage(button.dataset.page); });
=======
    button.addEventListener("click", () => openPage(button.dataset.page));
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  });
  document.querySelectorAll("[data-go]").forEach((button) => {
    button.addEventListener("click", () => {
      if (button.dataset.go === "novo-documento") resetDocumentForm();
      openPage(button.dataset.go);
    });
  });
  document.querySelectorAll("[data-close-modal]").forEach((button) => {
    button.addEventListener("click", () => closeModal(button.dataset.closeModal));
  });
  document.querySelectorAll(".modal-overlay").forEach((overlay) => {
    overlay.addEventListener("click", (event) => {
      if (event.target === overlay && overlay.id !== "confirmModal") closeModal(overlay.id);
    });
  });

  const documentForm = $("documentForm");

  if (documentForm) {
    addEvent("documentForm", "submit", saveDocument);
  }
  const cancelDocumentForm = $("cancelDocumentForm");
  if (cancelDocumentForm) {
    addEvent("cancelDocumentForm", "click", () => { resetDocumentForm(); openPage("documentos"); });
  }
  addEvent("documentStatus", "change", syncPaymentDate);
  addEvent("documentSearch", "input", renderDocuments);
  addEvent("documentTypeFilter", "change", renderDocuments);
  addEvent("documentStatusFilter", "change", renderDocuments);
  addEvent("documentCompanyFilter", "change", renderDocuments);
  addEvent("clearDocumentFilters", "click", clearDocumentFilters);

  addEvent("newCompanyButton", "click", () => openCompanyModal());
  addEvent("companyForm", "submit", saveCompany);

  addEvent("refreshReport", "click", renderReport);
<<<<<<< HEAD
  addEvent("exportExcel", "click", exportarExcel);
=======
  const exportExcelButton = $("exportExcel") || $("exportCsv");
  addEvent(exportExcelButton, "click", exportarExcel);
  addEvent("exportOds", "click", exportarOds);
  addEvent("exportPdf", "click", exportarPdf);
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  addEvent("printReport", "click", () => { renderReport(); window.print(); });
  ["reportStartDate", "reportEndDate", "reportCompany", "reportType", "reportStatus"]
    .forEach((id) => addEvent(id, "change", renderReport));

  addEvent("historySearch", "input", renderHistory);
  addEvent("historyActionFilter", "change", renderHistory);

  addEvent("newUserButton", "click", () => openModal("userModal"));
  addEvent("userForm", "submit", createUserAccount);

<<<<<<< HEAD
  addEvent("cancelConfirm", "click", () => closeConfirm(true));
=======
  addEvent("cancelConfirm", "click", closeConfirm);
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  addEvent("acceptConfirm", "click", async () => {
    if (typeof state.confirmAction === "function") await state.confirmAction();
    closeConfirm();
  });
}

async function login(event) {
  event.preventDefault();
  elements.authMessage.textContent = "";
  setLoading(true, "Entrando...");

  try {
    await signInWithEmailAndPassword(
      auth,
      elements.loginEmail.value.trim(),
      elements.loginPassword.value
    );
    elements.loginForm.reset();
  } catch (error) {
    console.error(error);
    elements.authMessage.textContent = authErrorMessage(error.code);
  } finally {
    setLoading(false);
  }
}

function authErrorMessage(code) {
  const messages = {
    "auth/invalid-credential": "E-mail ou senha incorretos.",
    "auth/invalid-email": "Informe um e-mail válido.",
    "auth/user-disabled": "Este usuário está desativado.",
    "auth/too-many-requests": "Muitas tentativas. Tente novamente mais tarde.",
    "auth/network-request-failed": "Não foi possível conectar ao Firebase.",
    "auth/email-already-in-use": "Este e-mail já possui uma conta.",
    "auth/weak-password": "A senha precisa ter pelo menos 6 caracteres."
  };
  return messages[code] || "Não foi possível concluir a operação.";
}

async function loadOrCreateProfile(user) {
  const profileRef = doc(db, "usuarios", user.uid);
  const snapshot = await getDoc(profileRef);

  if (snapshot.exists()) return { id: snapshot.id, ...snapshot.data() };

  const isFirstAdmin = user.email?.toLowerCase() === "financeiro@digitaxi.com.br";
  const profile = {
    name: user.displayName || user.email?.split("@")[0] || "Usuário",
    email: user.email || "",
    role: isFirstAdmin ? "admin" : "consulta",
    active: true,
    createdAt: serverTimestamp(),
    createdBy: "AUTO"
  };

  await setDoc(profileRef, profile);
  return { id: user.uid, ...profile };
}

function applyProfile() {
  const role = state.profile?.role || "consulta";
  elements.loggedUserName.textContent = state.profile?.name || state.user?.email || "Usuário";
  elements.loggedUserRole.textContent = roleLabel(role);
  elements.userInitial.textContent = (state.profile?.name || "F").charAt(0).toUpperCase();

  document.querySelectorAll(".role-admin").forEach((el) => {
    el.classList.toggle("hidden", role !== "admin");
  });
  document.querySelectorAll(".role-write").forEach((el) => {
    el.classList.toggle("hidden", !canWrite());
  });
}

function startRealtimeListeners() {
  const documentsQuery = query(collection(db, "documentos"), orderBy("createdAt", "desc"));
  state.unsubscribers.push(onSnapshot(documentsQuery, (snapshot) => {
    state.documents = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    updateEffectiveStatuses();
    renderAll();
  }, realtimeError));

  const companiesQuery = query(collection(db, "empresas"), orderBy("name", "asc"));
  state.unsubscribers.push(onSnapshot(companiesQuery, (snapshot) => {
    state.companies = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    renderCompanies();
    populateCompanySelects();
    renderAll();
  }, realtimeError));

  const logsQuery = query(collection(db, "historico"), orderBy("createdAt", "desc"), limit(300));
  state.unsubscribers.push(onSnapshot(logsQuery, (snapshot) => {
    state.logs = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
    renderHistory();
  }, realtimeError));

  if (isAdmin()) {
    const usersQuery = query(collection(db, "usuarios"), orderBy("createdAt", "desc"));
    state.unsubscribers.push(onSnapshot(usersQuery, (snapshot) => {
      state.users = snapshot.docs.map((item) => ({ id: item.id, ...item.data() }));
      renderUsers();
    }, realtimeError));
  }
}

function clearRealtimeListeners() {
  state.unsubscribers.forEach((unsubscribe) => unsubscribe());
  state.unsubscribers = [];
}

function realtimeError(error) {
  console.error(error);
  showToast("Falha ao sincronizar dados. Verifique as regras do Firebase.");
}

function renderAll() {
  renderDashboard();
  renderDocuments();
  renderDeadlines();
  renderReport();
  updateNotificationBadge();
}

function renderDashboard() {
  const active = state.documents.filter((item) => item.status !== "Cancelado");
  const paid = active.filter((item) => item.status === "Pago");
  const pending = active.filter((item) => item.status === "Pendente");
  const overdue = active.filter((item) => item.status === "Vencido");

<<<<<<< HEAD
  countUp("metricTotal", sum(active));
  countUp("metricPaid", sum(paid));
  countUp("metricPending", sum(pending));
  countUp("metricOverdue", sum(overdue));
=======
  $("metricTotal").textContent = money(sum(active));
  $("metricPaid").textContent = money(sum(paid));
  $("metricPending").textContent = money(sum(pending));
  $("metricOverdue").textContent = money(sum(overdue));
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  $("metricTotalCount").textContent = `${active.length} documentos ativos`;
  $("metricPaidCount").textContent = `${paid.length} documentos`;
  $("metricPendingCount").textContent = `${pending.length} documentos`;
  $("metricOverdueCount").textContent = `${overdue.length} documentos`;

  $("recentDocumentsTable").innerHTML = state.documents.length
    ? state.documents.slice(0, 7).map((item) => `
      <tr>
        <td><strong>${safe(item.number)}</strong></td>
        <td>${safe(item.companyName)}</td>
        <td>${typeLabel(item.type)}</td>
        <td>${dateBr(item.issueDate)}</td>
        <td>${money(item.value)}</td>
        <td>${dateBr(item.dueDate)}</td>
        <td>${statusBadge(item.status)}</td>
      </tr>`).join("")
    : emptyRow(7, "Nenhum documento cadastrado.");

  const upcoming = state.documents
    .filter((item) => item.status === "Pendente" && daysUntil(item.dueDate) >= 0 && daysUntil(item.dueDate) <= 7)
<<<<<<< HEAD
    .sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || ""))
=======
    .sort((a, b) => a.dueDate.localeCompare(b.dueDate))
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
    .slice(0, 6);

  $("upcomingList").innerHTML = upcoming.length
    ? upcoming.map((item) => `
      <div class="upcoming-item">
        <div>
          <h4>${safe(item.companyName)}</h4>
          <p>${typeLabel(item.type)} nº ${safe(item.number)}</p>
        </div>
        <div>
          <strong>${money(item.value)}</strong>
          <small>${deadlineText(daysUntil(item.dueDate))}</small>
        </div>
      </div>`).join("")
    : '<div class="empty-state">Nenhum vencimento nos próximos sete dias.</div>';

  drawChart(sum(paid), sum(pending), sum(overdue));
}

<<<<<<< HEAD
function countUp(id, target) {
  const el = $(id);
  const from = Number(el.dataset.v ?? 0);
  el.dataset.v = target;
  if (from === target || matchMedia("(prefers-reduced-motion: reduce)").matches) { el.textContent = money(target); return; }
  const start = performance.now();
  const tick = (now) => {
    const t = Math.min((now - start) / 700, 1);
    el.textContent = money(from + (target - from) * (1 - Math.pow(1 - t, 3)));
    if (t < 1) requestAnimationFrame(tick);
  };
  requestAnimationFrame(tick);
}

function drawChart(paid, pending, overdue) {
  const total = paid + pending + overdue;
  const pct = (v) => (total ? (v / total) * 100 : 0);
  const p1 = pct(paid), p2 = p1 + pct(pending);
  const gradient = total
    ? `conic-gradient(var(--green) 0 ${p1}%, var(--amber) ${p1}% ${p2}%, var(--red) ${p2}% 100%)`
    : "conic-gradient(var(--line) 0 100%)";
  const rows = [["Pago", paid, "green"], ["Pendente", pending, "amber"], ["Vencido", overdue, "red"]];
  $("financialChart").innerHTML = `
    <div class="donut" style="background:${gradient}"><div><strong>${moneyCompact(total)}</strong><span>total ativo</span></div></div>
    <div class="legend">${rows.map(([label, value, color]) => `
      <div class="legend-row"><i class="dot ${color}"></i><span>${label}</span><strong>${money(value)}</strong><small>${pct(value).toFixed(0)}%</small></div>`).join("")}
    </div>`;
=======
function drawChart(paid, pending, overdue) {
  const canvas = $("financialChart");
  const context = canvas.getContext("2d");
  const ratio = window.devicePixelRatio || 1;
  const width = Math.max(canvas.clientWidth, 400);
  const height = 280;
  canvas.width = width * ratio;
  canvas.height = height * ratio;
  context.scale(ratio, ratio);
  context.clearRect(0, 0, width, height);

  const values = [paid, pending, overdue];
  const labels = ["Pago", "Pendente", "Vencido"];
  const colors = ["#16885a", "#f4c400", "#d63c4b"];
  const max = Math.max(...values, 1);
  const chartHeight = 190;
  const bottom = 225;
  const barWidth = Math.min(90, width / 7);
  const gap = (width - barWidth * 3) / 4;

  context.font = "11px Inter";
  context.textAlign = "center";

  values.forEach((value, index) => {
    const x = gap + index * (barWidth + gap);
    const barHeight = Math.max(4, (value / max) * chartHeight);
    context.fillStyle = colors[index];
    roundRect(context, x, bottom - barHeight, barWidth, barHeight, 9);
    context.fill();
    context.fillStyle = getComputedStyle(document.body).getPropertyValue("--text").trim();
    context.fillText(labels[index], x + barWidth / 2, bottom + 24);
    context.fillStyle = getComputedStyle(document.body).getPropertyValue("--muted").trim();
    context.fillText(moneyCompact(value), x + barWidth / 2, Math.max(18, bottom - barHeight - 9));
  });
}

function roundRect(ctx, x, y, w, h, r) {
  const radius = Math.min(r, w / 2, h / 2);
  ctx.beginPath();
  ctx.moveTo(x + radius, y); ctx.arcTo(x + w, y, x + w, y + h, radius);
  ctx.arcTo(x + w, y + h, x, y + h, radius); ctx.arcTo(x, y + h, x, y, radius);
  ctx.arcTo(x, y, x + w, y, radius); ctx.closePath();
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
}

function renderDocuments() {
  const term = $("documentSearch").value.trim().toLowerCase();
  const type = $("documentTypeFilter").value;
  const status = $("documentStatusFilter").value;
  const company = $("documentCompanyFilter").value;

  const filtered = state.documents.filter((item) => {
    const searchable = `${item.number || ""} ${item.companyName || ""} ${item.period || ""} ${item.notes || ""}`.toLowerCase();
    return (!term || searchable.includes(term))
      && (!type || item.type === type)
      && (!status || item.status === status)
      && (!company || item.companyId === company);
  });

  $("documentsTable").innerHTML = filtered.length
    ? filtered.map((item) => `
      <tr>
        <td><strong>${safe(item.number)}</strong></td>
        <td>${safe(item.companyName)}</td>
        <td>${safe(item.period)}</td>
        <td>${typeLabel(item.type)}</td>
        <td>${money(item.value)}</td>
        <td>${dateBr(item.dueDate)}</td>
        <td>${statusBadge(item.status)}</td>
<<<<<<< HEAD
        <td>${item.attachmentUrl ? `<button type="button" class="mini-button" data-pdf="${safe(safeUrl(item.attachmentUrl))}">📄 Ver PDF</button>` : "-"}</td>
=======
        <td>${item.attachmentUrl ? `<a class="attachment-link" href="${safeUrl(item.attachmentUrl)}" target="_blank" rel="noopener">Abrir</a>` : "-"}</td>
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
        <td>
          <div class="table-actions">
            ${canWrite() && !["Pago", "Cancelado"].includes(item.status) ? `<button class="mini-button" onclick="window.markPaid('${item.id}')">Pago</button>` : ""}
            ${canWrite() ? `<button class="mini-button" onclick="window.editDocument('${item.id}')">Editar</button>` : ""}
            ${isAdmin() ? `<button class="mini-button delete" onclick="window.deleteDocument('${item.id}')">Excluir</button>` : ""}
          </div>
        </td>
      </tr>`).join("")
    : emptyRow(9, "Nenhum documento encontrado.");
}

async function saveDocument(event) {
  event.preventDefault();
  if (!canWrite()) return showToast("Seu perfil não permite alterações.");

  const id = $("documentId").value;
  const selectedCompany = state.companies.find((item) => item.id === $("companyId").value);
  const fileInput = $("documentFile");
  const file = fileInput?.files?.[0] || null;
<<<<<<< HEAD
  const value = parseMoney($("documentValue").value);
  const issueIso = brParaIso($("issueDate").value);
  const dueIso = brParaIso($("dueDate").value);
  const payIso = brParaIso($("paymentDate").value);
  const number = $("documentNumber").value.trim();
  const docType = $("documentType").value;

  if (!selectedCompany) return showToast("Selecione uma empresa válida.");
  if (!value || value <= 0) return showToast("Informe um valor maior que zero.");
  if (!issueIso) return showToast("Data de emissão inválida. Use o formato DD/MM/AAAA.");
  if (!dueIso) return showToast("Data de vencimento inválida. Use o formato DD/MM/AAAA.");
  if (payIso === null) return showToast("Data de pagamento inválida. Use o formato DD/MM/AAAA.");
  if (dueIso < issueIso) return showToast("O vencimento não pode ser anterior à emissão.");
  if (state.documents.some((d) => d.id !== id && d.companyId === selectedCompany.id && d.type === docType && String(d.number).trim() === number)) {
    return showToast(`Já existe ${typeLabel(docType)} nº ${number} para esta empresa.`);
  }
=======
  const value = Number(
    $("documentValue").value
      .replace(/[^\d,]/g, "")
      .replace(".", "")
      .replace(",", ".")
  );

  if (!selectedCompany) return showToast("Selecione uma empresa válida.");
  if (!Number.isFinite(value) || value <= 0) return showToast("Informe um valor válido.");
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  if (file && file.size > 10 * 1024 * 1024) return showToast("O anexo deve ter no máximo 10 MB.");
  if (file && !["application/pdf", "text/xml", "application/xml"].includes(file.type) && !/\.(pdf|xml)$/i.test(file.name)) {
    return showToast("Envie somente arquivo PDF ou XML.");
  }

  setLoading(true, id ? "Atualizando documento..." : "Cadastrando documento...");

  try {
    let attachmentUrl = $("currentAttachmentUrl").value || "";
    let attachmentPath = $("currentAttachmentPath").value || "";
    let attachmentName = "";

    if (file) {
      showToast("Enviando documento para o Google Drive...");

      const arquivoDrive = await uploadPDFParaDrive(
        file,
        selectedCompany.tradeName || selectedCompany.name,
<<<<<<< HEAD
        number,
        docType,
        issueIso
=======
        $("documentNumber").value.trim(),
        $("documentType").value,
        $("issueDate").value
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
      );


      attachmentUrl = arquivoDrive.url;
      attachmentPath = arquivoDrive.id;
      attachmentName = arquivoDrive.nome;
    }


    const manualStatus = $("documentStatus").value;
    const data = {
      companyId: selectedCompany.id,
      companyName: selectedCompany.tradeName || selectedCompany.name,
<<<<<<< HEAD
      number,
      type: docType,
      period: $("documentPeriod").value.trim(),
      value,
      issueDate: issueIso,
      dueDate: dueIso,
      manualStatus,
      status: effectiveStatus(manualStatus, dueIso),
      paymentDate: manualStatus === "Pago"
        ? (payIso || todayInput())
=======
      number: $("documentNumber").value.trim(),
      type: $("documentType").value,
      period: $("documentPeriod").value.trim(),
      value,
      issueDate: dataParaFirebase($("issueDate").value),
      dueDate: dataParaFirebase($("dueDate").value),
      manualStatus,
      status: effectiveStatus(manualStatus, $("dueDate").value),
      paymentDate: manualStatus === "Pago"
        ? dataParaFirebase($("paymentDate").value || hojeBr())
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
        : "",
      paymentMethod: manualStatus === "Pago" ? $("paymentMethod").value : "",
      notes: $("documentNotes").value.trim(),
      attachmentUrl,
      attachmentPath,
      attachmentName: attachmentName || (id ? undefined : ""),
      updatedAt: serverTimestamp(),
      updatedBy: state.user.email,
      updatedByName: state.profile.name
    };
    Object.keys(data).forEach((key) => data[key] === undefined && delete data[key]);

    if (id) {
      await updateDoc(doc(db, "documentos", id), data);
      await createLog("EDITAR", `Documento ${data.type} nº ${data.number} atualizado`, id, data.companyName);
      showToast("Documento atualizado com sucesso.");
    } else {
      const created = await addDoc(collection(db, "documentos"), {
        ...data,
        createdAt: serverTimestamp(),
        createdBy: state.user.email,
        createdByName: state.profile.name
      });
      await createLog("CRIAR", `Documento ${data.type} nº ${data.number} cadastrado`, created.id, data.companyName);
      showToast("Documento cadastrado com sucesso.");
    }

    resetDocumentForm();
    openPage("documentos");
  } catch (error) {

    console.error(
      "Erro ao salvar documento:",
      error
    );

    showToast(
      error.message ||
      "Não foi possível salvar o documento."
    );

  } finally {

    setLoading(false);
  }
}

function editDocument(id) {
  if (!canWrite()) return;
  const item = state.documents.find((documentItem) => documentItem.id === id);
  if (!item) return;

  $("documentId").value = item.id;
  $("companyId").value = item.companyId || "";
  $("documentType").value = item.type || "";
  $("documentNumber").value = item.number || "";
  $("documentPeriod").value = item.period || "";
<<<<<<< HEAD
  $("documentValue").value = moneyInput(parseMoney(item.value));
  $("issueDate").value = isoParaBr(item.issueDate);
  $("dueDate").value = isoParaBr(item.dueDate);
  $("documentStatus").value = item.manualStatus || (item.status === "Vencido" ? "Pendente" : item.status) || "Pendente";
  $("paymentDate").value = isoParaBr(item.paymentDate);
=======
  $("documentValue").value = item.value ?? "";
  $("issueDate").value = item.issueDate || "";
  $("dueDate").value = item.dueDate || "";
  $("documentStatus").value = item.manualStatus || (item.status === "Vencido" ? "Pendente" : item.status) || "Pendente";
  $("paymentDate").value = item.paymentDate || "";
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  $("paymentMethod").value = item.paymentMethod || "";
  $("documentNotes").value = item.notes || "";
  $("currentAttachmentPath").value = item.attachmentPath || "";
  $("currentAttachmentUrl").value = item.attachmentUrl || "";
  $("documentFormTitle").textContent = `Editar documento nº ${item.number}`;
<<<<<<< HEAD
  $("fileStatus").textContent = item.attachmentUrl ? "Já existe um PDF anexado. Selecione outro apenas se quiser substituir." : "Selecione o PDF da Nota Fiscal ou CT-e.";
  $("filePreview").innerHTML = item.attachmentUrl ? `<div class="selected-file"><span>📎</span><div><strong>${safe(item.attachmentName || "PDF anexado")}</strong><small>Anexo atual mantido se nenhum arquivo novo for enviado</small></div></div>` : "";
  togglePaymentFields();
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  openPage("novo-documento");
}

async function markPaid(id) {
  if (!canWrite()) return;
  const item = state.documents.find((documentItem) => documentItem.id === id);
  if (!item) return;

  showConfirm(
    "Marcar como pago?",
    `${typeLabel(item.type)} nº ${item.number}, da empresa ${item.companyName}.`,
    async () => {
      setLoading(true, "Registrando pagamento...");
      try {
        await updateDoc(doc(db, "documentos", id), {
          manualStatus: "Pago", status: "Pago", paymentDate: todayInput(),
          updatedAt: serverTimestamp(), updatedBy: state.user.email, updatedByName: state.profile.name
        });
        await createLog("PAGAR", `Documento ${item.type} nº ${item.number} marcado como pago`, id, item.companyName);
        showToast("Pagamento registrado.");
      } catch (error) {
        console.error(error); showToast("Não foi possível registrar o pagamento.");
      } finally { setLoading(false); }
    }
  );
}

function deleteDocument(id) {
  if (!isAdmin()) return;
  const item = state.documents.find((documentItem) => documentItem.id === id);
  if (!item) return;

  showConfirm(
    "Excluir documento?",
<<<<<<< HEAD
    `Esta ação removerá definitivamente o registro do documento nº ${item.number}. O PDF continuará guardado no Google Drive.`,
=======
    `Esta ação removerá definitivamente o documento nº ${item.number} e seu anexo.`,
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
    async () => {
      setLoading(true, "Excluindo documento...");
      try {
        await deleteDoc(doc(db, "documentos", id));
        await createLog("EXCLUIR", `Documento ${item.type} nº ${item.number} excluído`, id, item.companyName);
        showToast("Documento excluído.");
      } catch (error) {
        console.error(error); showToast("Não foi possível excluir o documento.");
      } finally { setLoading(false); }
    }
  );
}

function resetDocumentForm() {
  $("documentForm").reset();
  $("documentId").value = "";
  $("currentAttachmentPath").value = "";
  $("currentAttachmentUrl").value = "";
  $("documentStatus").value = "Pendente";
<<<<<<< HEAD
  $("issueDate").value = hojeBr();
  $("documentFormTitle").textContent = "Novo documento";
  $("fileStatus").textContent = "Selecione o PDF da Nota Fiscal ou CT-e.";
  $("filePreview").innerHTML = "";
  togglePaymentFields();
=======
  $("issueDate").value = todayInput();
  $("documentFormTitle").textContent = "Novo documento";
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
}

function syncPaymentDate() {
  const status = $("documentStatus").value;
<<<<<<< HEAD
  if (status === "Pago" && !$("paymentDate").value) $("paymentDate").value = hojeBr();
=======
  if (status === "Pago" && !$("paymentDate").value) $("paymentDate").value = todayInput();
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  if (status !== "Pago") {
    $("paymentDate").value = "";
    $("paymentMethod").value = "";
  }
<<<<<<< HEAD
  togglePaymentFields();
}
function togglePaymentFields() {
  const paid = $("documentStatus").value === "Pago";
  document.querySelectorAll(".pay-field").forEach((el) => el.classList.toggle("hidden", !paid));
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
}

function clearDocumentFilters() {
  $("documentSearch").value = "";
  $("documentTypeFilter").value = "";
  $("documentStatusFilter").value = "";
  $("documentCompanyFilter").value = "";
  renderDocuments();
}

function populateCompanySelects() {
  const options = state.companies
    .filter((item) => item.active !== false)
    .map((item) => `<option value="${item.id}">${safe(item.tradeName || item.name)}</option>`)
    .join("");

  const values = {
    companyId: $("companyId").value,
    documentCompanyFilter: $("documentCompanyFilter").value,
    reportCompany: $("reportCompany").value
  };

  $("companyId").innerHTML = `<option value="">Selecione uma empresa</option>${options}`;
  $("documentCompanyFilter").innerHTML = `<option value="">Todas as empresas</option>${options}`;
  $("reportCompany").innerHTML = `<option value="">Todas as empresas</option>${options}`;

  Object.entries(values).forEach(([id, value]) => {
    if ([...$(id).options].some((option) => option.value === value)) $(id).value = value;
  });
}

function renderCompanies() {
  $("companiesGrid").innerHTML = state.companies.length
    ? state.companies.map((item) => `
      <article class="company-card">
        <div class="company-card-header">
          <div>
            <h3>${safe(item.tradeName || item.name)}</h3>
            <h4>${safe(item.name)}</h4>
          </div>
          ${statusBadge(item.active === false ? "Inativo" : "Ativo")}
        </div>
        <div class="company-card-info">
          <span><strong>CNPJ:</strong> ${safe(item.cnpj || "Não informado")}</span>
          <span><strong>E-mail:</strong> ${safe(item.email || "Não informado")}</span>
          <span><strong>Prazo padrão:</strong> ${Number(item.paymentDays || 0)} dias</span>
          <span><strong>Documentos:</strong> ${state.documents.filter((docItem) => docItem.companyId === item.id).length}</span>
        </div>
        ${canWrite() ? `
          <div class="company-card-actions">
            <button class="mini-button" onclick="window.editCompany('${item.id}')">Editar</button>
            <button class="mini-button" onclick="window.toggleCompany('${item.id}')">${item.active === false ? "Ativar" : "Desativar"}</button>
          </div>` : ""}
      </article>`).join("")
    : '<div class="empty-state">Nenhuma empresa cadastrada.</div>';
}

function openCompanyModal(item = null) {
  if (!canWrite()) return;
  $("companyForm").reset();
  $("companyRecordId").value = item?.id || "";
  $("companyName").value = item?.name || "";
  $("companyTradeName").value = item?.tradeName || "";
  $("companyCnpj").value = item?.cnpj || "";
  $("companyEmail").value = item?.email || "";
  $("companyPaymentDays").value = item?.paymentDays ?? 15;
  $("companyNotes").value = item?.notes || "";
  $("companyModalTitle").textContent = item ? "Editar empresa" : "Nova empresa";
  openModal("companyModal");
}

async function saveCompany(event) {
  event.preventDefault();
  if (!canWrite()) return;
  const id = $("companyRecordId").value;
  const data = {
    name: $("companyName").value.trim(),
    tradeName: $("companyTradeName").value.trim(),
    cnpj: $("companyCnpj").value.trim(),
    email: $("companyEmail").value.trim(),
    paymentDays: Number($("companyPaymentDays").value || 0),
    notes: $("companyNotes").value.trim(),
    updatedAt: serverTimestamp(),
    updatedBy: state.user.email
  };

  setLoading(true, "Salvando empresa...");
  try {
    if (id) {
      await updateDoc(doc(db, "empresas", id), data);
      await createLog("EDITAR", `Empresa ${data.tradeName || data.name} atualizada`, id, data.name);
    } else {
      const created = await addDoc(collection(db, "empresas"), {
        ...data, active: true, createdAt: serverTimestamp(), createdBy: state.user.email
      });
      await createLog("CRIAR", `Empresa ${data.tradeName || data.name} cadastrada`, created.id, data.name);
    }
    closeModal("companyModal");
    showToast("Empresa salva com sucesso.");
  } catch (error) {
    console.error(error); showToast("Não foi possível salvar a empresa.");
  } finally { setLoading(false); }
}

function editCompany(id) {
  const item = state.companies.find((company) => company.id === id);
  if (item) openCompanyModal(item);
}

async function toggleCompany(id) {
  if (!canWrite()) return;
  const item = state.companies.find((company) => company.id === id);
  if (!item) return;

  try {
    await updateDoc(doc(db, "empresas", id), {
      active: item.active === false, updatedAt: serverTimestamp(), updatedBy: state.user.email
    });
    await createLog("EDITAR", `Empresa ${item.name} ${item.active === false ? "ativada" : "desativada"}`, id, item.name);
  } catch (error) {
    console.error(error); showToast("Não foi possível alterar a empresa.");
  }
}

function renderDeadlines() {
  const open = state.documents.filter((item) => ["Pendente", "Vencido"].includes(item.status));
  const overdue = open.filter((item) => daysUntil(item.dueDate) < 0);
  const today = open.filter((item) => daysUntil(item.dueDate) === 0);
  const week = open.filter((item) => daysUntil(item.dueDate) > 0 && daysUntil(item.dueDate) <= 7);
  const month = open.filter((item) => daysUntil(item.dueDate) > 7 && daysUntil(item.dueDate) <= 30);

  $("deadlineOverdueCount").textContent = overdue.length;
  $("deadlineTodayCount").textContent = today.length;
  $("deadlineWeekCount").textContent = week.length;
  $("deadlineMonthCount").textContent = month.length;

  $("deadlinesTable").innerHTML = open.length
<<<<<<< HEAD
    ? [...open].sort((a, b) => (a.dueDate || "").localeCompare(b.dueDate || "")).map((item) => `
=======
    ? [...open].sort((a, b) => a.dueDate.localeCompare(b.dueDate)).map((item) => `
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
      <tr>
        <td><strong>${safe(item.number)}</strong></td>
        <td>${safe(item.companyName)}</td>
        <td>${typeLabel(item.type)}</td>
        <td>${money(item.value)}</td>
        <td>${dateBr(item.dueDate)}</td>
        <td>${deadlineText(daysUntil(item.dueDate))}</td>
        <td>${statusBadge(item.status)}</td>
        <td>${canWrite() ? `<button class="mini-button" onclick="window.markPaid('${item.id}')">Marcar pago</button>` : "-"}</td>
      </tr>`).join("")
    : emptyRow(8, "Nenhum documento em aberto.");
}

function getReportDocuments() {
  const start = $("reportStartDate").value;
  const end = $("reportEndDate").value;
  const company = $("reportCompany").value;
  const type = $("reportType").value;
  const status = $("reportStatus").value;

  return state.documents.filter((item) =>
    (!start || item.issueDate >= start)
    && (!end || item.issueDate <= end)
    && (!company || item.companyId === company)
    && (!type || item.type === type)
    && (!status || item.status === status)
  );
}

function renderReport() {
  const items = getReportDocuments();
  const active = items.filter((item) => item.status !== "Cancelado");

  $("reportTotal").textContent = money(sum(active));
  $("reportPaid").textContent = money(sum(items.filter((item) => item.status === "Pago")));
  $("reportPending").textContent = money(sum(items.filter((item) => item.status === "Pendente")));
  $("reportOverdue").textContent = money(sum(items.filter((item) => item.status === "Vencido")));
  $("reportCount").textContent = items.length;
  $("reportNfCount").textContent = items.filter((item) => item.type === "NF").length;
  $("reportCteCount").textContent = items.filter((item) => item.type === "CTE").length;
  $("reportFooterTotal").textContent = money(sum(active));
  $("reportGeneratedAt").textContent = `Gerado em ${new Date().toLocaleString("pt-BR")}`;

  const start = $("reportStartDate").value;
  const end = $("reportEndDate").value;
  $("reportPeriod").textContent = start || end
    ? `Emissão: ${start ? dateBr(start) : "início"} até ${end ? dateBr(end) : "hoje"}`
    : "Todos os períodos";

  $("reportTable").innerHTML = items.length
    ? items.map((item) => `
      <tr>
        <td>${safe(item.number)}</td><td>${safe(item.companyName)}</td><td>${safe(item.period)}</td>
        <td>${typeLabel(item.type)}</td><td>${money(item.value)}</td><td>${dateBr(item.issueDate)}</td>
        <td>${dateBr(item.dueDate)}</td><td>${safe(item.status)}</td><td>${dateBr(item.paymentDate)}</td>
        <td>${safe(item.paymentMethod || "-")}</td><td>${safe(item.notes || "-")}</td>
      </tr>`).join("")
    : emptyRow(11, "Nenhum documento corresponde aos filtros.");
}

function exportarExcel() {
  const docs = getReportDocuments();
  if (!docs.length) { showToast("Nenhum documento corresponde aos filtros."); return; }
  const wb = XLSX.utils.book_new();
<<<<<<< HEAD
  const rows = docs.map(d => ({ "Número": d.number, "Empresa": d.companyName, "Período": d.period, "Tipo": typeLabel(d.type), "Valor": parseMoney(d.value), "Emissão": dateBr(d.issueDate), "Vencimento": dateBr(d.dueDate), "Situação": d.status, "Pagamento": d.paymentDate ? dateBr(d.paymentDate) : "", "Forma": d.paymentMethod || "", "Observações": d.notes || "" }));
  const ws = XLSX.utils.json_to_sheet(rows);
  ws["!cols"] = [10, 28, 22, 12, 14, 12, 12, 12, 12, 14, 40].map((wch) => ({ wch }));
  rows.forEach((_, i) => { const c = ws[`E${i + 2}`]; if (c) c.z = '"R$" #,##0.00'; });
=======
  const rows = docs.map(d => ({ "Número": d.number, "Empresa": d.companyName, "Período": d.period, "Tipo": typeLabel(d.type), "Valor": d.value, "Emissão": dateBr(d.issueDate), "Vencimento": dateBr(d.dueDate), "Situação": d.status, "Pagamento": d.paymentDate ? dateBr(d.paymentDate) : "", "Forma": d.paymentMethod || "", "Observações": d.notes || "" }));
  const ws = XLSX.utils.json_to_sheet(rows);
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  XLSX.utils.book_append_sheet(wb, ws, "Relatório");
  XLSX.writeFile(wb, `Relatorio_DIGITAXI_${todayInput()}.xlsx`);
  createLog("EXPORTAR", "Relatório Excel", "", "");
}
<<<<<<< HEAD
=======
function exportarOds() {
  const docs = getReportDocuments(); if (!docs.length) { showToast("Nenhum documento corresponde aos filtros."); return; }
  const wb = XLSX.utils.book_new(); const ws = XLSX.utils.json_to_sheet(docs.map(d => ({ "Número": d.number, "Empresa": d.companyName, "Valor": d.value })));
  XLSX.utils.book_append_sheet(wb, ws, "Relatório");
  XLSX.writeFile(wb, `Relatorio_DIGITAXI_${todayInput()}.ods`, { bookType: "ods" });
}
function exportarPdf() { renderReport(); setTimeout(() => window.print(), 200); }
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
function renderHistory() {
  const term = $("historySearch").value.trim().toLowerCase();
  const action = $("historyActionFilter").value;
  const filtered = state.logs.filter((item) => {
    const searchable = `${item.userName || ""} ${item.userEmail || ""} ${item.action || ""} ${item.description || ""} ${item.reference || ""}`.toLowerCase();
    return (!term || searchable.includes(term)) && (!action || item.action === action);
  });

  $("historyTimeline").innerHTML = filtered.length
    ? filtered.map((item) => `
      <div class="timeline-item">
        <div class="timeline-dot"></div>
        <div class="timeline-content">
          <h4>${safe(actionLabel(item.action))}: ${safe(item.description)}</h4>
          <p>${safe(item.reference || "")}</p>
          <div class="timeline-meta">
            <span>${safe(item.userName || item.userEmail || "Sistema")}</span>
            <span>${timestampBr(item.createdAt)}</span>
          </div>
        </div>
      </div>`).join("")
    : '<div class="empty-state">Nenhum registro encontrado.</div>';
}

async function createLog(action, description, referenceId = "", reference = "") {
  if (!state.user) return;
  await addDoc(collection(db, "historico"), {
    action, description, referenceId, reference,
    userId: state.user.uid, userEmail: state.user.email || "",
    userName: state.profile?.name || state.user.email || "Usuário",
    createdAt: serverTimestamp()
  });
}

function renderUsers() {
  if (!isAdmin()) return;
  $("usersTable").innerHTML = state.users.length
    ? state.users.map((item) => `
      <tr>
        <td><strong>${safe(item.name)}</strong></td>
        <td>${safe(item.email)}</td>
        <td>${safe(roleLabel(item.role))}</td>
        <td>${statusBadge(item.active === false ? "Inativo" : "Ativo")}</td>
        <td>${timestampBr(item.createdAt)}</td>
        <td>
          <div class="table-actions">
            ${item.id !== state.user.uid ? `
<<<<<<< HEAD
              <select class="role-select" onchange="window.changeUserRole('${item.id}', this.value)">${["consulta", "financeiro", "admin"].map((r) => `<option value="${r}" ${item.role === r ? "selected" : ""}>${roleLabel(r)}</option>`).join("")}</select>
=======
              <button class="mini-button" onclick="window.changeUserRole('${item.id}')">Perfil</button>
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
              <button class="mini-button" onclick="window.toggleUser('${item.id}')">${item.active === false ? "Ativar" : "Desativar"}</button>
            ` : "<small>Usuário atual</small>"}
          </div>
        </td>
      </tr>`).join("")
    : emptyRow(6, "Nenhum usuário cadastrado.");
}

async function createUserAccount(event) {
  event.preventDefault();
  if (!isAdmin()) return;

  setLoading(true, "Criando usuário...");
  try {
    const credential = await createUserWithEmailAndPassword(
      secondaryAuth,
      $("newUserEmail").value.trim(),
      $("newUserPassword").value
    );

    await setDoc(doc(db, "usuarios", credential.user.uid), {
      name: $("newUserName").value.trim(),
      email: $("newUserEmail").value.trim(),
      role: $("newUserRole").value,
      active: true,
      createdAt: serverTimestamp(),
      createdBy: state.user.email
    });

    await signOut(secondaryAuth);
    await createLog("CRIAR", `Usuário ${$("newUserEmail").value.trim()} cadastrado`, credential.user.uid, roleLabel($("newUserRole").value));
    $("userForm").reset();
    closeModal("userModal");
    showToast("Usuário criado com sucesso.");
  } catch (error) {
    console.error(error);
    showToast(authErrorMessage(error.code));
  } finally { setLoading(false); }
}

<<<<<<< HEAD
function changeUserRole(id, nextRole) {
  if (!isAdmin()) return;
  const item = state.users.find((user) => user.id === id);
  if (!item || item.role === nextRole) return;
=======
function changeUserRole(id) {
  if (!isAdmin()) return;
  const item = state.users.find((user) => user.id === id);
  if (!item) return;

  const roles = ["consulta", "financeiro", "admin"];
  const nextRole = roles[(roles.indexOf(item.role) + 1) % roles.length];
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  showConfirm(
    "Alterar perfil?",
    `${item.name} passará de ${roleLabel(item.role)} para ${roleLabel(nextRole)}.`,
    async () => {
      await updateDoc(doc(db, "usuarios", id), {
        role: nextRole, updatedAt: serverTimestamp(), updatedBy: state.user.email
      });
      await createLog("EDITAR", `Perfil de ${item.email} alterado para ${roleLabel(nextRole)}`, id, item.email);
      showToast("Perfil atualizado.");
<<<<<<< HEAD
    },
    renderUsers
=======
    }
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  );
}

function toggleUser(id) {
  if (!isAdmin()) return;
  const item = state.users.find((user) => user.id === id);
  if (!item) return;

  showConfirm(
    item.active === false ? "Ativar usuário?" : "Desativar usuário?",
    `${item.name} ${item.active === false ? "voltará a acessar" : "não poderá mais acessar"} o sistema.`,
    async () => {
      await updateDoc(doc(db, "usuarios", id), {
        active: item.active === false, updatedAt: serverTimestamp(), updatedBy: state.user.email
      });
      await createLog("EDITAR", `Usuário ${item.email} ${item.active === false ? "ativado" : "desativado"}`, id, item.email);
      showToast("Status do usuário atualizado.");
    }
  );
}

function updateEffectiveStatuses() {
  state.documents = state.documents.map((item) => ({
    ...item,
    status: effectiveStatus(item.manualStatus || item.status, item.dueDate)
  }));
}

function effectiveStatus(manualStatus, dueDate) {
  if (manualStatus === "Pago" || manualStatus === "Cancelado") return manualStatus;
  return daysUntil(dueDate) < 0 ? "Vencido" : "Pendente";
}

function updateNotificationBadge() {
  elements.notificationBadge.textContent = state.documents.filter((item) =>
    item.status === "Vencido"
    || (item.status === "Pendente" && daysUntil(item.dueDate) >= 0 && daysUntil(item.dueDate) <= 7)
  ).length;
}

async function requestNotifications() {
  if (!("Notification" in window)) return showToast("Este navegador não suporta notificações.");
  const permission = await Notification.requestPermission();
  showToast(permission === "granted" ? "Notificações ativadas." : "Permissão não concedida.");
  if (permission === "granted") sendDueNotification();
}

function sendDueNotification() {
  const overdue = state.documents.filter((item) => item.status === "Vencido").length;
  const today = state.documents.filter((item) => item.status === "Pendente" && daysUntil(item.dueDate) === 0).length;
  if (overdue || today) {
    new Notification("DIGITAXI Fiscal", {
      body: `${overdue} documento(s) vencidos e ${today} vencendo hoje.`
    });
  }
}

function openPage(pageId) {
  if (pageId === "usuarios" && !isAdmin()) return openPage("dashboard");
  if (pageId === "novo-documento" && !canWrite()) return openPage("documentos");

  document.querySelectorAll(".page").forEach((page) => page.classList.remove("active"));
  document.querySelectorAll(".nav-button").forEach((button) => button.classList.remove("active"));
  $(pageId)?.classList.add("active");
  document.querySelector(`[data-page="${pageId}"]`)?.classList.add("active");

  const titles = {
    dashboard: "Dashboard", documentos: "Documentos", "novo-documento": "Novo documento",
    empresas: "Empresas", vencimentos: "Vencimentos", relatorios: "Relatórios",
    historico: "Histórico", usuarios: "Usuários"
  };
  elements.currentPageTitle.textContent = titles[pageId] || "DIGITAXI Fiscal";
  elements.sidebar.classList.remove("open");
  if (pageId === "relatorios") renderReport();
  window.scrollTo({ top: 0, behavior: "smooth" });
}

function openModal(id) { $(id).classList.add("active"); }
<<<<<<< HEAD
function closeModal(id) {
  const el = $(id);
  if (!el.classList.contains("active")) return;
  el.classList.add("closing");
  setTimeout(() => el.classList.remove("active", "closing"), 180);
}

function showConfirm(title, message, action, onCancel = null) {
  state.cancelAction = onCancel;
=======
function closeModal(id) { $(id).classList.remove("active"); }

function showConfirm(title, message, action) {
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  elements.confirmTitle.textContent = title;
  elements.confirmMessage.textContent = message;
  state.confirmAction = action;
  openModal("confirmModal");
}
<<<<<<< HEAD
function closeConfirm(cancelled = false) {
  if (cancelled === true && typeof state.cancelAction === "function") state.cancelAction();
  state.cancelAction = null;
=======
function closeConfirm() {
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  state.confirmAction = null;
  closeModal("confirmModal");
}

function setLoading(active, text = "Processando...") {
  elements.loadingText.textContent = text;
  elements.loadingOverlay.classList.toggle("hidden", !active);
}

function showToast(message) {
  elements.toast.textContent = message;
  elements.toast.classList.add("show");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => elements.toast.classList.remove("show"), 3200);
}

function togglePassword() {
  const visible = elements.loginPassword.type === "text";
  elements.loginPassword.type = visible ? "password" : "text";
  elements.showPassword.textContent = visible ? "Mostrar" : "Ocultar";
}

function toggleTheme() {
  document.body.classList.toggle("dark");
  const dark = document.body.classList.contains("dark");
  localStorage.setItem("digitaxi-theme", dark ? "dark" : "light");
  elements.themeButton.textContent = dark ? "☀ Tema claro" : "☾ Tema escuro";
  renderDashboard();
}
function loadTheme() {
  const dark = localStorage.getItem("digitaxi-theme") === "dark";
  document.body.classList.toggle("dark", dark);
  elements.themeButton.textContent = dark ? "☀ Tema claro" : "☾ Tema escuro";
}

function canWrite() { return ["admin", "financeiro"].includes(state.profile?.role); }
function isAdmin() { return state.profile?.role === "admin"; }
function roleLabel(role) {
  return ({ admin: "Administrador", financeiro: "Financeiro", consulta: "Consulta" })[role] || "Consulta";
}
function typeLabel(type) { return type === "CTE" ? "CT-e" : "Nota Fiscal"; }
function actionLabel(action) {
  return ({ CRIAR: "Criação", EDITAR: "Edição", PAGAR: "Pagamento", EXCLUIR: "Exclusão", LOGIN: "Acesso", EXPORTAR: "Exportação" })[action] || action;
}
function statusBadge(status) { return `<span class="status ${safe(status)}">${safe(status)}</span>`; }
<<<<<<< HEAD
function sum(items) { return items.reduce((total, item) => total + Math.round(parseMoney(item.value) * 100), 0) / 100; }
function money(value) { return parseMoney(value).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
=======
function sum(items) { return items.reduce((total, item) => total + Number(item.value || 0), 0); }
function money(value) { return Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
function moneyCompact(value) {
  return Number(value || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL", notation: "compact", maximumFractionDigits: 1 });
}
function parseDate(value) {
<<<<<<< HEAD
  const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(value || ""));
  return m ? new Date(Number(m[1]), Number(m[2]) - 1, Number(m[3])) : null;
=======
  if (!value) return null;
  const [year, month, day] = value.split("-").map(Number);
  return new Date(year, month - 1, day);
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
}
function dateBr(value) { const date = parseDate(value); return date ? date.toLocaleDateString("pt-BR") : "-"; }
function daysUntil(value) {
  const due = parseDate(value);
<<<<<<< HEAD
  if (!due) return Infinity;
=======
  if (!due) return 0;
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  const now = new Date();
  const today = new Date(now.getFullYear(), now.getMonth(), now.getDate());
  return Math.round((due - today) / 86400000);
}
function deadlineText(days) {
<<<<<<< HEAD
  if (!Number.isFinite(days)) return "Sem vencimento";
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  if (days < 0) return `Vencido há ${Math.abs(days)} dia(s)`;
  if (days === 0) return "Vence hoje";
  if (days === 1) return "Vence amanhã";
  return `Vence em ${days} dias`;
}
function todayInput() {
  const now = new Date();
  return new Date(now.getTime() - now.getTimezoneOffset() * 60000).toISOString().slice(0, 10);
}
function timestampBr(timestamp) {
  if (!timestamp) return "Agora";
  const date = typeof timestamp.toDate === "function" ? timestamp.toDate() : new Date(timestamp);
  return date.toLocaleString("pt-BR");
}
function safe(value) {
  const element = document.createElement("div");
  element.textContent = String(value ?? "");
  return element.innerHTML;
}
function safeUrl(value) {
  try {
    const url = new URL(value);
    return ["https:", "http:"].includes(url.protocol) ? url.href : "#";
  } catch { return "#"; }
}
function emptyRow(columns, message) { return `<tr><td colspan="${columns}"><div class="empty-state">${message}</div></td></tr>`; }
function csvCell(value) { return `"${String(value ?? "").replaceAll('"', '""')}"`; }
function downloadBlob(content, filename, type) {
  const blob = new Blob([content], { type });
  const url = URL.createObjectURL(blob);
  const link = document.createElement("a");
  link.href = url; link.download = filename; link.click();
  URL.revokeObjectURL(url);
}

function configurarCampoData(id) {
  const campo = document.getElementById(id);

  if (!campo) return;

  campo.addEventListener("input", () => {
    let valor = campo.value.replace(/\D/g, "").slice(0, 8);

    if (valor.length > 4) {
      valor = `${valor.slice(0, 2)}/${valor.slice(2, 4)}/${valor.slice(4)}`;
    } else if (valor.length > 2) {
      valor = `${valor.slice(0, 2)}/${valor.slice(2)}`;
    }

    campo.value = valor;
  });

  campo.addEventListener("blur", () => {
    const valor = campo.value.trim();
    const hoje = new Date();

    const mesAtual = String(hoje.getMonth() + 1).padStart(2, "0");
    const anoAtual = hoje.getFullYear();

    if (/^\d{1,2}$/.test(valor)) {
      const dia = valor.padStart(2, "0");
      campo.value = `${dia}/${mesAtual}/${anoAtual}`;
      return;
    }

    if (/^\d{1,2}\/\d{1,2}$/.test(valor)) {
      const [dia, mes] = valor.split("/");
      campo.value = `${dia.padStart(2, "0")}/${mes.padStart(2, "0")}/${anoAtual}`;
    }
  });
}

<<<<<<< HEAD
function parseMoney(v) {
  if (typeof v === "number") return Number.isFinite(v) ? v : 0;
  if (v == null || v === "") return 0;
  let s = String(v).replace(/[^\d,.-]/g, "");
  if (s.includes(",")) s = s.replace(/\./g, "").replace(",", ".");
  const n = Number(s);
  return Number.isFinite(n) ? n : 0;
}
function moneyInput(n) { return Number(n || 0).toLocaleString("pt-BR", { style: "currency", currency: "BRL" }); }
function isoParaBr(v) { const m = /^(\d{4})-(\d{2})-(\d{2})/.exec(v || ""); return m ? `${m[3]}/${m[2]}/${m[1]}` : ""; }
function hojeBr() { return isoParaBr(todayInput()); }
function brParaIso(v) {
  v = (v || "").trim();
  if (!v) return "";
  const m = /^(\d{2})\/(\d{2})\/(\d{4})$/.exec(v);
  if (!m) return null;
  const [d, mo, y] = [Number(m[1]), Number(m[2]), Number(m[3])];
  const dt = new Date(y, mo - 1, d);
  if (y < 2000 || y > 2100 || dt.getFullYear() !== y || dt.getMonth() !== mo - 1 || dt.getDate() !== d) return null;
  return `${m[3]}-${m[2]}-${m[1]}`;
}

=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
function dataParaFirebase(valor) {
  if (!valor) return "";

  const partes = valor.split("/");

  if (partes.length !== 3) return valor;

  const [dia, mes, ano] = partes;

  return `${ano}-${mes.padStart(2, "0")}-${dia.padStart(2, "0")}`;
}

function configurarCampoMoeda(id) {

  const campo = document.getElementById(id);

  if (!campo) return;

  campo.addEventListener("input", () => {

    let valor = campo.value.replace(/\D/g, "");

    valor = (Number(valor) / 100).toLocaleString("pt-BR", {
      style: "currency",
      currency: "BRL"
    });

    campo.value = valor;

  });

}

const documentFile = document.getElementById("documentFile");
const fileStatus = document.getElementById("fileStatus");
const filePreview = document.getElementById("filePreview");

if (documentFile) {

  documentFile.addEventListener("change", function () {

    const arquivo = this.files[0];

    if (!arquivo) {
      fileStatus.textContent =
        "Selecione o PDF da Nota Fiscal ou CT-e.";

      filePreview.innerHTML = "";

      return;
    }

    if (arquivo.type !== "application/pdf") {

      alert("Selecione somente arquivos PDF.");

      this.value = "";

      fileStatus.textContent =
        "Nenhum arquivo selecionado.";

      filePreview.innerHTML = "";

      return;
    }

    const tamanhoMB =
      arquivo.size / (1024 * 1024);

    if (tamanhoMB > 10) {

      alert(
        "O arquivo não pode ter mais de 10 MB."
      );

      this.value = "";

      fileStatus.textContent =
        "Nenhum arquivo selecionado.";

      filePreview.innerHTML = "";

      return;
    }

    fileStatus.textContent =
      `${arquivo.name} — ${tamanhoMB.toFixed(2)} MB`;

    filePreview.innerHTML = `
            <div class="selected-file">
                <span>📄</span>

                <div>
                    <strong>${arquivo.name}</strong>
                    <small>
                        PDF • ${tamanhoMB.toFixed(2)} MB
                    </small>
                </div>
            </div>
        `;

  });

}

// ============================================================
// VISUALIZAR PDF
// ============================================================

function visualizarPDF(url) {

  if (!url) {
    alert("Este documento não possui PDF anexado.");
    return;
  }

  const modal = document.getElementById("pdfModal");
  const iframe = document.getElementById("pdfViewer");
  const downloadButton = document.getElementById("downloadPdfButton");

  if (!modal || !iframe || !downloadButton) {
    console.error("Elementos do visualizador de PDF não encontrados.");
    return;
  }

  iframe.src = converterLinkDriveParaPreview(url);
  downloadButton.href = url;
  downloadButton.target = "_blank";
  downloadButton.rel = "noopener noreferrer";

  modal.classList.add("active");

  document.body.style.overflow = "hidden";
}


// ============================================================
// FECHAR VISUALIZADOR
// ============================================================

<<<<<<< HEAD
document.addEventListener("click", (e) => {
  const b = e.target.closest("[data-pdf]");
  if (b) visualizarPDF(b.dataset.pdf);
});
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
function fecharVisualizadorPDF() {

  const modal = document.getElementById("pdfModal");
  const iframe = document.getElementById("pdfViewer");

  if (modal) {
    modal.classList.remove("active");
  }

  if (iframe) {
    iframe.src = "";
  }

  document.body.style.overflow = "";
}


// ============================================================
// FECHAR AO CLICAR FORA DO PDF
// ============================================================

document.addEventListener("click", function (event) {

  const modal = document.getElementById("pdfModal");

  if (!modal) {
    return;
  }

  if (event.target === modal) {
    fecharVisualizadorPDF();
  }

});


// ============================================================
// TECLA ESC
// ============================================================

document.addEventListener("keydown", function (event) {

  if (event.key === "Escape") {
    fecharVisualizadorPDF();
<<<<<<< HEAD
    document.querySelectorAll(".modal-overlay.active:not(#confirmModal)").forEach((m) => m.classList.remove("active"));
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
  }

});

function converterLinkDriveParaPreview(url) {

  if (!url) {
    return "";
  }

  const match = url.match(
    /\/file\/d\/([^/]+)/
  );

  if (!match) {
    return url;
  }

  const id = match[1];

  return `https://drive.google.com/file/d/${id}/preview`;
}

async function uploadPDFParaDrive(
  file,
  empresa,
  numero,
  tipo,
  dataEmissao
) {

<<<<<<< HEAD
=======
  const GOOGLE_DRIVE_API_URL =
    "https://script.google.com/macros/s/AKfycbwMAAhs1nHyD4ERxRUAwjetmu5dCJrMgQ3ex0R3gSWA1zl9GYJ2x3LvUOeUDJ7Rr8aNMA/exec";

  if (!GOOGLE_DRIVE_API_URL) {
    throw new Error(
      "A URL do Google Drive não foi configurada."
    );
  }
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37

  const base64 = await new Promise((resolve, reject) => {

    const reader = new FileReader();

    reader.onload = () => {

      const resultado = reader.result;

      const partes = resultado.split(",");

      resolve(partes[1]);
    };

    reader.onerror = () => {
      reject(
        new Error(
          "Não foi possível ler o arquivo."
        )
      );
    };

    reader.readAsDataURL(file);
  });


  const payload = {

    arquivo: base64,

    nomeArquivo: file.name,

    mimeType: file.type ||
      "application/octet-stream",

    empresa,

    numero,

    tipo,

    dataEmissao

  };


  const response = await fetch(
    GOOGLE_DRIVE_API_URL,
    {
      method: "POST",

      headers: {
        "Content-Type":
          "text/plain;charset=utf-8"
      },

      body: JSON.stringify(payload)
    }
  );


  if (!response.ok) {

    throw new Error(
      "O Google Drive não respondeu corretamente."
    );
  }


  const resultado =
    await response.json();


  if (!resultado.sucesso) {

    throw new Error(
      resultado.erro ||
      "Não foi possível enviar o arquivo."
    );
  }


  return {

    id: resultado.id,

    url: resultado.url,

    nome: resultado.nome,

    tamanho: resultado.tamanho,

    pasta: resultado.pasta

  };
}

function addEvent(id, event, callback) {
  const element = document.getElementById(id);

  if (!element) {
    console.warn(`Elemento #${id} não encontrado no HTML.`);
    return;
  }

  element.addEventListener(event, callback);
}

<<<<<<< HEAD
=======
document.getElementById("exportExcel").addEventListener("click", () => {

    const tabela = document.querySelector("#reportTable");

    if (!tabela) {
        alert("Tabela de relatório não encontrada.");
        return;
    }

    if (typeof XLSX === "undefined") {
        alert("A biblioteca Excel não foi carregada.");
        return;
    }

    const workbook = XLSX.utils.book_new();

    const worksheet = XLSX.utils.table_to_sheet(tabela.closest("table"));

    XLSX.utils.book_append_sheet(
        workbook,
        worksheet,
        "Relatório Fiscal"
    );

    XLSX.writeFile(
        workbook,
        "Relatorio_Fiscal_DIGITAXI.xlsx"
    );

});

>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
const enterSystemButton = document.getElementById("enterSystemButton");
const presentationScreen = document.getElementById("presentationScreen");

if (enterSystemButton) {

    enterSystemButton.addEventListener("click", () => {

        presentationScreen.classList.add("hidden");

        document
            .getElementById("authScreen")
            .classList.remove("hidden");

    });

}
<<<<<<< HEAD
window.visualizarPDF = visualizarPDF;
window.fecharVisualizadorPDF = fecharVisualizadorPDF;
=======
>>>>>>> 655ab54a0cdf6141935b43cdd87084f9eb0bcb37
window.editDocument = editDocument;
window.markPaid = markPaid;
window.deleteDocument = deleteDocument;
window.editCompany = editCompany;
window.toggleCompany = toggleCompany;
window.changeUserRole = changeUserRole;
window.toggleUser = toggleUser;
