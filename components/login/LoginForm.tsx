import style from "./style.module.scss";

export default function LoginForm() {
  return (
    <form className={style.loginForm}>
      <input
        className={style.input}
        type="text"
        placeholder="identifiant"
        required
        autoComplete="username"
        autoFocus
        aria-label="Identifiant"
      />
      <input
        className={style.input}
        type="password"
        minLength={8}
        placeholder="mot de passe"
        autoComplete="current-password"
        required
        aria-label="Mot de passe"
      />
      <button className={style.btn} type="submit">
        Se connecter
      </button>
    </form>
  );
}
