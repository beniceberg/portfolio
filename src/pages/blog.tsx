import React, { FunctionComponent } from "react"
import { Link } from "gatsby"

import Layout from "@atoms/layout/layout"
import SEO from "@atoms/seo/seo"
import { posts } from "@data/blog"
import { getBlogUrl } from "../helpers/helpers"
import { LocationPropType } from "../helpers/types"
import styles from "../components/excerpt/excerpt.module.css"

const BlogPage: FunctionComponent<LocationPropType> = ({ location }) => {
  return (
    <Layout location={location}>
      <SEO
        title="Blog"
        description="Notes and articles by Ben Eisenberg."
        path="/blog/"
      />
      <h1>Blog</h1>
      <div className={styles.wrapper}>
        {posts.map(post => (
          <article className={styles.article} key={post.slug}>
            <Link className={styles.link} to={`/${getBlogUrl(post.slug)}`}>
              <h2 className={styles.title}>
                {post.title}
                <span aria-hidden="true">{post.language === "nl" ? "🇳🇱" : "🇬🇧"}</span>
              </h2>
              <p className={styles.description}>{post.excerpt}</p>
              <p className={styles.description}>{post.publishedAt}</p>
            </Link>
          </article>
        ))}
      </div>
    </Layout>
  )
}

export default BlogPage
