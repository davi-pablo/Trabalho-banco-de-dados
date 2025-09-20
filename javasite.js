document.getElementById("search-destination").addEventListener("input", filtrarDestinos);
document.getElementById("distance").addEventListener("change", filtrarDestinos);
document.getElementById("price").addEventListener("change", filtrarDestinos);

function filtrarDestinos() {
    const searchQuery = document.getElementById("search-destination").value.toLowerCase();
    const distanceFilter = document.getElementById("distance").value;
    const priceFilter = document.getElementById("price").value;

    const destinos = document.querySelectorAll(".destino");
    destinos.forEach(destino => {
        const nome = destino.querySelector("h3").textContent.toLowerCase();
        const distancia = destino.getAttribute("data-distancia");
        const preco = destino.getAttribute("data-preco");

        const matchesSearch = nome.includes(searchQuery);
        const matchesDistance = distanceFilter ? distancia === distanceFilter : true;
        const matchesPrice = priceFilter ? preco === priceFilter : true;

        if (matchesSearch && matchesDistance && matchesPrice) {
            destino.style.display = "block";
        } else {
            destino
