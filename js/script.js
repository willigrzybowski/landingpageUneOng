
//<!---------------------Carrossel----------------!>

  document.addEventListener("DOMContentLoaded", () => {
    const cards = document.querySelectorAll(".carroussel .card");
    const indicators = document.querySelectorAll(".indicators span");
    let currentIndex = 1; // começa no card central

    function updateCarousel(index) {
      // Atualiza cards
      cards.forEach((card, i) => {
        card.classList.toggle("active", i === index);
      });

      // Atualiza indicadores
      indicators.forEach((dot, i) => {
        dot.classList.toggle("active", i === index);
      });

      currentIndex = index;
    }

    // Clique nos cards laterais
    cards.forEach((card, i) => {
      card.addEventListener("click", () => {
        updateCarousel(i);
      });
    });

    // Clique nos indicadores (opcional, se quiser manter)
    indicators.forEach((dot, i) => {
      dot.addEventListener("click", () => {
        updateCarousel(i);
      });
    });

    // Inicializa
    updateCarousel(currentIndex);
  });

