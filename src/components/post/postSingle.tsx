import React, { FunctionComponent } from "react"

import Layout from "@atoms/layout/layout"
import SEO from "@atoms/seo/seo"
import styles from "./postSingle.module.css"

type TPostSingle = {
  title: string
  excerpt: string
  publishedAt: string
  children?: React.ReactNode
}

const PostSingle: FunctionComponent<TPostSingle> = ({
  title,
  excerpt,
  publishedAt,
  children,
}) => (
  <Layout location={{ pathname: "", search: "", hash: "", href: "", origin: "" }}>
    <SEO title={title} description={excerpt} publishedAt={publishedAt} type="article" />
    <article className={styles.wrapper}>
      <header>
        <h1>{title}</h1>
      </header>
      {children}
    </article>
  </Layout>
)

export default PostSingle
