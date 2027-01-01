import React, { FunctionComponent, useEffect } from "react"

import Landing from "@components/landing/landing"
import SEO from "@atoms/seo/seo"

import play from "../helpers/dust"

const IndexPage: FunctionComponent = () => {
  useEffect(() => {
    play()
  }, [])
  return (
    <>
      <div id="canvas" />
      <SEO
        title="Cloud engineer and consultant"
        description="Ben Eisenberg is a cloud engineer and consultant based in Amsterdam."
        path="/"
      />
      <Landing />
    </>
  )
}

export default IndexPage
