import React, { FunctionComponent } from "react"

import About from "@components/about/about"
import Layout from "@atoms/layout/layout"
import SEO from "@atoms/seo/seo"
import { LocationPropType } from "../helpers/types"

const AboutPage: FunctionComponent<LocationPropType> = ({ location }) => {
  return (
    <Layout location={location}>
      <SEO
        title="About"
        description="About Ben Eisenberg, cloud engineer and consultant based in Amsterdam."
        path="/about/"
      />
      <About />
    </Layout>
  )
}

export default AboutPage
