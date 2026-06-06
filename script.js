const WHATSAPP = "5521980405641";
const form = document.getElementById("quoteForm");
const saveStatus = document.getElementById("saveStatus");
const clearForm = document.getElementById("clearForm");
const storageKey = "cotacao_21go_vitor_v2";

document.getElementById("menuBtn").addEventListener("click", () => {
  document.getElementById("nav").classList.toggle("open");
});

document.querySelectorAll(".nav a").forEach(a => {
  a.addEventListener("click", () => document.getElementById("nav").classList.remove("open"));
});

function toast(type, title, text){
  const area = document.getElementById("toastArea");
  const item = document.createElement("div");
  item.className = `toast ${type}`;
  item.innerHTML = `<div>${type === "error" ? "⚠️" : "✅"}</div><div><strong>${title}</strong><small>${text}</small></div>`;
  area.appendChild(item);
  setTimeout(() => item.remove(), 5200);
}

function loadForm(){
  const saved = localStorage.getItem(storageKey);
  if(!saved) return;
  const data = JSON.parse(saved);
  Object.keys(data).forEach(key => {
    if(form.elements[key]) form.elements[key].value = data[key];
  });
}

function saveForm(){
  const data = Object.fromEntries(new FormData(form).entries());
  localStorage.setItem(storageKey, JSON.stringify(data));
  saveStatus.textContent = "Dados salvos automaticamente neste aparelho.";
}

form.addEventListener("input", saveForm);
form.addEventListener("change", saveForm);

clearForm.addEventListener("click", () => {
  localStorage.removeItem(storageKey);
  form.reset();
  form.querySelectorAll(".field-error").forEach(el => el.classList.remove("field-error"));
  saveStatus.textContent = "Dados limpos.";
  toast("success", "Tudo limpo", "As informações salvas neste aparelho foram apagadas.");
});

form.addEventListener("submit", (e) => {
  e.preventDefault();

  const required = ["nome", "whatsapp", "modelo", "ano", "uso"];
  let firstError = null;

  form.querySelectorAll(".field-error").forEach(el => el.classList.remove("field-error"));

  required.forEach(name => {
    const field = form.elements[name];
    if(!field.value.trim()){
      field.classList.add("field-error");
      if(!firstError) firstError = field;
    }
  });

  if(firstError){
    toast("error", "Faltam algumas informações", "Preencha os campos destacados para enviar sua cotação ao Vitor.");
    firstError.scrollIntoView({behavior:"smooth", block:"center"});
    firstError.focus();
    return;
  }

  saveForm();
  const data = Object.fromEntries(new FormData(form).entries());
  const msg = `Olá, Vitor! Vim pelo site e quero fazer uma cotação da 21Go.%0A%0A` +
  `Nome: ${data.nome || ""}%0AWhatsApp: ${data.whatsapp || ""}%0A` +
  `Veículo: ${data.modelo || ""}%0AAno: ${data.ano || ""}%0A` +
  `Placa: ${data.placa || "Não informado"}%0AUso: ${data.uso || ""}%0A` +
  `Observação: ${data.obs || "Nenhuma"}`;
  toast("success", "Cotação pronta", "Abrindo WhatsApp com os dados preenchidos.");
  setTimeout(() => window.open(`https://wa.me/${WHATSAPP}?text=${msg}`, "_blank"), 500);
});

loadForm();

const reveals = document.querySelectorAll(".reveal");
const observer = new IntersectionObserver(entries => {
  entries.forEach(entry => {
    if(entry.isIntersecting) entry.target.classList.add("visible");
  });
}, { threshold: 0.12 });
reveals.forEach(el => observer.observe(el));

const activities = [
  ["Cotação iniciada", "Cliente de Campo Grande solicitou análise."],
  ["Atendimento em andamento", "Motorista pediu informações sobre proteção 24h."],
  ["Nova simulação", "Cliente informou dados do veículo para cotação."],
  ["Contato pelo WhatsApp", "Pessoa interessada chamou o consultor Vitor."]
];

const activity = document.getElementById("activity");
const activityTitle = document.getElementById("activityTitle");
const activityText = document.getElementById("activityText");

function showActivity(){
  const item = activities[Math.floor(Math.random() * activities.length)];
  activityTitle.textContent = item[0];
  activityText.textContent = item[1];
  activity.classList.add("show");
  setTimeout(() => activity.classList.remove("show"), 5200);
}

setTimeout(showActivity, 2500);
setInterval(showActivity, 14500);