let nomes = ["Vander", "Ana", "Maria", "João", "Pedro", "Lucas",
     "Carla", "Fernanda", "Ricardo", "Sofia", "Gustavo", "Camila",
      "Bruno", "Juliana", "Rafael", "Larissa", "Felipe", "Amanda",
      "Diego", "Isabela", "Leonardo", "Mariana", "Thiago", "Gabriela", "Matheus",
       "Carolina", "Eduardo", "Bianca", "Vinícius", "Larissa", "Bruna",
        "Gustavo", "Camila", "Felipe", "Amanda", "Diego", "Isabela",
         "Leonardo", "Mariana", "Thiago", "Gabriela", "Matheus"];


function buscar() {
    let nomeBusca =document.querySelector("#input").value;
    for (let i = 0; i < nomes.length; i++) {
        if (nomeBusca == nomes[i]) {
            console.log(nomeBusca + " encontrado!");
            document.querySelector("#saida").textContent = 
            nomeBusca + " encontrado!";
        }
        break;
    }
}






