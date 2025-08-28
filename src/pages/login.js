import { useState } from "react";
import { useRouter } from "next/router";

const API_BASE = "http://localhost:8000/api";

export default function Login() {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [msg, setMsg] = useState("");
  const router = useRouter();

  async function getCsrfToken() {
    const res = await fetch(`${API_BASE}/csrf/`, { credentials: "include" });
    const data = await res.json();
    return data.csrfToken;
  }

  const submit = async (e) => {
    e.preventDefault();
    try {
      const csrfToken = await getCsrfToken();
      const res = await fetch(`${API_BASE}/login/`, {
        method: "POST",
        credentials: "include",
        headers: {
          "Content-Type": "application/json",
          "X-CSRFToken": csrfToken,
        },
        body: JSON.stringify({ username, password }),
      });
      const data = await res.json();
      if (res.ok && data.success) {
        // redirecionar conforme permissão
        if (data.user.is_staff) router.push("/admin");
        else router.push("/user");
      } else {
        setMsg(data.detail || "Login falhou");
      }
    } catch (err) {
      setMsg("Erro de conexão");
      console.error(err);
    }
  };

  return (
    <div style={{ padding: 20 }}>
      <h2>Login</h2>
      <form onSubmit={submit}>
        <div>
          <label>Usuário: </label>
          <input
            value={username}
            onChange={(e) => setUsername(e.target.value)}
          />
        </div>
        <div>
          <label>Senha: </label>
          <input
            type="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
          />
        </div>
        <button type="submit">Entrar</button>
      </form>
      {msg && <p style={{ color: "red" }}>{msg}</p>}
    </div>
  );
}
