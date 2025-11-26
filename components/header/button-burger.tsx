"use client"

import style from "./header.module.scss"

export default function ButtonBurger(){
    return (
        <button
        className={style.burger_menu}
        aria-label="Open menu"
        aria-expanded={false}
        aria-controls="menu">
        <span
          className={style.burger_icone}
          aria-hidden="true">
          <div className={style.burger_line}></div>
          <div className={style.burger_line}></div>
          <div className={style.burger_line}></div>
        </span>
      </button>
    )
}