const usuarios = [
  { login: "user1", senha: "1234" },
  { login: "user2", senha: "abcd" },
  { login: "user3", senha: "senha3" },
  { login: "user4", senha: "pass4" },
  { login: "user5", senha: "qwerty" },
  { login: "user6", senha: "1111" },
  { login: "user7", senha: "2222" },
  { login: "user8", senha: "3333" },
  { login: "user9", senha: "4444" },
  { login: "user10", senha: "5555" }
];

let tentativas = 3;

function autenticar() {
  let autenticado = false;
  let cancelado = false;

  let login = document.getElementById("login").value;
  let senha = document.getElementById("senha").value;
  let mensagem = document.getElementById("mensagem");

  do {
    let usuarioValido = usuarios.find(
      user => user.login === login && user.senha === senha
    );

    if (usuarioValido) {
      autenticado = true;
      mensagem.innerHTML = "Acesso Liberado";
      mensagem.className = "mensagem sucesso";
    } else {
      tentativas--;

      if (tentativas > 0) {
        mensagem.innerHTML = "Login incorreto! Tentativas restantes: " + tentativas;
        mensagem.className = "mensagem erro";
      }
    }

    break; // evita loop infinito no navegador

  } while (!autenticado && tentativas > 0 && !cancelado);

  if (!autenticado && tentativas === 0) {
    mensagem.innerHTML = "SISTEMA BLOQUEADO - Procure o Suporte";
    mensagem.className = "mensagem erro";
    document.querySelector("button").disabled = true;
  }
}