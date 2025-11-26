
import style from "./style.module.scss";
import Image from "next/image";
import avatar from "@/public/images/avatar.webp"

export default function BienvenueEdition() {
  return (
    <div className={style.container_bienvenu_edition}>
      <Image src={avatar} alt="Image de l'avatar de yannick biot"/>
      <p>Editeur de contenu</p>
    </div>
  );
}