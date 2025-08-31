// Pegar todos os itens do menu e seções
const menuItems = document.querySelectorAll("nav li");
const sections = document.querySelectorAll(".sessao");

// Mostrar seção ao passar o mouse
menuItems.forEach(item => {
  item.addEventListener("mouseenter", () => {
    const target = item.getAttribute("data-section");

    // Esconde todas
    sections.forEach(sec => sec.classList.remove("active"));
    menuItems.forEach(li => li.classList.remove("active"));

    // Mostra a correta
    document.getElementById(target).classList.add("active");
    item.classList.add("active");
  });
});
