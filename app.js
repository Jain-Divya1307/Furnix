
const menu = document.getElementById("menu");
const list = document.getElementById("list");
const bars = document.querySelector(".fa-bars");

menu.addEventListener('click', (e) => {
    e.preventDefault();

    list.classList.toggle('navlist-active');

    // Toggle icon properly
    bars.classList.toggle('fa-bars');
    bars.classList.toggle('fa-xmark');
});