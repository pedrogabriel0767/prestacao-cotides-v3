import { db, collection, addDoc } from "./firebase.js";

async function adicionar(){

    let tipo = document.getElementById("tipo").value;
    let categoria = document.getElementById("categoria").value;
    let valor = Number(document.getElementById("valor").value);
    let data = document.getElementById("data").value;

    await addDoc(collection(db, "movimentacoes"), {
        tipo,
        categoria,
        valor,
        data
    });

    alert("Salvo no Firebase com sucesso!");
}