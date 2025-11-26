"use server";

import { confirmIdentifiant, modelMdp } from "@/utils/regex";
import { createUser, isIdentifiantExist } from "@/lib/db/users";
import { hashPassword } from "@/utils/auth";
import xss from "xss";
import { createSession } from "@/lib/auth";

interface SignupState {
  errors?: Record<string, string>;
  message?: string;
  status?: number;
}

export async function signup(prevState: SignupState, formData: FormData): Promise<SignupState> {
  // Récupération et normalisation des données du formulaire
  const identifiant = (formData.get("identifiant") as string | undefined)?.trim();
  const mdp = (formData.get("mdp") as string | undefined)?.trim();

  // validations des données
  const errors: Record<string, string> = {};
  if (!mdp || !modelMdp.test(mdp)) {
    errors.mdp = "Le mot de passe ne respecte pas les contraintes";
  }
  if (!identifiant || !confirmIdentifiant.test(identifiant)) {
    errors.identifiant = "Votre identifiant ne respecte pas les contraintes";
  }
  if (Object.keys(errors).length > 0) {
    return {
      message: "Problème de validation de données",
      status: 422,
      errors,
    };
  }

  // sanitization : React neutralise payloads HTML/XSS - Utilisation des échappements dans les requêtes sql
  const sanitizedIdentifiant = xss(identifiant!);

  try {
    //On vérifie si l'identifiant est déjà utilisé
    const resultIsIdentifiantExist = await isIdentifiantExist({
      identifiant: sanitizedIdentifiant,
    });
    if (resultIsIdentifiantExist.status === 409) {
      errors.identifiant = "L'identifiant est déjà utilisé dans la bdd";
      return {
        errors,
        status: 400,
      };
    }

    //hasher le mdp
    const hashedMdp = await hashPassword(mdp!);

    //On créé l'utilisateur
    const result = await createUser({
      identifiant: sanitizedIdentifiant,
      mdp: hashedMdp,
    });

    //Si création réussi on créé une session utilisateur
    if (result.status === 200) {
      await createSession(result.userId!);
    }
    return result;
    
  } catch (e) {
    console.error("Erreur :" + e);
    errors.reseau = "Erreur réseau";
    return {
      errors,
      status: 500,
    };
  }
}
