function toast(msg, tipo = "info") {
    let cor = "#333";
    if (tipo === "erro") cor = "#e74c3c";
    if (tipo === "sucesso") cor = "#27ae60";
    if (tipo === "aviso") cor = "#f1c40f";
  
    Toastify({
      text: msg,
      duration: 3000,
      gravity: "top",
      position: "right",
      style: {
        background: cor,
        color: "#fff",
        borderRadius: "8px",
        fontWeight: "bold",
      }
    }).showToast();
  }
  

  function login() {    
    const email = document.getElementById("email").value.trim();
   const senha = document.getElementById("senha").value.trim();
 
   if (!email || !senha) return toast("Preencha todos os campos!");
 
   // Salvando o email no localStorage como usuário logado
   localStorage.setItem("usuarioLogado", email);
   
    // Mudando as seções visíveis
   document.getElementById("secLogin").style.display = "none";
   document.getElementById("secSistema").style.display = "block";
 
   // Carregando produtos e atualizando gráficos
   carregarProdutos();
   atualizarGrafico();
//VER
 function logout() {
    localStorage.removeItem("usuarioLogado");
    document.getElementById("secLogin").style.display = "block";
    document.getElementById("secSistema").style.display = "none";
 }
  //VER
   // Exibindo o toast de boas-vindas
  toast(`Bem-vindo, ${email}!`, "sucesso");
  }


// function login() {
//     const email = document.getElementById("email").value.trim();
//     const senha = document.getElementById("senha").value.trim();
  
//     if (!email || !senha) return toast ("Preencha todos os campos!");
  
//     localStorage.setItem("usuarioLogado", email);
//     document.getElementById("secLogin").style.display = "none";
//     document.getElementById("secSistema").style.display = "block";
  
//     carregarProdutos();
//     atualizarGrafico();
//   }
  
//   
  // ---------------- SEÇÕES ----------------
  function mostrarSecao(secao) {
    ["cadastro", "lista", "grafico"].forEach(id => {
      document.getElementById("secao-" + id).style.display = "none";
    });
    document.getElementById("secao-" + secao).style.display = "block";
  
    if (secao === "lista") carregarProdutos();
    if (secao === "grafico") atualizarGrafico();
  }
  
  // ---------------- PRODUTOS ----------------
  /*function cadastrarProduto() {
    const nome = document.getElementById("nome").value.trim();
    const categoria = document.getElementById("categoria").value.trim();
    const codigo = document.getElementById("codigo").value.trim();
    const preco = parseFloat(document.getElementById("preco").value);
    const quantidade = parseInt(document.getElementById("quantidade").value);
  
    if (!nome || !categoria || !codigo || isNaN(preco) || isNaN(quantidade))
      return toast("Preencha todos os campos corretamente!");
  
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    if (produtos.some(p => p.codigo === codigo))
      return toast("Código já cadastrado!");
  
    produtos.push({ nome, categoria, codigo, preco, quantidade });
    localStorage.setItem("produtos", JSON.stringify(produtos));
  
    toast("Produto cadastrado!");
    ["nome", "categoria", "codigo", "preco", "quantidade"]
      .forEach(id => document.getElementById(id).value = "");
  
    carregarProdutos();
    atualizarGrafico();
  }*/

    // ---------------- PRODUTOS ----------------
