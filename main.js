var map = L.map('map').setView([41.2, 74.7], 7);

L.tileLayer('https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png', {
    maxZoom: 18,
}).addTo(map);

var places = [
    {
        name: "Сулайман-То",
        coords: [40.5283, 72.8003],
        img: "https://i.imgur.com/QS3O8eN.jpeg",
        desc: "Музейный комплекс в Оше",
        region: "Ош"
    },
    {
        name: "Бурана",
        coords: [42.6610, 75.2848],
        img: "https://i.imgur.com/WP0aQfZ.jpeg",
        desc: "Башня X века в Чуй области",
        region: "Чуй"
    },
    {
        name: "Манас Ордосу",
        coords: [42.5228, 72.2427],
        img: "https://i.imgur.com/EatZl0c.jpeg",
        desc: "Культурный комплекс в Таласе",
        region: "Талас"
    },
    {
        name: "Ала-Арча",
        coords: [42.5632, 74.4870],
        img: "https://i.imgur.com/ncVZ9Vv.jpeg",
        desc: "Национальный парк под Бишкеком",
        region: "Бишкек"
    }
];

places.forEach(p => {
    L.marker(p.coords).addTo(map).on("click", () => {
        document.getElementById("infoCard").innerHTML = `
            <img src="${p.img}" class="big-img" />
            <h3>${p.name}</h3>
            <p>${p.desc}</p>
            <p>Регион: ${p.region}</p>
            <button class='read-more'>Читать далее</button>
        `;
    });
});

document.querySelectorAll(".page").forEach(page => {
    page.addEventListener("click", () => {
        document.querySelector(".page.active").classList.remove("active");
        page.classList.add("active");
    });
});
