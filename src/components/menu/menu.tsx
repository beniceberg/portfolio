import React, { FunctionComponent, useEffect } from "react"
import { Link } from "gatsby"

import Button from "@atoms/button/button"

import styles from "./menu.module.css"

import { LocationPropType } from "../../helpers/types"

type MenuPropTypes = LocationPropType & {
  closeMenu: () => void
  open: boolean
}

const Menu: FunctionComponent<MenuPropTypes> = ({
  closeMenu,
  open,
  location,
}) => {
  const menu = [
    { to: "/", title: "Home", slug: "home" },
    { to: "/about", title: "About", slug: "about" },
    { to: "/blog", title: "Blog", slug: "blog" },
    { to: "/cv", title: "CV", slug: "cv" },
  ]

  useEffect(() => {
    if (!open) {
      return undefined
    }

    const handleKeyUp = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        closeMenu()
      }
    }

    window.addEventListener("keyup", handleKeyUp)
    return () => window.removeEventListener("keyup", handleKeyUp)
  }, [open, closeMenu])

  return (
    <div
      className={`${styles.wrapper} ${open ? `` : styles.hidden}`}
      id="menu"
      role="dialog"
      aria-modal="true"
      aria-label="Site menu"
      aria-hidden={!open}
    >
      <div className={styles.buttonWrapper}>
        <Button title="Close" color="white" onClick={closeMenu} transparant />
      </div>
      <nav aria-label="Main">
        {menu.map(({ to, slug, title }) => (
          <Link
            to={to}
            key={slug}
            onClick={closeMenu}
            className={
              location && location.pathname.replace(/\/$/, "") === to.replace(/\/$/, "")
                ? styles.active
                : styles.passive
            }
          >
            {title}
          </Link>
        ))}
      </nav>
    </div>
  )
}

export default Menu
