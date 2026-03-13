async function BuscarDominio() {
    const dominio = document.querySelector(".dominio").value;
    const result = document.querySelector(".result");

    document.querySelector(".dominio").value = "";

    try {
    const api = await fetch(
        `https://brasilapi.com.br/api/registrobr/v1/${dominio}`
    );
    const dados = await api.json();
    result.innerHTML =
    `${dados.fqdn}`;
    console.log(dados)
    } catch (err) {
        console.log("Erro na chamada: " + err);
    }

}

async function copiarTexto() {

    const textCopiar = await BuscarDominio();

        if(textCopiar) {
            try {
                await navigator.clipboard.writeText(textCopiar);
                alert("Domínio copiado: " + textCopiar)
            } catch (error) {
                console.error("Erro:" + error);
            }

        }
    }


