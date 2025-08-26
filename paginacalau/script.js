document.addEventListener("DOMContentLoaded", () => {
  const btnEs = document.querySelector(".es");
  const btnEn = document.querySelector(".en");

  btnEs.addEventListener("click", () => cambiarIdioma("es"));
  btnEn.addEventListener("click", () => cambiarIdioma("en"));

  function cambiarIdioma(lang) {
    const elementos = document.querySelectorAll("[data-es]");
    elementos.forEach(el => {
      el.textContent = el.getAttribute(`data-${lang}`);
    });
  }
});