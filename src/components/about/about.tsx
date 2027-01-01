import React, { FunctionComponent, useState } from "react"
import { useStaticQuery, graphql } from "gatsby"

import WhatsApp from "@atoms/whatsapp/whatsapp"
import Github from "@atoms/github/github"
import Email from "@atoms/email/email"
import LinkedIn from "@atoms/linkedIn/linkedIn"
import { TSiteMetaData } from "../../atoms/seo/seoTypes"
import { profile } from "@data/profile"

import styles from "./about.module.css"

type TStaticQuerySite = {
  site: {
    siteMetadata: TSiteMetaData
  }
}

const mediaList: string[] = ["telNo", "email", "github", "linkedIn"]

const renderMediaTrigger = (media: string) => {
  switch (media) {
    case "telNo":
      return "have a chat"
    case "email":
      return "send an email"
    case "github":
      return "check my github"
    case "linkedIn":
      return "connect on LinkedIn"
    default:
      return "get in touch"
  }
}

const renderMedia = (media: string) => {
  switch (media) {
    case "telNo":
      return <WhatsApp hideIcon className={styles[media]} />
    case "email":
      return <Email hideIcon className={styles[media]} />
    case "github":
      return <Github hideIcon className={styles[media]} />
    case "linkedIn":
      return <LinkedIn hideIcon className={styles[media]} />
    default:
      return null
  }
}

const About: FunctionComponent = () => {
  const {
    site: { siteMetadata },
  }: TStaticQuerySite = useStaticQuery(graphql`
    query {
      site {
        siteMetadata {
          author
        }
      }
    }
  `)

  const [media, setMedia] = useState(0)

  const changeMedia = () =>
    setMedia(media === mediaList.length - 1 ? 0 : media + 1)

  return (
    <section className={styles.about}>
      <h1 className={styles.title}>About me</h1>
      <p className={styles.intro}>
        <span>{`Hi, my name is ${siteMetadata.author}`}<b>(No sh*t)</b>.</span>
        <span>
          I'm a cloud engineer and consultant settled in <b>Amsterdam</b>.
        </span>
        <span>{profile.about}</span>
        <span>
          I currently work as a <b>Cloud Engineer Consultant</b> at{" "}
          <b>Capgemini</b>.
        </span>
        <span>
          Want to <b>find out more</b>
          {`, or `}
          <button
            type="button"
            onClick={changeMedia}
            className={`${styles.smooth} ${styles.mediaToggle}`}
          >
            {renderMediaTrigger(mediaList[media])}
          </button>
          ?
        </span>
        <span>
          <b>Contact me</b>
          {` at `}
          <span>{renderMedia(mediaList[media])}</span>
        </span>
      </p>
    </section>
  )
}

export default About
