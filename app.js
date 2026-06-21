import { db, collection, getDocs } from "./firebase.js";

async function carregar(){

    const querySnapshot = await getDocs(collection(db, "movimentacoes"));

    let entradas = 0;
    let saidas = 0;

    const tabela = document.getElementById("tabela");
    tabela.innerHTML = "";

    querySnapshot.forEach((doc) => {
        const item = doc.data();

        tabela.innerHTML += `
        <tr>
            <td>${item.tipo}</td>
            <td>${item.categoria}</td>
            <td>R$ ${item.valor}</td>
            <td>${item.data}</td>
        </tr>
        `;

        if(item.tipo === "entrada") entradas += item.valor;
        if(item.tipo === "saida") saidas += item.valor;
    });

    document.getElementById("entradas").innerText = "R$ " + entradas;
    document.getElementById("saidas").innerText = "R$ " + saidas;
    document.getElementById("saldo").innerText = "R$ " + (entradas - saidas);
}

carregar();