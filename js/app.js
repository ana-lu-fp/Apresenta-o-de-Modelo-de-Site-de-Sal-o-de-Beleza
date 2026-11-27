
const WHATSAPP_SALAO = "5511987654321";

function navegarPara(sectionId) {
    const el = document.getElementById(sectionId);
    if (el) {
        el.scrollIntoView({ behavior: "smooth" });
        atualizarAbaAtiva(sectionId);
    }
}

function atualizarAbaAtiva(sectionId) {
    document.querySelectorAll("#desktopNav a").forEach(link => {
        link.classList.toggle("active", link.getAttribute("data-target") === sectionId);
    });
}

function toggleMobileMenu() {
    const drawer = document.getElementById("mobileNavDrawer");
    if (drawer) drawer.classList.toggle("open");
}

function selecionarProcedimento(nomeProcedimento) {
    const select = document.getElementById("cliServico");
    if (select) {
        select.value = nomeProcedimento;
    }
    navegarPara("agendamento");
}

function enviarAgendamentoWhatsApp(event) {
    event.preventDefault();
    const nome = document.getElementById("cliNome").value.trim();
    const servico = document.getElementById("cliServico").value;
    const profissional = document.getElementById("cliProfissional").value;
    const horario = document.getElementById("cliDataTurno").value.trim();

    const mensagem = `Olá, *Ateliê Belle Époque*! Gostaria de agendar um horário:\n\n` +
        `*Nome:* ${nome}\n` +
        `*Procedimento:* ${servico}\n` +
        `*Profissional:* ${profissional}\n` +
        `*Dia/Horário:* ${horario}`;

    const url = `https://wa.me/${WHATSAPP_SALAO}?text=${encodeURIComponent(mensagem)}`;
    window.open(url, "_blank");
}

/* CARROSSEL */
let currentClinicSlide = 0;

function initCarouselDots() {
    const track = document.getElementById("clinicTrack");
    const dotsContainer = document.getElementById("carouselDots");
    if (!track || !dotsContainer) return;

    const total = track.children.length;
    dotsContainer.innerHTML = Array.from({ length: total }).map((_, idx) => `
        <button class="dot ${idx === 0 ? 'active' : ''}" onclick="goToClinicSlide(${idx})" aria-label="Slide ${idx + 1}"></button>
    `).join("");
}

function updateCarouselUI() {
    const track = document.getElementById("clinicTrack");
    const dots = document.querySelectorAll("#carouselDots .dot");
    if (!track) return;

    track.style.transform = `translateX(-${currentClinicSlide * 100}%)`;
    dots.forEach((dot, idx) => {
        dot.classList.toggle("active", idx === currentClinicSlide);
    });
}

function moveClinicSlide(step) {
    const track = document.getElementById("clinicTrack");
    if (!track) return;
    const total = track.children.length;
    currentClinicSlide = (currentClinicSlide + step + total) % total;
    updateCarouselUI();
}

function goToClinicSlide(index) {
    currentClinicSlide = index;
    updateCarouselUI();
}

document.addEventListener("DOMContentLoaded", () => {
    initCarouselDots();
    if (window.lucide) window.lucide.createIcons();
    setInterval(() => moveClinicSlide(1), 6000);
});
