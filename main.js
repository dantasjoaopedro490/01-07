async function carregar() {
    cards.innerHTML = "<h2>Carregando...</h2>";

    try {
        const resposta = await fetch("https://dattebayo-api.onrender.com/characters");

        if (!resposta.ok) {
            throw new Error("Erro na requisição");
        }

        const dados = await resposta.json();
        console.log(dados);

        const personagens = dados.characters || dados;

        cards.innerHTML = "";

        personagens.forEach(personagem => {
            const imagem = personagem.images?.[0] || "https://via.placeholder.com/300x400?text=Sem+Imagem";

            cards.innerHTML += `
                <div class="card">
                    <img src="${imagem}" alt="${personagem.name}">
                    <h2>${personagem.name}</h2>
                    <p>${personagem.rank?.ninjaRank?.PartI ?? "Sem informação"}</p>
                </div>
            `;
        });

    } catch (e) {
        cards.innerHTML = "<h2>Erro ao carregar dados.</h2>";
        console.error(e);
    }
}