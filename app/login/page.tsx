"use server"

import LoginForm from "@/components/login/LoginForm";
import style from "./style.module.scss";
import Link from "next/link";


export default async function Login() {
  return (
    <section className={style.container_login}>
      <LoginForm/>
      <Link href="/register">Créer un compte utilisateur</Link>
    </section>
  );
}
