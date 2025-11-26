"use server"

import { RegisterForm } from "@/components/register/RegisterForm";
import style from "./style.module.scss";
import Link from "next/link";


export default async function Register() {

  return (
    <div className={style.container_register}>
      <RegisterForm/>
      <Link className={style.lien} href="./login">Déjà enregistré : se connecter</Link>
    </div>
  );
}
