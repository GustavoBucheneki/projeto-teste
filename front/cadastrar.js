const formCadastro = document.getElementById("formCadastro");

if (formCadastro) {
    formCadastro.addEventListener("submit", function(event) {
        const campoImagem = document.getElementById("imagem");
        const campoArquivo = document.getElementById("arquivoImagem");
        const campoNome = document.getElementById("nome");
        const campoDescricao = document.getElementById("descricao");
        const campoPreco = document.getElementById("preco");

        const imagem = campoImagem.value.trim();
        const nome = campoNome.value.trim();
        const descricao = campoDescricao.value.trim();
        const preco = campoPreco.value.trim();

        const temArquivo = campoArquivo.files.length > 0;

        if ((imagem === "" && !temArquivo) || nome === "" || descricao === "" || preco === "") {
            event.preventDefault();
            alert("Por favor, preencha todos os campos e adicione uma imagem.");
        }
    });
}

function gerenciarElementosPreview(previewElement, containerIcone, srcUrl) {
    if (srcUrl) {
        previewElement.src = srcUrl;
        previewElement.style.display = "block";
        containerIcone.style.display = "none";
        
        document.getElementById("dropzone").style.borderColor = "rgba(255, 255, 255, 0.4)";
    } else {
        previewElement.style.display = "none";
        containerIcone.style.display = "flex";
        document.getElementById("dropzone").style.borderColor = "rgba(255, 255, 255, 0.15)";
    }
}

function mostrarPreview() {
    const input = document.getElementById("imagem");
    const preview = document.getElementById("previewImagem");
    const containerIcone = document.getElementById("container-icone");

    if (input.value.trim() !== "") {
        gerenciarElementosPreview(preview, containerIcone, input.value.trim());
    } else {
        gerenciarElementosPreview(preview, containerIcone, null);
    }
}

function mostrarPreviewArquivo() {
    const arquivoInput = document.getElementById("arquivoImagem");
    const preview = document.getElementById("previewImagem");
    const containerIcone = document.getElementById("container-icone");

    if (arquivoInput.files && arquivoInput.files[0]) {
        const reader = new FileReader();

        reader.onload = function(e) {
            gerenciarElementosPreview(preview, containerIcone, e.target.result);
        }

        reader.readAsDataURL(arquivoInput.files[0]);
    }
}

function ativarInputImagem() {
    document.getElementById("arquivoImagem").click();
}