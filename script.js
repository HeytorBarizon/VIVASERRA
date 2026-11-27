// MENU MOBILE
const menuToggle = document.getElementById("menu-toggle");
const navLinks = document.getElementById("nav-links");

menuToggle.addEventListener("click", () => {
  navLinks.classList.toggle("open");
});

// ELEMENTOS DO MODAL
const modal = document.getElementById("modal");
const modalImg = document.getElementById("modal-img");
const modalTitulo = document.getElementById("modal-titulo");
const modalDescricao = document.getElementById("modal-descricao");
const reservaForm = document.getElementById("reserva-form");
const bannerSelector = document.getElementById("banner-selector");
const bannerImg = document.getElementById("banner-img");
const bannerFileInput = document.getElementById("banner-file-input");

function verDetalhesDestino(nome, local, descricao, imagemUrl) {
  modalImg.src = imagemUrl;
  modalImg.classList.remove("hidden");
  modalTitulo.textContent = `${nome} (${local})`;
  modalDescricao.textContent = descricao;
  reservaForm.classList.add("hidden");
  bannerSelector.classList.add("hidden");
  modal.classList.remove("hidden");
}

function ampliarFoto(imagemUrl, legenda) {
  modalImg.src = imagemUrl;
  modalImg.classList.remove("hidden");
  modalTitulo.textContent = legenda;
  modalDescricao.textContent = "Registro fotográfico dos roteiros Viva Serra.";
  reservaForm.classList.add("hidden");
  bannerSelector.classList.add("hidden");
  modal.classList.remove("hidden");
}

function abrirModalReserva(pacote) {
  modalImg.classList.add("hidden");
  modalTitulo.textContent = "Reservar Experiência";
  modalDescricao.textContent = `Pacote selecionado: ${pacote}. Preencha os dados abaixo para solicitar sua reserva.`;
  reservaForm.classList.remove("hidden");
  bannerSelector.classList.add("hidden");
  modal.classList.remove("hidden");
}

function abrirModalBanner() {
  modalImg.classList.add("hidden");
  modalTitulo.textContent = "Alterar Imagem do Banner";
  modalDescricao.textContent = "Selecione uma foto do seu computador ou escolha uma das paisagens abaixo:";
  reservaForm.classList.add("hidden");
  bannerSelector.classList.remove("hidden");
  modal.classList.remove("hidden");
}

function mudarBannerUrl(novaUrl) {
  bannerImg.src = novaUrl;
  fecharModal();
}

bannerFileInput.addEventListener("change", (e) => {
  const file = e.target.files[0];
  if (file) {
    bannerImg.src = URL.createObjectURL(file);
    fecharModal();
  }
});

function fecharModal() {
  modal.classList.add("hidden");
}

reservaForm.addEventListener("submit", (e) => {
  e.preventDefault();
  alert("Solicitação de reserva enviada com sucesso! Nossa equipe entrará em contato.");
  reservaForm.reset();
  fecharModal();
});

// FORMULÁRIO DE CONTATO
const contactForm = document.getElementById("contact-form");
const feedback = document.getElementById("contato-feedback");

contactForm.addEventListener("submit", (e) => {
  e.preventDefault();
  const nome = document.getElementById("contato-nome").value;
  feedback.textContent = `Obrigado, ${nome}! Sua mensagem foi enviada com sucesso.`;
  contactForm.reset();
});