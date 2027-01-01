import React, { FunctionComponent } from "react"

import ben from "@assets/images/profile.jpg"
import { experience } from "@data/experience"
import {
  certifications,
  education,
  languages,
  profile,
} from "@data/profile"
import Outbound from "@atoms/outbound/outbound"
import { normalizeTelNo } from "../../helpers/helpers"
import styles from "./cvWrapper.module.css"
import projectStyles from "../project/project.module.css"

const CvWrapper: FunctionComponent = () => {
  return (
    <div className={styles.wrapper}>
      <div className={styles.intro}>
        <div className={styles.introLeft}>
          <h1 className={styles.introTitle}>{profile.name}</h1>
          <p className={styles.headline}>{profile.headline}</p>
          <table className={styles.introHighlights}>
            <tbody>
              <tr>
                <th scope="row">Email:</th>
                <td>
                  <Outbound href={`mailto:${profile.email}`} title="Mail me">
                    {profile.email}
                  </Outbound>
                </td>
              </tr>
              <tr>
                <th scope="row">Telephone:</th>
                <td>
                  <Outbound
                    href={`https://wa.me/${normalizeTelNo(profile.telephone)}`}
                    title="Chat on WhatsApp"
                  >
                    {profile.telephone}
                  </Outbound>
                </td>
              </tr>
              <tr>
                <th scope="row">Location:</th>
                <td>{profile.location}</td>
              </tr>
              <tr>
                <th scope="row">Hobbies:</th>
                <td>{profile.hobbies}</td>
              </tr>
            </tbody>
          </table>
        </div>
        <div className={styles.introImageWrapper}>
          <img className={styles.introImage} src={ben} alt="Ben Eisenberg" />
        </div>
      </div>

      <h2 className={styles.experienceTitle}>Work experience</h2>
      {experience.map(item => (
        <article key={item.id} className={projectStyles.role}>
          <div className={projectStyles.roleHeader}>
            <div className={projectStyles.roleCompany}>
              <b>{item.company}</b>
              <br />
              {item.role}
            </div>
            <div className={projectStyles.roleDate}>
              <b>
                {item.start} - {item.end || "Present"}
              </b>
              <br />
              {item.location}
            </div>
          </div>
          {item.highlights.length > 0 && (
            <ul className={projectStyles.roleTaskList}>
              {item.highlights.map((highlight, index) => (
                <li
                  key={`${item.id}-highlight-${index}`}
                  className={projectStyles.roleTask}
                >
                  {highlight.description}
                  {highlight.tags && highlight.tags.length > 0 && (
                    <>
                      <br />
                      {highlight.tags.map(tag => (
                        <span key={tag} className={projectStyles.tag}>
                          {tag}
                        </span>
                      ))}
                    </>
                  )}
                </li>
              ))}
            </ul>
          )}
          {item.highlights.length === 0 && (
            <div className={projectStyles.roleTaskList} />
          )}
        </article>
      ))}

      <h2 className={styles.experienceTitle}>Education</h2>
      {education.map(item => (
        <article key={item.school} className={projectStyles.role}>
          <div className={projectStyles.roleHeader}>
            <div className={projectStyles.roleCompany}>
              <b>{item.school}</b>
              <br />
              {item.credential}
            </div>
            <div className={projectStyles.roleDate}>
              <b>{item.years}</b>
            </div>
          </div>
        </article>
      ))}

      <h2 className={styles.experienceTitle}>Certifications</h2>
      <ul className={styles.plainList}>
        {certifications.map(item => (
          <li key={item.name}>
            <b>{item.name}</b>
            {` — ${item.issuer}, issued ${item.issued}`}
            {item.expires ? `, expired ${item.expires}` : ""}
          </li>
        ))}
      </ul>

      <h2 className={styles.experienceTitle}>Languages</h2>
      <ul className={styles.plainList}>
        {languages.map(item => (
          <li key={item.name}>
            <b>{item.name}</b>
            {` — ${item.level}`}
          </li>
        ))}
      </ul>
    </div>
  )
}

export default CvWrapper
