document.getElementById("formulario").addEventListener("submit", function(event){

    let nome = document.getElementById("nome").value;
    let email = document.getElementById("email").value;

    if(nome === "" // email ===""){
        alert ("Prencha todos os campos!");
}else{
    alert("Formulário enviado com sucesso");
});
}