const formDbz = document.getElementById('form-dbz');
const listaGuerreiros = document.getElementById('lista-guerreiros');

formDbz.addEventListener('submit', async (evento) => {
  evento.preventDefault();

  const termo = document.getElementById('busca-guerreiro').value.trim();
  // encodeURIComponent garante que espaços (ex: "Super Buu") não quebrem a URL
  const url = `https://dragonball-api.com/api/characters?name=${encodeURIComponent(termo)}`;

  listaGuerreiros.innerHTML = '<p class="mensagem">Procurando ki pelo universo...</p>';

  try {
    const resposta = await axios.get(url);
    const guerreiros = resposta.data; // A API retorna um Array diretamente

    // Quando não encontra ninguém, a API retorna status 200 com array vazio []
    if (!Array.isArray(guerreiros) || guerreiros.length === 0) {
      listaGuerreiros.innerHTML = `<div class="mensagem erro">Nenhum guerreiro encontrado para "${termo}".</div>`;
      return;
    }

    // Mapeia cada item do array para um card HTML
    listaGuerreiros.innerHTML = guerreiros
      .map((personagem) => `
        <article class="card">
          <img src="${personagem.image}" alt="${personagem.name}">
          <h3>${personagem.name}</h3>
          <p><strong>Raça:</strong> ${personagem.race}</p>
          <p><strong>Ki Base:</strong> ${personagem.ki}</p>
        </article>
      `)
      .join('');
  } catch (erro) {
    console.error(erro);
    listaGuerreiros.innerHTML = '<div class="mensagem erro">Erro ao conectar com a Dragon Ball API.</div>';
  }
});