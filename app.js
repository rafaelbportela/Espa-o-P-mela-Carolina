const BUSINESS = {
  whatsappNumber: "5517999999999",
  instagramUrl: "https://www.instagram.com/",
  message: "Olá, gostaria de agendar um horário no Studio Pâmela Godoy."
};

const services = [
  {
    icon: "scissors",
    title: "Cabelo",
    description: "Cuidados completos para valorizar textura, brilho, movimento e saude dos fios."
  },
  {
    icon: "wind",
    title: "Escova",
    description: "Finalizacao elegante para o dia a dia, eventos e momentos especiais."
  },
  {
    icon: "sparkles",
    title: "Tratamentos",
    description: "Protocolos personalizados para recuperacao, nutricao, hidratacao e brilho."
  },
  {
    icon: "palette",
    title: "Coloracao",
    description: "Cor com técnica, critério e acabamento sofisticado para realçar sua identidade."
  },
  {
    icon: "scan-face",
    title: "Corte",
    description: "Cortes femininos pensados para seu rosto, estilo e rotina de manutencao."
  },
  {
    icon: "plus-circle",
    title: "Outros serviços",
    description: "Estrutura pronta para incluir novas especialidades, combos e atendimentos."
  }
];

function whatsappUrl(extra = "") {
  const text = encodeURIComponent(`${BUSINESS.message}${extra ? ` ${extra}` : ""}`);
  return `https://wa.me/${BUSINESS.whatsappNumber}?text=${text}`;
}

function renderServices() {
  const grid = document.querySelector("#services-grid");
  if (!grid) return;

  grid.innerHTML = services
    .map(
      (service) => `
        <article class="service-card reveal">
          <span class="service-icon" aria-hidden="true">
            <i data-lucide="${service.icon}" class="h-5 w-5"></i>
          </span>
          <h3>${service.title}</h3>
          <p>${service.description}</p>
          <a class="btn btn-secondary js-service-whatsapp" href="${whatsappUrl(`Tenho interesse em ${service.title}.`)}">
            <i data-lucide="message-circle" class="h-4 w-4"></i>
            Agendar
          </a>
        </article>
      `
    )
    .join("");
}

function setupWhatsappLinks() {
  document.querySelectorAll(".js-whatsapp").forEach((link) => {
    link.setAttribute("href", whatsappUrl());
    link.setAttribute("target", "_blank");
    link.setAttribute("rel", "noreferrer");
  });
}

function setupMenu() {
  const toggle = document.querySelector("[data-menu-toggle]");
  const menu = document.querySelector("[data-mobile-menu]");
  if (!toggle || !menu) return;

  toggle.addEventListener("click", () => {
    menu.classList.toggle("hidden");
    const isOpen = !menu.classList.contains("hidden");
    toggle.setAttribute("aria-label", isOpen ? "Fechar menu" : "Abrir menu");
  });

  menu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => menu.classList.add("hidden"));
  });
}

function setupRevealAnimations() {
  const elements = document.querySelectorAll(".reveal");
  if (!("IntersectionObserver" in window)) {
    elements.forEach((element) => element.classList.add("is-visible"));
    return;
  }

  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.16 }
  );

  elements.forEach((element) => observer.observe(element));
}

function setupCurrentYear() {
  const year = document.querySelector("#year");
  if (year) year.textContent = new Date().getFullYear();
}

document.addEventListener("DOMContentLoaded", () => {
  renderServices();
  setupWhatsappLinks();
  setupMenu();
  setupRevealAnimations();
  setupCurrentYear();

  if (window.lucide) {
    window.lucide.createIcons();
  }
});
