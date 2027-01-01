import React, { FunctionComponent } from "react"

import Link from "@atoms/link/link"

import styles from "./error.module.css"

const ErrorPage: FunctionComponent = () => {
  return (
    <main className={styles.error}>
      <h1 className={styles.title}>Page not found</h1>
      <p className={styles.description}>
        <span>You just hit a route that doesn&#39;t exist.</span>
      </p>
      <Link title="Go back home" to={"/"} as="button" />
    </main>
  )
}

export default ErrorPage
