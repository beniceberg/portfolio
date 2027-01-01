import React, { FunctionComponent } from "react"
import { useStaticQuery, graphql } from "gatsby"
import PropTypes from "prop-types"

import { TSiteMetaData } from "../seo/seoTypes"
import Outbound from "@atoms/outbound/outbound"
import email from "@assets/images/email.svg"

type TStaticQuerySite = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

type EmailPropType = {
  hideIcon?: Boolean
  showText?: Boolean
  className?: string
  at?: Boolean
}

const Email: FunctionComponent<EmailPropType> = ({
  hideIcon,
  showText,
  className,
  at,
}) => {
  const {
    site: { siteMetadata },
  }: TStaticQuerySite = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          email
        }
      }
    }
  `)
  return (
    <Outbound
      href={`mailto:${siteMetadata.email}?subject=Hi Ben`}
      title="Mail me"
      className={className}
    >
      {!hideIcon && <img src={email} alt="" />}
      {showText && siteMetadata.email.replace("@", at ? `{at}` : "@")}
      {!showText && hideIcon ? "Email" : null}
    </Outbound>
  )
}

Email.propTypes = {
  hideIcon: PropTypes.bool,
  showText: PropTypes.bool,
  className: PropTypes.string,
  at: PropTypes.bool,
}

Email.defaultProps = {
  hideIcon: false,
  showText: true,
  className: "",
  at: false,
}

export default Email
