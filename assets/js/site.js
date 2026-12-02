const dialog = document.querySelector(".plan-dialog");
const title = document.querySelector("#plan-title");
const unit = document.querySelector("#plan-unit");
const whatsapp = document.querySelector("#plan-whatsapp");
const picker = document.querySelector("#plan-picker");
const match = document.querySelector("#plan-match");
const matchLink = document.querySelector("#plan-match-link");
const phone = "https://wa.me/5551999438562";

function updateWhatsApp() {
  const preference = unit.value ? ` Minha unidade de preferência é ${unit.value}.` : "";
  const message = `Olá! Gostaria de consultar o plano mensal ${title.textContent}.${preference} Podem me informar valores, disponibilidade e condições?`;
  whatsapp.href = `${phone}?text=${encodeURIComponent(message)}`;
}

function openPlan(event) {
  const plan = event.currentTarget.dataset.plan;
  if (!plan || typeof dialog.showModal !== "function" || event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
  event.preventDefault();
  title.textContent = plan;
  unit.value = "";
  updateWhatsApp();
  dialog.showModal();
}

unit.addEventListener("change", updateWhatsApp);
document.querySelectorAll("[data-plan]").forEach(link => link.addEventListener("click", openPlan));
matchLink.addEventListener("click", openPlan);
picker.hidden = false;

const plans = {
  corte: { "2": "Essencial", "4": "Ritual" },
  combo: { "2": "Assinatura" }
};

picker.addEventListener("change", () => {
  match.textContent = "";
  matchLink.hidden = true;
});

picker.addEventListener("submit", (event) => {
  event.preventDefault();
  const selection = new FormData(picker);
  const plan = plans[selection.get("atendimento")]?.[selection.get("frequencia")];

  if (plan) {
    const planLink = document.querySelector(`[data-plan="${plan}"]`);
    match.textContent = `O plano ${plan} combina com a frequência e o atendimento que você escolheu.`;
    matchLink.textContent = `Consultar ${plan}`;
    matchLink.dataset.plan = plan;
    matchLink.href = planLink.href;
  } else {
    const message = "Olá! Gostaria de saber se há uma opção mensal para fazer corte e barba quatro vezes por mês.";
    match.textContent = "Para corte e barba quatro vezes por mês, consulte outras opções com a equipe.";
    matchLink.textContent = "Perguntar pelo WhatsApp";
    delete matchLink.dataset.plan;
    matchLink.href = `${phone}?text=${encodeURIComponent(message)}`;
  }

  matchLink.hidden = false;
});
