async function buscarPokemon(){

    const nome = document.getElementById("pokemonInput").value.toLowerCase();
    
    const resultado = document.getElementById("resultado");
    
    if(!nome){
    resultado.innerHTML = "Digite um nome!";
    return;
    }
    
    try {
    
    const res = await fetch(`https://pokeapi.co/api/v2/pokemon/${nome}`);
    
    if(!res.ok){
    throw new Error("Pokémon não encontrado");
    }
    
    const data = await res.json();
    
    resultado.innerHTML = `
    <h2>${data.name.toUpperCase()}</h2>
    <img src="${data.sprites.front_default}">
    <p><strong>Tipo:</strong> ${data.types.map(t => t.type.name).join(", ")}</p>
    <p><strong>Altura:</strong> ${data.height}</p>
    <p><strong>Peso:</strong> ${data.weight}</p>
    `;
    
    } catch(error){
    
    resultado.innerHTML = "❌ Pokémon não encontrado ou erro na conexão";
    
    console.log(error);
    }
    
    }