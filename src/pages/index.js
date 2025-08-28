import Link from "next/link";

export default function Home() {
  return (
    <div style={{ padding: 20 }}>
      <h1>POC Auth</h1>
      <ul>
        <li>
          <Link href="/login">Login</Link>
        </li>
        <li>
          <Link href="/admin">Área Admin</Link>
        </li>
        <li>
          <Link href="/user">Área Usuário</Link>
        </li>
      </ul>
    </div>
  );
}
