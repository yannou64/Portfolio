"use client";

import style from "./style.module.scss";
import { signup } from "@/actions/register-actions";
import { useActionState, useEffect } from "react";
import RegisterButton from "./RegisterButton";
import { useRouter } from "next/navigation";

export function RegisterForm() {
  const [formState, formAction] = useActionState(signup, {});
  const router = useRouter();

  useEffect(() => {
    if (formState?.status === 200) {
      router.push("/login");
    }
  }, [formState?.status, router]);

  return (
    <form className={style.form} action={formAction}>
      <input
        className={style.input}
        type="text"
        placeholder="identifiant"
        required
        name="identifiant"
      />
      <input
        className={style.input}
        type="password"
        minLength={8}
        autoComplete="new-password"
        placeholder="mot de passe"
        required
        name="mdp"
      />
      <div className={style.mdp_message}>
        <p>Au moins 8 caractères avec au moins un chiffre et un caractère spécial</p>
      </div>
      <RegisterButton />
      {formState?.errors && (
        <ul className={style.error}>
          {Object.entries(formState.errors).map(([field, message]) => (
            <li key={field}>{message}</li>
          ))}
        </ul>
      )}
    </form>
  );
}
