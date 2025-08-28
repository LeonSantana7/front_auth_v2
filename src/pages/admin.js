import { useEffect, useState } from "react";
import { useRouter } from "next/router";

const API_BASE = "http://localhost:8000/api";

export default function AdminPage() {
  const [user, setUser] = useState(null);
  const router = useRouter();

  async function verify() {
    try {
      const res = await fetch(`${API_BASE}/verify/`, {
        credentials: "include",
      });
      if (!res.ok) throw new Error("Not authenticated");
      const data = await res.json();
      if (!data.user.is_staff) {
        alert("Você não tem permissão de admin");
        router.push("/user");
      } else {
        setUser(data.user);
      }
    } catch (err) {
      router.push("/login");
    }
  }

  useEffect(() => {
    verify();
  }, []);

  if (!user) return <p>Carregando...</p>;

  return (
    <div style={{ padding: 20 }}>
      <h1>Painel Admin</h1>
      <p>Olá, {user.username} (admin)</p>
      <LogoutButton />
    </div>
  );
}

function LogoutButton() {
  const router = useRouter();
  const API_BASE = "http://localhost:8000/api";

  async function logout() {
    try {
      const asRes = await fetch(`${API_BASE}/csrf/`, {
        credentials: "include",
      });
      const { csrfToken } = await asRes.json();
      await fetch(`${API_BASE}/logout/`, {
        method: "POST",
        credentials: "include",
        headers: {
          "X-CSRFToken": csrfToken,
        },
      });
    } catch (err) {
      console.error(err);
    } finally {
      router.push("/login");
    }
  }

  return <button onClick={logout}>Sair</button>;
}
