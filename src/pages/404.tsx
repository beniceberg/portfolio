import React, { FunctionComponent, useEffect } from "react"

import Error from "@components/error/error"
import SEO from "@atoms/seo/seo"

import play from "../helpers/dust"

const NotFoundPage: FunctionComponent = () => {
  useEffect(() => {
    play("d")
  }, [])
  return (
    <>
      <div id="canvas" />
      <SEO
        title="404: Not found"
        description="This page does not exist."
        path="/404/"
      />
      <Error />
    </>
  )
}

export default NotFoundPage
