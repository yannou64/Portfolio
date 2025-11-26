"use server";

import style from "./style.module.scss";
// import Techno from "./Formulaires/Technos/Techno.jsx";
// import Projet from "./Formulaires/Projets/Projets.jsx";
import BienvenueEdition from "@/components/edition/formulaires/BienvenueEdition/BienvenueEdition";

export default async function Edition() {
  return (
    <section id="container_edition" className={style.container_edition}>
      <title>Page d&lsquo;édition du portfolio - yannick biot</title>
      <meta
        name="description"
        content="A partir de cette page le contenu du portfolio de yannick biot peut être mis à jours dynamiquement"
      />
      <section id="editDisplay" className={style.editDisplay}>
        <div id="collectionList" className={style.collectionList}>
          <button id="Techno" className="btn">
            Techno / Outils
          </button>
          <button id="Projet" className="btn">
            Projets
          </button>
        </div>
        <div id="formDisplay" className={style.formDisplay}>
          <BienvenueEdition />
          {/* {formActif === "Techno" && <Techno />}
          {formActif === "Projet" && <Projet />} */}
        </div>
      </section>
      <section id="isNotDesktop" className={style.isNotDesktop}>
        <h2 className={style.messageError}>- Mode Edition uniquement sur Desktop -</h2>
      </section>
    </section>
  );
}
