import React, { FunctionComponent, useState } from "react"
import { useStaticQuery, graphql, Link } from "gatsby"

import Button from "@atoms/button/button"
import ben from "@assets/images/ben.jpg"
import Menu from "../menu/menu"

import styles from "./header.module.css"

import { TSiteMetaData } from "../../atoms/seo/seoTypes"

import { LocationPropType } from "../../helpers/types"

type TStaticQuerySite = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

const Header: FunctionComponent<LocationPropType> = ({ location }) => {
  const data: TStaticQuerySite = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          title
          description
          author
        }
      }
    }
  `)

  const [menuOpen, setMenuOpen] = useState(false)

  const toggleMenu = () => setMenuOpen(!menuOpen)
  const closeMenu = () => setMenuOpen(false)

  return (
    <header id="header">
      <div className={styles.wrapper}>
        <Link to="/" className={styles.logoWrapper}>
          <img className={styles.thumbnail} src={ben} alt="" />
          <span className={styles.siteTitle}>
            {data.site.siteMetadata.title}
            <span className={styles.siteSubTitle}>
              {data.site.siteMetadata.description}
            </span>
          </span>
        </Link>

        <Button
          title="Menu"
          onClick={toggleMenu}
          ariaExpanded={menuOpen}
          ariaControls="menu"
        />
      </div>
      <Menu closeMenu={closeMenu} open={menuOpen} location={location} />
    </header>
  )
}

export default Header
