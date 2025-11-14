const campoLivro = document.getElementById("campoLivro");
const botaoAdicionar = document.getElementById("botaoAdicionar");

const campoBusca = document.getElementById("campoBusca");
const botaoBuscar = document.getElementById("botaoBuscar");

const campoLetra = document.getElementById("campoLetra");
const botaoContar = document.getElementById("botaoContar");

const botaoOrdenar = document.getElementById("botaoOrdenar");

const listaLivros = document.getElementById("listaLivros");
const textoResultado = document.getElementById("textoResultado");

let livros = [];

function mostrarLivros(lista) {
  listaLivros.innerHTML = "";
  lista.forEach(livro => {
    let li = document.createElement("li");
    li.textContent = livro;
    listaLivros.appendChild(li);
  });
}

botaoAdicionar.addEventListener("click", () => {
  const titulo = campoLivro.value.trim();

  if (titulo === "") {
    alert("Digite um título válido.");
    return;
  }

  livros.push(titulo);
  campoLivro.value = "";
  mostrarLivros(livros);
});

botaoBuscar.addEventListener("click", () => {
  const busca = campoBusca.value.toLowerCase();

  const filtrados = livros.filter(livro =>
    livro.toLowerCase().includes(busca)
  );

  mostrarLivros(filtrados);
});

botaoOrdenar.addEventListener("click", () => {
  livros.sort(); 
  mostrarLivros(livros);
});

botaoContar.addEventListener("click", () => {
  const letra = campoLetra.value.toLowerCase();

  if (letra === "") {
    alert("Digite uma letra.");
    return;
  }

  const quantidade = livros.filter(livro =>
    livro.toLowerCase().startsWith(letra)
  ).length;

  textoResultado.textContent = `Livros que começam com "${letra}": ${quantidade}`;
});
