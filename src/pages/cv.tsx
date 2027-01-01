import React, { FunctionComponent } from "react"

import Layout from "@atoms/layout/layout"
import SEO from "@atoms/seo/seo"
import CvWrapper from "@components/cv/cvWrapper"
import { LocationPropType } from "../helpers/types"

const CvPage: FunctionComponent<LocationPropType> = ({ location }) => {
  return (
    <Layout location={location}>
      <SEO
        title="CV and work experience"
        description="Curriculum vitae of Ben Eisenberg, cloud engineer and consultant based in Amsterdam."
        path="/cv/"
      />
      <CvWrapper />
    </Layout>
  )
}

export default CvPage
