import React, { FunctionComponent } from "react"
import { useStaticQuery, graphql } from "gatsby"
import PropTypes from "prop-types"

import { TSiteMetaData } from "../seo/seoTypes"
import { normalizeTelNo } from "../../helpers/helpers"
import Outbound from "@atoms/outbound/outbound"
import whatsapp from "@assets/images/whatsapp.svg"

type TStaticQuerySite = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

type WhatsAppPropType = {
  hideIcon?: Boolean
  showText?: Boolean
  className?: string
}

const WhatsApp: FunctionComponent<WhatsAppPropType> = ({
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
          telNo
        }
      }
    }
  `)
  return (
    <Outbound
      href={`https://wa.me/${normalizeTelNo(siteMetadata.telNo)}`}
      title="Chat with me on WhatsApp"
      className={className}
    >
      {!hideIcon && <img src={whatsapp} alt="" />}
      {showText && siteMetadata.telNo}
      {!showText && hideIcon ? "WhatsApp" : null}
    </Outbound>
  )
}

WhatsApp.propTypes = {
  hideIcon: PropTypes.bool,
  showText: PropTypes.bool,
  className: PropTypes.string,
}

WhatsApp.defaultProps = {
  hideIcon: false,
  showText: true,
  className: "",
}

export default WhatsApp
