
/* DESIGN GENERAL */
* {
    margin: 0;
    padding: 0;
    box-sizing: border-box;
}

body {
    font-family: 'Segoe UI', Arial, sans-serif;
    background: #10131c;
    color: #ffffff;
    min-height: 100vh;
}

/* ANTET */
header {
    text-align: center;
    padding: 55px 20px 35px;
}

header h1 {
    font-size: clamp(2rem, 5vw, 3.5rem);
    letter-spacing: 3px;
    color: #e8bd72;
    margin-bottom: 12px;
}

header p {
    color: #aeb4c3;
    font-size: 16px;
    line-height: 1.6;
}

/* CONTINUT PRINCIPAL */
main {
    width: min(1100px, 92%);
    margin: 0 auto 60px;
}

/* IMAGINE PRINCIPALA */
.galerie-principala {
    position: relative;
    width: 100%;
    height: 540px;
    overflow: hidden;
    border-radius: 20px;
    background: #202534;
    border: 1px solid #343b4c;
    box-shadow: 0 20px 55px rgba(0, 0, 0, 0.4);
}

.galerie-principala img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: opacity 0.35s ease, transform 0.6s ease;
}

.galerie-principala:hover img {
    transform: scale(1.025);
}

/* TITLUL GALERIEI */
.titlu-galerie {
    display: flex;
    justify-content: space-between;
    align-items: center;
    margin: 35px 0 20px;
    gap: 12px;
}

.titlu-galerie h2 {
    font-size: 23px;
    color: #f4f4f5;
}

.titlu-galerie span {
    color: #e8bd72;
    font-size: 14px;
}

/* MINIATURI */
.miniaturi {
    display: grid;
    grid-template-columns: repeat(6, 1fr);
    gap: 15px;
}

.miniatura {
    height: 115px;
    border: 2px solid transparent;
    border-radius: 12px;
    overflow: hidden;
    padding: 0;
    background: #202534;
    cursor: pointer;
    transition: 0.3s ease;
}

.miniatura img {
    width: 100%;
    height: 100%;
    object-fit: cover;
    display: block;
    transition: transform 0.35s ease;
}

.miniatura:hover img {
    transform: scale(1.1);
}

.miniatura:hover {
    border-color: #bc9a5f;
}

.miniatura.activ {
    border-color: #bc9a5f;
    box-shadow: 0 0 15px rgba(237, 194, 120, 0.35);
}

/* SUBSOL */
footer {
    text-align: center;
    padding: 25px 15px;
    color: #858c9c;
    border-top: 1px solid #292f3d;
    font-size: 14px;
}

/* ADAPTARE PENTRU TABLETE */
@media (max-width: 800px) {
    .galerie-principala {
        height: 420px;
    }

    .miniaturi {
        grid-template-columns: repeat(3, 1fr);
    }

    .miniatura {
        height: 110px;
    }
}

/* ADAPTARE PENTRU TELEFOANE */
@media (max-width: 500px) {
    header {
        padding-top: 35px;
    }

    .galerie-principala {
        height: 280px;
        border-radius: 14px;
    }

    .miniaturi {
        grid-template-columns: repeat(2, 1fr);
        gap: 10px;
    }

    .miniatura {
        height: 100px;
    }

    .titlu-galerie h2 {
        font-size: 19px;
    }
}
