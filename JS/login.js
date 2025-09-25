
  document.getElementById("btnLogin").addEventListener("click", async function() {
    const email = document.getElementById("email").value;
    const senha = document.getElementById("senha").value;

    if (!email || !senha) {
      alert("Preencha todos os campos!");
      return;
    }

    try {
      const response = await fetch("https://suaapi.com/login", {  // 🔹 troque pela URL da sua API
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify({
          email: email,
          senha: senha
        })
      });

      if (!response.ok) {
        throw new Error("Erro ao fazer login");
      }

      const data = await response.json();
      console.log("Resposta da API:", data);

      // 🔹 Exemplo: se vier um token, salva no localStorage
      if (data.token) {
        localStorage.setItem("token", data.token);
        alert("Login realizado com sucesso!");
        window.location.href = "paginaPrincipal.html"; // redireciona
      } else {
        alert("Usuário ou senha inválidos!");
      }

    } catch (error) {
      console.error(error);
      alert("Erro de conexão com a API");
    }
  });