function cadastrarProduto() {
    // Converte para maiúsculas ao capturar o valor
    const nome = document.getElementById("nome").value.trim().toUpperCase();
    const categoria = document.getElementById("categoria").value.trim().toUpperCase();
    const codigo = document.getElementById("codigo").value.trim().toUpperCase();
    const preco = parseFloat(document.getElementById("preco").value);
    const quantidade = parseInt(document.getElementById("quantidade").value);
  
    if (!nome || !categoria || !codigo || isNaN(preco) || isNaN(quantidade))
      return toast("Preencha todos os campos corretamente!");
  
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    if (produtos.some(p => p.codigo === codigo))
      return toast("Código já cadastrado!");
  
    produtos.push({ nome, categoria, codigo, preco, quantidade });
    localStorage.setItem("produtos", JSON.stringify(produtos));
  
    toast("Produto cadastrado!");
  
    ["nome", "categoria", "codigo", "preco", "quantidade"]
      .forEach(id => document.getElementById(id).value = "");
  
    carregarProdutos();
    atualizarGrafico();
  }
  
  
  function carregarProdutos() {
    const tabela = document.querySelector("#tabela-produtos tbody");
    tabela.innerHTML = "";
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    let totalGeral = 0;
  
    produtos.forEach((p, i) => {
      const total = p.preco * p.quantidade;
      totalGeral += total;
  
      tabela.innerHTML += `
        <tr>
          <td>${p.nome}</td>
          <td>${p.categoria}</td>
          <td>${p.codigo}</td>
          <td><input type="number" step="0.01" value="${p.preco}" id="preco-${i}"></td>
          <td><input type="number" value="${p.quantidade}" id="quantidade-${i}"></td>
          <td id="total-${i}">R$ ${total.toFixed(2)}</td>
          <td><button style="background:#a51717;color:#fff;" onclick="removerProduto(${i})">Excluir</button></td>
        </tr>`;
    });
  
    document.getElementById("total-geral").innerText =
      "💰 Valor Total do Estoque: R$ " + totalGeral.toFixed(2);
  }
  
  function filtrarProdutos() {
    const filtro = document.getElementById("filtro").value.toLowerCase();
    document.querySelectorAll("#tabela-produtos tbody tr").forEach(linha => {
      const nome = linha.cells[0].innerText.toLowerCase();
      const categoria = linha.cells[1].innerText.toLowerCase();
      linha.style.display = nome.includes(filtro) || categoria.includes(filtro) ? "" : "none";
    });
  }
  
  function salvarAlteracoes() {
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    let totalGeral = 0;
  
    produtos.forEach((p, i) => {
      const novoPreco = parseFloat(document.getElementById(`preco-${i}`).value);
      const novaQtd = parseInt(document.getElementById(`quantidade-${i}`).value);
  
      if (!isNaN(novoPreco)) p.preco = novoPreco;
      if (!isNaN(novaQtd)) p.quantidade = novaQtd;
  
      const novoTotal = p.preco * p.quantidade;
      totalGeral += novoTotal;
      document.getElementById(`total-${i}`).innerText = "R$ " + novoTotal.toFixed(2);
    });
  
    localStorage.setItem("produtos", JSON.stringify(produtos));
    document.getElementById("total-geral").innerText =
      "💰 Valor Total do Estoque: R$ " + totalGeral.toFixed(2);
    toast("Alterações salvas!");
    atualizarGrafico();
  }
  
  function removerProduto(i) {
    if (confirm("Remover este produto?")) {
      const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
      produtos.splice(i, 1);
      localStorage.setItem("produtos", JSON.stringify(produtos));
      carregarProdutos();
      atualizarGrafico();
    }
  }
  
  // ---------------- PDF ----------------
  function gerarPDF() {
    const { jsPDF } = window.jspdf;
    const doc = new jsPDF();
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    doc.text("Relatório de Produtos - CTRLSTOCK", 20, 10);
    let y = 20, totalGeral = 0;
  
    produtos.forEach(p => {
      const total = p.preco * p.quantidade;
      totalGeral += total;
      doc.text(
        `Nome: ${p.nome} | Cat: ${p.categoria} | Cod: ${p.codigo} | R$${p.preco} x ${p.quantidade} = R$${total.toFixed(2)}`,
        10, y
      );
      y += 10;
    });
  
    doc.text(`TOTAL GERAL: R$ ${totalGeral.toFixed(2)}`, 10, y + 10);
    doc.save("relatorio_produtos.pdf");
  }
  
  // ---------------- GRÁFICO ----------------
  let grafico = null;
  function atualizarGrafico() {
    const produtos = JSON.parse(localStorage.getItem("produtos") || "[]");
    const categorias = {};
    produtos.forEach(p => {
      categorias[p.categoria] = (categorias[p.categoria] || 0) + p.quantidade;
    });
  
    const ctx = document.getElementById("graficoEstoque").getContext("2d");
    if (grafico) grafico.destroy();
    grafico = new Chart(ctx, {
      type: "bar",
      data: {
        labels: Object.keys(categorias),
        datasets: [{
          label: "Quantidade em Estoque",
          data: Object.values(categorias),
          backgroundColor: "#a89806"
        }]
      },
      options: { responsive: true, scales: { y: { beginAtZero: true } } }
    });
  }
  
  // AUTO LOGIN
  window.onload = () => {
    const usuario = localStorage.getItem("usuarioLogado");
    if (usuario) {
      document.getElementById("secLogin").style.display = "none";
      document.getElementById("secSistema").style.display = "block";
      carregarProdutos();
      atualizarGrafico();
    }
  };
  