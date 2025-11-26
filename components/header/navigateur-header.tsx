"use client";

import Image from "next/image";
import iconeAboutMe from "@/public/images/iconeAboutMe.svg";
import iconeCommuniquer from "@/public/images/iconeCommuniquer.svg";
import iconeProjet from "@/public/images/iconeProjet.svg";
import iconeStack from "@/public/images/iconeStack.svg";
import iconeLogout from "@/public/images/iconeLogout.svg";
import iconeEdition from "@/public/images/iconeEdition.svg";
import iconeLogin from "@/public/images/iconeLogin.svg";
import style from "./header.module.scss";
import Link from "next/link";

export default function NavigateurHeader() {
  return (
    <nav className={style.nav}>
      <ul>
        <li title="Mes projets">
          <Link href="#liste_projetsFavoris">
            <div>
              <Image
                src={iconeProjet}
                alt="lien vers les projets du portfolio"
                id="menu_portfolio"
                className={style.icone}
              />
            </div>
            <p>Projets réalisés</p>
          </Link>
        </li>
        <li title="Ma Stack">
          <Link href="#MesTechnos">
            <div>
              <Image
                src={iconeStack}
                alt="lien vers les compétences technique du propriétaire du portfolio"
                id="menu_portfolio"
                className={style.icone}
              />
            </div>
            <p>Stack technique</p>
          </Link>
        </li>
        <li title="Mon CV">
          <a href="/documents/cv.pdf" target="_blank" rel="noopener noreferrer">
            <div>
              <Image
                src={iconeAboutMe}
                id="menu_cv"
                className={style.logo_cv}
                alt="Lien vers le telechargement de CV"></Image>
            </div>
            <p>Parcours</p>
          </a>
        </li>
        <li title="Editeur de contenu">
          <Link href="/edition">
            <div>
              <Image
                src={iconeEdition}
                alt="lien vers la page d'édition du portfolio "
                id="menu_edit"
                className={style.icone}
              />
            </div>
          </Link>
        </li>
        <li title="Me Contacter">
          <Link href="#Contact">
            <div>
              <Image
                src={iconeCommuniquer}
                alt="lien pour contacter le propriétaire du portfolio"
                id="menu_contact"
                className={style.icone}
              />
            </div>
            <p>Me contacter</p>
          </Link>
        </li>
        <li title="Se connecter">
          <Link href="/login">
            <div>
              <Image
                src={iconeLogin}
                alt="lien pour logout"
                id="menu_logout"
                className={style.logo_cv}
              />
            </div>
          </Link>
        </li>
        <li title="Se déconnecter">
          <Link href="">
            <div>
              <Image
                src={iconeLogout}
                alt="lien pour logout"
                id="menu_logout"
                className={style.icone}
              />
            </div>
          </Link>
        </li>
      </ul>
    </nav>
  );
}
