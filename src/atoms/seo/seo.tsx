import React, { FunctionComponent } from "react"
import Helmet from "react-helmet"
import { useStaticQuery, graphql } from "gatsby"

import { TSiteMetaData } from "./seoTypes"

type TSeoProps = {
  lang?: string
  title: string
  description: string
  meta?: []
  imageUrl?: string
  path?: string
  publishedAt?: string
  type?: string
}

type TStaticQuery = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

const SEO: FunctionComponent<TSeoProps> = ({
  lang = "en",
  title,
  description,
  meta = [],
  imageUrl,
  path = "/",
  publishedAt,
  type,
}) => {
  const { site }: TStaticQuery = useStaticQuery(
    graphql`
      query {
        site {
          siteMetadata {
            title
            description
            author
            url
            linkedIn
            github
          }
        }
      }
    `
  )

  const metaDescription = description || site.siteMetadata.description
  const canonical = `${site.siteMetadata.url}${path === "/" ? "/" : path}`

  const metaTags = [
    {
      name: `description`,
      content: metaDescription,
    },
    {
      name: `author`,
      content: site.siteMetadata.author,
    },
    {
      property: `og:title`,
      content: title,
    },
    {
      property: `og:description`,
      content: metaDescription,
    },
    {
      property: `og:type`,
      content: type ? type : `website`,
    },
    {
      property: `og:url`,
      content: canonical,
    },
    {
      property: `og:site_name`,
      content: site.siteMetadata.title,
    },
    {
      name: `twitter:card`,
      content: `summary`,
    },
    {
      name: `twitter:title`,
      content: title,
    },
    {
      name: `twitter:description`,
      content: metaDescription,
    },
  ].concat(meta)

  if (imageUrl) {
    metaTags.push({
      property: `og:image`,
      content: imageUrl,
    })
  }

  if (publishedAt) {
    metaTags.push({
      property: `article:published_time`,
      content: publishedAt,
    })
  }

  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: site.siteMetadata.author,
    url: site.siteMetadata.url,
    jobTitle: "Cloud Engineer Consultant",
    address: {
      "@type": "PostalAddress",
      addressLocality: "Amsterdam",
      addressCountry: "NL",
    },
    sameAs: [site.siteMetadata.linkedIn, site.siteMetadata.github],
  }

  return (
    <Helmet
      htmlAttributes={{
        lang,
      }}
      title={title}
      titleTemplate={`%s | ${site.siteMetadata.title}`}
      meta={metaTags}
      link={[{ rel: "canonical", href: canonical }]}
    >
      <script type="application/ld+json">{JSON.stringify(personJsonLd)}</script>
    </Helmet>
  )
}

export default SEO
