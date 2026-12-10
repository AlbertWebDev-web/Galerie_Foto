// GALERIE FOTO - JAVASCRIPT

// Lista imaginilor din galerie
const imagini = [
    {
        url: "https://images.unsplash.com/photo-1470770841072-f978cf4d019e?w=1400",
        alt: "Peisaj montan cu lac și munți"
    },
    {
        url: "https://images.unsplash.com/photo-1500530855697-b586d89ba3ee?w=1400",
        alt: "Peisaj natural cu munți și lumină caldă"
    },
    {
        url: "https://images.unsplash.com/photo-1470252649378-9c29740c9fa8?w=1400",
        alt: "Răsărit de soare peste câmp"
    },
    {
        url: "https://images.unsplash.com/photo-1501785888041-af3ef285b470?w=1400",
        alt: "Lac montan înconjurat de natură"
    },
    {
        url: "https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1400",
        alt: "Pădure verde și lumină printre copaci"
    },
    {
        url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1400",
        alt: "Apus de soare peste munți și lac"
    }
];
// Selectăm elementele HTML
const imaginePrincipala = document.getElementById("imaginePrincipala");
const zonaMiniaturi = document.getElementById("miniaturi");

// Adăugăm titlul galeriei
zonaMiniaturi.insertAdjacentHTML("beforebegin", `
    <div class="titlu-galerie">
        <h2>Explorează imaginile</h2>
        <span id="numarImagine">Imaginea 1 din 6</span>
    </div>
`);

// Funcția care schimbă imaginea principală
function selecteazaImagine(index) {

    imaginePrincipala.src = imagini[index].url;
    imaginePrincipala.alt = imagini[index].alt;

    // Actualizăm numărul imaginii
    document.getElementById("numarImagine").textContent =
        `Imaginea ${index + 1} din ${imagini.length}`;

    // Evidențiem miniatura selectată
    const toateMiniaturile = document.querySelectorAll(".miniatura");

    toateMiniaturile.forEach((miniatura, pozitie) => {
        miniatura.classList.toggle("activ", pozitie === index);
        miniatura.setAttribute(
            "aria-pressed",
            pozitie === index ? "true" : "false"
        );
    });
}

// Construim miniaturile automat
imagini.forEach((imagine, index) => {

    const buton = document.createElement("button");

    buton.className = "miniatura";
    buton.type = "button";
    buton.setAttribute("aria-label", `Selectează: ${imagine.alt}`);
    buton.setAttribute("aria-pressed", "false");

    const poza = document.createElement("img");

    poza.src = imagine.url.replace("w=1400", "w=300");
    poza.alt = imagine.alt;
    poza.loading = "lazy";

    buton.appendChild(poza);

    buton.addEventListener("click", () => {
        selecteazaImagine(index);
    });

    zonaMiniaturi.appendChild(buton);
});

// Adăugăm subsolul paginii
document.body.insertAdjacentHTML("beforeend", `
    <footer>
        <p>© 2026 Galerie Foto | Creat cu HTML, CSS și JavaScript</p>
    </footer>
`);

// La deschiderea paginii apare prima imagine
selecteazaImagine(0);
