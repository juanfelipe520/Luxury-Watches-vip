const rutaJson = window.location.pathname.includes('views/') ? '../data/noticias.json' : 'data/noticias.json';

fetch(rutaJson)
    .then(res => {
        if (!res.ok) throw new Error("Fallo en lectura JSON");
        return res.json();
    })
    .then(data => {
        const con = document.getElementById('noticias');
        if(!con) return;
        con.innerHTML = '';
        data.forEach(n => {
            con.innerHTML += `
                <div class="card">
                    <h3><i class="fa-solid fa-newspaper" style="color: #d4af37; margin-right: 8px;"></i>${n.titulo}</h3>
                    <p>${n.texto}</p>
                </div>`;
        });
    })
    .catch(err => console.error(err));