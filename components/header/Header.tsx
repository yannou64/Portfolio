"use server";

import style from "./header.module.scss";
import Link from "next/link";
import ButtonBurger from "./button-burger";
import NavigateurHeader from "./navigateur-header";

export default async function Header() {

  return (
    // Si admin identifié on charge le style adminStyle
    <header className={`${style.header}`}>
      {/* Pour accéder à la page login, on double clique sur le h1 */}
      <Link
        className={style.logo}
        href="/">
        Yannick Biot
      </Link>
      <ButtonBurger/>
      <NavigateurHeader/>
    </header>
  );
}
