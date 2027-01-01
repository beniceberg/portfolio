import React, { FunctionComponent } from "react"
import { useStaticQuery, graphql } from "gatsby"
import PropTypes from "prop-types"

import { TSiteMetaData } from "../../atoms/seo/seoTypes"
import Outbound from "@atoms/outbound/outbound"
import github from "@assets/images/github.svg"

type TStaticQuerySite = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

type GithubPropType = {
  hideIcon?: Boolean
  showText?: Boolean
  className?: string
}

const Github: FunctionComponent<GithubPropType> = ({
  hideIcon,
  showText,
  className,
}) => {
  const {
    site: { siteMetadata },
  }: TStaticQuerySite = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          github
        }
      }
    }
  `)
  return (
    <Outbound
      href={siteMetadata.github}
      title="My GitHub Profile"
      className={className}
    >
      {!hideIcon && <img src={github} alt="" />}
      {showText && siteMetadata.github.replace("https://", "")}
      {!showText && hideIcon ? "GitHub" : null}
    </Outbound>
  )
}

Github.propTypes = {
  hideIcon: PropTypes.bool,
  showText: PropTypes.bool,
  className: PropTypes.string,
}

Github.defaultProps = {
  hideIcon: false,
  showText: true,
  className: "",
}

export default Github
